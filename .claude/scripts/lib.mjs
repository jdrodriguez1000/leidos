// lib.mjs — lo que comparten slice-check y foundation-check (VEGU 3.0): leer el proyecto, correr comandos, reportar.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

// Como hook (--hook, solo en el archivo del agente) la entrada llega por stdin; corrido a mano no se lee.
export function hookInput() {
  if (!process.argv.includes("--hook")) return null;
  try { const text = readFileSync(0, "utf8").trim(); return text ? JSON.parse(text) : null; } catch { return null; }
}

export function git(args, cwd) {
  const r = spawnSync("git", args, { cwd, encoding: "utf8" });
  return r.status === 0 ? r.stdout.trim() : null;
}

export function projectRoot(cwd = process.cwd()) {
  return git(["rev-parse", "--show-toplevel"], cwd) ?? cwd;
}

export const read = (root, file) => (existsSync(join(root, file)) ? readFileSync(join(root, file), "utf8") : null);

// Secciones de un texto: título → cuerpo. "##" para el documento; "###" dentro del cuerpo de una sección.
export function sections(md, mark = "##") {
  const map = new Map();
  let title = null;
  for (const line of (md ?? "").split(/\r?\n/)) {
    const m = line.match(new RegExp(`^${mark} (.+?)\\s*$`));
    if (m) { title = m[1].replace(/\s*←.*$/, "").trim(); map.set(title, ""); }
    else if (title !== null) map.set(title, map.get(title) + line + "\n");
  }
  return map;
}
export const sectionStarting = (map, prefix) => [...map.entries()].find(([t]) => t.startsWith(prefix))?.[1] ?? null;
export const isEmpty = (body) => body === null || body.replace(/<!--[\s\S]*?-->/g, "").trim() === "";

// engineering-project.md: carpetas (lista separada por comas) y comandos de la tabla.
export function projectConfig(root) {
  const md = read(root, ".claude/rules/engineering-project.md") ?? "";
  const folder = (label) => {
    const line = md.split(/\r?\n/).find((l) => l.startsWith(`- ${label}`));
    const value = line?.slice(line.indexOf(": ") + 2).trim() ?? "COMPLETAR";
    return value.includes("COMPLETAR") ? null : value.split(",").map((f) => f.replace(/`/g, "").trim().replace(/\/+$/, "")).filter(Boolean);
  };
  const command = (label) => {
    const line = md.split(/\r?\n/).find((l) => l.startsWith(`| ${label}`));
    if (!line) return { missing: true };
    const value = line.split("|").slice(2, -1).join("|").trim().replace(/^`|`$/g, "");
    if (value.includes("COMPLETAR")) return { missing: true };
    return /^no aplica$/i.test(value) ? { skip: true } : { cmd: value };
  };
  return { folder, command };
}

// Nivel del proyecto (AGENTS.md §2) y sus topes (levels.md §3).
export function level(root) {
  return (read(root, "AGENTS.md") ?? "").match(/^Nivel:\s*(Lite|Standard|Full)\b/m)?.[1] ?? null;
}
export const LIMITS = { Lite: { increments: 3, lines: 400 }, Standard: { increments: 4, lines: 300 }, Full: { increments: 5, lines: 200 } };

// Corre un comando del proyecto; devuelve el código de salida y las últimas líneas de su salida.
export function run(cmd, cwd) {
  const r = spawnSync(cmd, { cwd, shell: true, encoding: "utf8", timeout: 9 * 60 * 1000 });
  const out = `${r.stdout ?? ""}${r.stderr ?? ""}`.trim().split(/\r?\n/).slice(-15).join("\n");
  return { code: r.status ?? 1, out };
}

export function walk(root, dir) {
  const abs = join(root, dir);
  if (!existsSync(abs)) return [];
  if (statSync(abs).isFile()) return [dir];
  return readdirSync(abs).flatMap((name) => walk(root, `${dir}/${name}`));
}
export const inside = (file, folders) => folders.some((f) => file === f || file.startsWith(f + "/"));
export const isTestFile = (file) => /(\.|_)(test|spec)\.[^./]+$|(^|\/)test_[^/]+\.py$/.test(file);

// Reporte. Corrido a mano: imprime y sale con 1 si algo falla.
// Como hook Stop de un agente: si falla, lo devuelve una vez con el motivo; la segunda vez lo deja terminar
// y el Manager, que corre el mismo chequeo al recibir el resultado, lo trata como BLOCKED.
export function report(name, failures, input) {
  if (!input) {
    console.log(failures.length ? `${name}: ${failures.length} falla(s)\n- ${failures.join("\n- ")}` : `${name}: OK`);
    process.exit(failures.length ? 1 : 0);
  }
  if (failures.length && !input.stop_hook_active) {
    const reason = `${name} encontró esto; corrígelo y vuelve a terminar:\n- ${failures.join("\n- ")}`;
    process.stdout.write(JSON.stringify({ decision: "block", reason }));
  }
  process.exit(0);
}
