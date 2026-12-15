#!/usr/bin/env node
// guard-zone.mjs — hook PreToolUse de un agente: dónde puede escribir y qué no puede leer (VEGU 3.0, propuesta 16).
// Uso en el archivo del agente (las carpetas, relativas a la raíz del proyecto, salen de engineering-project.md):
//   node "$CLAUDE_PROJECT_DIR/.claude/hooks/guard-zone.mjs" --no-write <carpeta…> --only-write <carpeta…> --no-read <carpeta…>
// --no-write: no escribe ahí · --only-write: escribe solo ahí · --no-read: no lee ahí (herramientas y texto de los comandos).
// La escritura por comandos no se revisa aquí: la cierra slice-check al terminar el agente (por el efecto).
// Mientras un argumento diga COMPLETAR, bloquea todo. Salida: 0 = sin objeción · 2 = bloqueado (el agente lee el motivo).
import { existsSync, readFileSync } from "node:fs";
import { dirname, isAbsolute, relative, resolve } from "node:path";

const block = (msg) => { process.stderr.write(`guard-zone: ${msg}\n`); process.exit(2); };

const zones = { "--no-write": [], "--only-write": [], "--no-read": [] };
let current = null;
for (const arg of process.argv.slice(2)) {
  if (arg in zones) current = arg;
  else if (current) zones[current].push(arg.replace(/\\/g, "/").replace(/^\.\//, "").replace(/\/+$/, ""));
}
if (process.argv.some((arg) => arg.includes("COMPLETAR"))) {
  block("las carpetas de este agente aún no están decididas (COMPLETAR). Devuelve BLOCKED: el Manager debe llenarlas en engineering-project.md y en el archivo del agente.");
}

const input = JSON.parse(readFileSync(0, "utf8") || "{}");
const tool = input.tool_name ?? "";
const ti = input.tool_input ?? {};
const cwd = input.cwd ?? process.cwd();
const fold = (p) => (process.platform === "win32" ? p.toLowerCase() : p);

// Ruta relativa a la raíz del repositorio que contiene el archivo (sirve también en una copia con worktree).
function relToRoot(path) {
  const abs = resolve(cwd, path);
  for (let dir = abs; ; dir = dirname(dir)) {
    if (existsSync(resolve(dir, ".git"))) return relative(dir, abs).replace(/\\/g, "/");
    if (dirname(dir) === dir) return null; // fuera de todo repositorio
  }
}
const inside = (rel, zone) => rel !== null && !rel.startsWith("..") && !isAbsolute(rel) && (fold(rel) === fold(zone) || fold(rel).startsWith(fold(zone) + "/"));
const containsZone = (rel, zone) => rel !== null && (rel === "" || fold(zone).startsWith(fold(rel) + "/"));

const writeTools = { Write: "file_path", Edit: "file_path", MultiEdit: "file_path", NotebookEdit: "notebook_path" };
const readTools = { Read: "file_path", Grep: "path", Glob: "path" };

if (tool in writeTools) {
  const rel = relToRoot(ti[writeTools[tool]] ?? "");
  const denied = zones["--no-write"].find((z) => inside(rel, z));
  if (denied) block(`no puedes escribir en "${denied}". Si crees que algo ahí está mal, devuelve BLOCKED con la razón.`);
  const only = zones["--only-write"];
  if (only.length && !only.some((z) => inside(rel, z))) block(`solo puedes escribir en: ${only.join(", ")}.`);
}

const noRead = zones["--no-read"];
if (noRead.length && tool in readTools) {
  const rel = relToRoot(ti[readTools[tool]] ?? ".");
  const hit = noRead.find((z) => inside(rel, z) || (tool !== "Read" && containsZone(rel, z)));
  if (hit) block(`no puedes leer "${hit}" (trabajas sin ver el código). Si buscas, indica una carpeta que no la contenga.`);
}
if (noRead.length && (tool === "Bash" || tool === "PowerShell")) {
  const text = String(ti.command ?? "").replace(/\\/g, "/");
  const esc = (s) => s.replace(/[.*+?^${}()|[\]]/g, "\\$&");
  const hit = noRead.find((z) => new RegExp(`(^|[\\s"'=(/])(\\./)?${esc(z)}(?=$|[\\s"'/);])`, "i").test(text));
  if (hit) block(`el comando menciona "${hit}", que no puedes leer (trabajas sin ver el código).`);
}
process.exit(0);
