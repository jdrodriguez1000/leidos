#!/usr/bin/env node
// slice-check.mjs — filtro determinístico de una slice (VEGU 3.0, propuesta 13).
// Uso: node .claude/scripts/slice-check.mjs <definition|plan|tester|coder> [documento]
//   definition, plan: el Manager, antes del judge. tester, coder: el Manager al recibir el resultado y, con --hook, el hook Stop del agente.
// Sin documento, lo busca por la rama (feature/VS-XXX-…) o por el último commit con (VS-XXX). VS-000 es la walking skeleton.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { git, hookInput, inside, isEmpty, isTestFile, level, LIMITS, projectConfig, projectRoot, read, report, run, sectionStarting, sections, walk } from "./lib.mjs";

const [stage, docArg] = process.argv.slice(2).filter((a) => a !== "--hook");
const input = hookInput();
const root = projectRoot(input?.cwd);
const failures = [];
const fail = (msg) => failures.push(msg);
const cfg = projectConfig(root);
const lvl = level(root);

if (!["definition", "plan", "tester", "coder"].includes(stage)) {
  console.log("Uso: slice-check <definition|plan|tester|coder> [documento]");
  process.exit(1);
}
// Si el agente ya devolvió BLOCKED, no se le revisa: el Manager atiende el bloqueo.
if (input && /\bBLOCKED\b/.test(input.last_assistant_message ?? "")) process.exit(0);

function sliceDocPath() {
  if (docArg) return docArg;
  const id = (git(["branch", "--show-current"], root) ?? "").match(/VS-\d+/)?.[0]
    ?? (git(["log", "-30", "--format=%s"], root) ?? "").match(/\((VS-\d+)\)/)?.[1];
  if (id === "VS-000") return "_project/walking-skeleton.md";
  const dir = join(root, "_project/slices");
  const file = id && existsSync(dir) && readdirSync(dir).find((n) => n.startsWith(`${id}-`));
  return file ? `_project/slices/${file}` : null;
}
const numbered = (body) => [...(body ?? "").matchAll(/^\s*(\d+)\.\s+(.+)$/gm)].map((m) => ({ n: Number(m[1]), text: m[2] }));
const mentions = (text, n) => new RegExp(`criterio\\s+${n}(?!\\d)`, "i").test(text);
const consecutive = (nums) => nums.every((n, i) => n === i + 1);

const docPath = stage === "coder" ? null : sliceDocPath();
function loadDoc(path) {
  const doc = path && read(root, path);
  if (!doc) { fail(`no encuentro el documento de la slice (${path ?? "la rama debe ser feature/VS-XXX-<slug>"}).`); return null; }
  const secs = sections(doc);
  const criteria = numbered(sectionStarting(secs, "Criterios de aceptación")).map((c) => c.n);
  const plan = sectionStarting(secs, "Plan");
  const increments = [...sections(plan ?? "", "###")]
    .filter(([title]) => /^Increment\s+\d+/i.test(title))
    .map(([title, body]) => ({
      n: Number(title.match(/^Increment\s+(\d+)/i)[1]),
      lines: Number(title.match(/(\d+)\s*líneas/i)?.[1] ?? NaN),
      tasks: numbered(body).map((t) => ({ ...t, name: t.text.split(" — ")[0], criteria: [...t.text.matchAll(/criterio\s+(\d+)/gi)].map((m) => Number(m[1])) })),
    }));
  return { secs, criteria, plan, increments };
}

if (!lvl) fail("AGENTS.md no dice el nivel (línea \"Nivel: <Lite|Standard|Full> …\").");

if (stage === "definition") {
  const d = loadDoc(docPath);
  if (d) {
    const required = ["Qué podrá hacer el usuario", "Criterios de aceptación", "Dudas respondidas", "Fuera de alcance", ...(lvl === "Full" ? ["Casos borde"] : [])];
    for (const name of required) {
      const body = sectionStarting(d.secs, name);
      if (isEmpty(body)) fail(`la sección "${name}" falta o está vacía.`);
      else if (body.includes("COMPLETAR")) fail(`la sección "${name}" tiene un COMPLETAR.`);
    }
    const criteria = numbered(sectionStarting(d.secs, "Criterios de aceptación"));
    if (!consecutive(criteria.map((c) => c.n))) fail("los criterios no van numerados 1, 2, 3… sin saltos.");
    for (const c of criteria) if (!/\bdado\b/i.test(c.text) || !/\bcuando\b/i.test(c.text) || !/\bentonces\b/i.test(c.text)) fail(`el criterio ${c.n} no está en Dado / Cuando / Entonces.`);
    const doubts = (sectionStarting(d.secs, "Dudas respondidas") ?? "").split(/\r?\n/).filter((l) => /^\s*(-|\d+\.)\s/.test(l));
    for (const l of doubts) if (!/→\s*\S/.test(l)) fail(`duda sin respuesta: "${l.trim()}".`);
  }
}

if (stage === "plan") {
  const d = loadDoc(docPath);
  if (d && lvl) {
    const { increments: maxInc, lines: maxLines } = LIMITS[lvl];
    if (isEmpty(d.plan)) fail("la sección \"Plan\" falta o está vacía.");
    if (isEmpty(sectionStarting(sections(d.plan ?? "", "###"), "Contrato para el tester"))) fail("falta el \"Contrato para el tester\" o está vacío.");
    if (!d.increments.length) fail("el plan no tiene increments (### Increment N — ~N líneas).");
    if (d.increments.length > maxInc) fail(`${d.increments.length} increments: el máximo en ${lvl} es ${maxInc}; hay que partir la slice.`);
    const tasks = d.increments.flatMap((inc) => inc.tasks);
    if (!consecutive(tasks.map((t) => t.n))) fail("las tasks no van numeradas 1, 2, 3… sin saltos a lo largo de la slice.");
    for (const inc of d.increments) {
      if (Number.isNaN(inc.lines)) fail(`el increment ${inc.n} no dice cuántas líneas estima (~N líneas).`);
      else if (inc.lines > maxLines) fail(`el increment ${inc.n} estima ~${inc.lines} líneas: el tope en ${lvl} es ~${maxLines}.`);
      if (!inc.tasks.length) fail(`el increment ${inc.n} no tiene tasks.`);
    }
    for (const t of tasks) {
      if (d.criteria.length && !t.criteria.length) fail(`la task ${t.n} no dice a qué criterio sirve.`);
      if (!/primero falla:/i.test(t.text)) fail(`la task ${t.n} no dice qué prueba falla primero ("primero falla:").`);
      if (/\sy\s/i.test(` ${t.name} `)) fail(`la task ${t.n} lleva "y" en su nombre: hay que partirla.`);
    }
    for (const c of d.criteria) if (!tasks.some((t) => t.criteria.includes(c))) fail(`el criterio ${c} no tiene task.`);
  }
}

if (stage === "tester") {
  const acceptance = cfg.folder("Pruebas de aceptación");
  const cmd = cfg.command("Pruebas de aceptación de un archivo");
  if (!acceptance) fail("engineering-project.md no dice la carpeta de pruebas de aceptación.");
  if (!cmd.cmd) fail("engineering-project.md no dice el comando de \"Pruebas de aceptación de un archivo\".");
  const changed = (git(["status", "--porcelain", "--untracked-files=all"], root) ?? "").split(/\r?\n/).filter(Boolean).map((l) => l.slice(3).split(" -> ").pop().replace(/"/g, ""));
  if (!changed.length) fail("no hay pruebas nuevas sin commit.");
  if (acceptance) {
    for (const f of changed.filter((f) => !inside(f, acceptance))) fail(`tocaste un archivo fuera de las pruebas de aceptación: ${f}`);
    const tests = changed.filter((f) => inside(f, acceptance) && isTestFile(f) && existsSync(join(root, f)));
    if (cmd.cmd) for (const f of tests) if (run(cmd.cmd.replaceAll("{archivo}", f), root).code === 0) fail(`${f} pasa sin el código nuevo: una prueba que pasa antes del código no prueba nada.`);
    const newText = tests.map((f) => readFileSync(join(root, f), "utf8")).join("\n");
    const allText = acceptance.flatMap((dir) => walk(root, dir)).map((f) => readFileSync(join(root, f), "utf8")).join("\n");
    const d = loadDoc(sliceDocPath());
    if (d) {
      const touched = d.increments.filter((inc) => inc.tasks.some((t) => t.criteria.some((c) => mentions(newText, c))));
      if (!touched.length) fail("las pruebas nuevas no dicen qué criterio prueban (el nombre empieza con \"criterio N:\").");
      for (const inc of touched) for (const c of new Set(inc.tasks.flatMap((t) => t.criteria))) if (!mentions(allText, c)) fail(`el criterio ${c} (increment ${inc.n}) no tiene prueba.`);
    }
  }
}

if (stage === "coder") {
  const acceptance = cfg.folder("Pruebas de aceptación");
  const app = cfg.folder("Código de la app");
  if (!acceptance || !app) fail("engineering-project.md no dice la carpeta del código de la app o la de pruebas de aceptación.");
  const dirty = (git(["status", "--porcelain"], root) ?? "").split(/\r?\n/).filter(Boolean);
  if (dirty.length) fail(`quedaron cambios sin commit: ${dirty.slice(0, 5).map((l) => l.slice(3)).join(", ")}`);
  const base = git(["merge-base", "HEAD", "main"], root) ?? git(["merge-base", "HEAD", "origin/main"], root);
  const commits = base ? (git(["log", `${base}..HEAD`, "--reverse", "--format=%H%x09%s"], root) ?? "").split(/\r?\n/).filter(Boolean).map((l) => { const [hash, subject] = l.split("\t"); return { hash, subject }; }) : [];
  const own = commits.filter((c) => /^(feat|fix)[(:]/.test(c.subject));
  if (!own.length) fail("no hay commits feat/fix en esta rama (¿se trabajó en main?).");
  const done = new Map();
  for (const c of own.filter((c) => c.subject.startsWith("feat"))) {
    const m = c.subject.match(/^feat\(VS-\d+\): (\d+)\. \S/);
    if (!m) { fail(`commit sin el formato "feat(VS-XXX): N. <task>": ${c.subject}`); continue; }
    if (done.has(Number(m[1]))) fail(`la task ${m[1]} tiene más de un commit feat.`);
    done.set(Number(m[1]), c.hash);
  }
  if (acceptance) for (const c of own) for (const f of (git(["diff-tree", "--no-commit-id", "--name-only", "-r", c.hash], root) ?? "").split(/\r?\n/)) if (f && inside(f, acceptance)) fail(`el commit "${c.subject}" cambió una prueba de aceptación: ${f}`);
  if (done.size) {
    const d = loadDoc(sliceDocPath());
    const all = d ? d.increments.flatMap((inc) => inc.tasks.map((t) => t.n)) : [];
    for (const n of done.keys()) if (d && !all.includes(n)) fail(`la task ${n} no está en el plan.`);
    for (const inc of d?.increments ?? []) {
      const hashes = inc.tasks.map((t) => done.get(t.n)).filter(Boolean);
      if (!hashes.length) continue;
      const missing = inc.tasks.filter((t) => !done.has(t.n)).map((t) => t.n);
      if (missing.length) fail(`increment ${inc.n} sin terminar: faltan las tasks ${missing.join(", ")}.`);
      const added = hashes.flatMap((h) => (git(["show", "--numstat", "--format=", h], root) ?? "").split(/\r?\n/))
        .map((l) => l.split("\t")).filter(([a, , f]) => f && app && inside(f, app) && !isTestFile(f) && a !== "-")
        .reduce((sum, [a]) => sum + Number(a), 0);
      if (lvl && added > LIMITS[lvl].lines) fail(`el increment ${inc.n} agregó ${added} líneas de código de la app: el tope en ${lvl} es ~${LIMITS[lvl].lines}.`);
    }
  }
  for (const label of ["Revisión estática", "Pruebas unitarias", "Pruebas de punta a punta"]) {
    const c = cfg.command(label);
    if (c.missing) { fail(`engineering-project.md no dice el comando de "${label}".`); continue; }
    if (c.skip) continue;
    const r = run(c.cmd, root);
    if (r.code !== 0) fail(`"${label}" no está en verde (${c.cmd}):\n${r.out}`);
  }
}

report(`slice-check ${stage}`, failures, input);
