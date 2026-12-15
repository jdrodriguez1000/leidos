#!/usr/bin/env node
// foundation-check.mjs — filtro determinístico del cierre de Foundation (VEGU 3.0, propuesta 12).
// Uso: node .claude/scripts/foundation-check.mjs   (lo corre el Manager; sale con 1 si algo falla)
import { existsSync } from "node:fs";
import { join } from "node:path";
import { git, isEmpty, level, projectConfig, projectRoot, read, report, run, sectionStarting, sections, walk } from "./lib.mjs";

const root = projectRoot();
const failures = [];
const fail = (msg) => failures.push(msg);
const lvl = level(root);

// 1. Los entregables del nivel existen y ninguna de sus secciones está vacía.
const deliverables = ["_project/product.md", "_project/roadmap.md", "_project/architecture.md", "_project/walking-skeleton.md",
  "_persistence/state.md", "_persistence/decisions.md", "_persistence/rules.md", ...(lvl && lvl !== "Lite" ? ["_persistence/lessons.md"] : [])];
if (existsSync(join(root, "_project/design-system.md"))) deliverables.push("_project/design-system.md");
for (const file of deliverables) {
  const md = read(root, file);
  if (md === null) { fail(`falta ${file}.`); continue; }
  for (const [title, body] of sections(md)) if (isEmpty(body)) fail(`${file}: la sección "${title}" está vacía.`);
}
const productMd = read(root, "_project/product.md");
const product = sections(productMd ?? "");
const productSections = ["Relato original", "Problema y para quién", "Cómo se usa", "Cómo se mide el éxito", "Qué no hará", "Perfil del usuario", "Datos personales", "MVP",
  ...(lvl && lvl !== "Lite" ? ["Glosario"] : []), ...(lvl === "Full" ? ["Casos borde"] : [])];
if (productMd) for (const name of productSections) if (sectionStarting(product, name) === null) fail(`_project/product.md no tiene la sección "${name}".`);
const roadmapMd = read(root, "_project/roadmap.md");
if (roadmapMd) for (const name of ["Hasta el MVP", "Después del MVP"]) if (sectionStarting(sections(roadmapMd), name) === null) fail(`_project/roadmap.md no tiene la sección "${name}".`);

// 2. Ningún COMPLETAR pendiente (el que va entre comillas invertidas es la explicación de la marca, no una marca).
const files = ["AGENTS.md", ".claude/rules/engineering-project.md", ...walk(root, "_project"), ...walk(root, "_persistence"), ...walk(root, ".claude/agents")].filter((f) => f.endsWith(".md"));
for (const file of files) if (/(?<!`)COMPLETAR/.test(read(root, file) ?? "")) fail(`${file} tiene un COMPLETAR sin llenar.`);

// 3. El MVP tiene sus 4 partes.
const mvp = sectionStarting(product, "MVP") ?? "";
for (const [part, re] of [["Objetivo", /objetivo/i], ["Incluye", /(?<!no )incluye/i], ["No incluye", /no incluye/i], ["Cómo sabemos que está listo", /cómo sabemos que está listo/i]]) {
  if (!re.test(mvp)) fail(`el MVP no tiene la parte "${part}".`);
}

// 4. El nivel de AGENTS.md coincide con su decisión registrada.
const levelLine = (read(root, "AGENTS.md") ?? "").match(/^Nivel:\s*(Lite|Standard|Full)\b.*?(D-\d+)/m);
if (!levelLine) fail("AGENTS.md §2 no dice \"Nivel: <nivel> (D-XXX, AAAA-MM-DD)\".");
else {
  const decision = (read(root, "_persistence/decisions.md") ?? "").split(/^### /m).find((d) => d.startsWith(levelLine[2]));
  if (!decision) fail(`la decisión ${levelLine[2]} del nivel no está en decisions.md.`);
  else if (!decision.includes(levelLine[1])) fail(`la decisión ${levelLine[2]} no dice el nivel ${levelLine[1]}.`);
}

// 5. CI en verde y 6. producción guarda y lee un dato (comandos de engineering-project.md).
const cfg = projectConfig(root);
for (const label of ["Estado de la CI en `main`", "Prueba de humo en producción"]) {
  const c = cfg.command(label);
  if (!c.cmd) { fail(`engineering-project.md no dice el comando de "${label}".`); continue; }
  const r = run(c.cmd, root);
  if (r.code !== 0) fail(`"${label}" falló (${c.cmd}):\n${r.out}`);
}

// 7. La etiqueta de la walking skeleton.
if (!git(["tag", "-l", "v0.001.000"], root)) fail("no existe la etiqueta v0.001.000.");

report("foundation-check", failures, null);
