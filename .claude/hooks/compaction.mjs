#!/usr/bin/env node
// compaction.mjs — hooks de compactación (VEGU 3.0, propuesta 15), para el Manager y para cada agente.
//   pre:  PreCompact. Lo que imprime son instrucciones para el resumen: qué no se puede perder.
//   post: PostCompact. Guarda el resumen en .claude/compactions/ (fuera de git); el Manager los lee al cerrar la slice.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const input = JSON.parse(readFileSync(0, "utf8") || "{}");
const who = input.agent_type || "manager";

if (process.argv[2] === "pre") {
  const work = input.agent_type
    ? `Eres el agente "${input.agent_type}": conserva completo el encargo del Manager (slice y ruta de su documento, increment, tasks citadas, qué no tocar y qué devolver).`
    : "Conserva el siguiente paso acordado con el usuario y lo que el usuario aprobó o pidió en esta sesión.";
  console.log(`${work} Conserva también: la task en curso, las tasks ya hechas con su commit y lo que falta. Nunca copies valores de secretos.`);
}

if (process.argv[2] === "post") {
  const dir = join(process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd(), ".claude/compactions");
  mkdirSync(dir, { recursive: true });
  const d = new Date(Date.now() - new Date().getTimezoneOffset() * 60000); // hora local
  const stamp = d.toISOString().slice(0, 16).replace("T", "-").replace(":", "");
  writeFileSync(join(dir, `${stamp}-${who}.md`), `# Compactación ${input.trigger ?? ""} — ${who}\n\n${input.compact_summary ?? "(sin resumen)"}\n`);
}
process.exit(0);
