import { execFileSync } from "node:child_process";

/**
 * @param {{ status: string, conclusion: string }[]} runs corridas de la CI en main, la última primero
 */
export function isGreen(runs) {
  const last = runs[0];
  return last !== undefined && last.status === "completed" && last.conclusion === "success";
}

if (import.meta.main) {
  try {
    const out = execFileSync(
      "gh",
      ["run", "list", "--branch", "main", "--workflow", "ci.yml", "--limit", "1", "--json", "status,conclusion"],
      { encoding: "utf8" },
    );
    const green = isGreen(JSON.parse(out));
    console.log(green ? "CI de main: en verde" : "CI de main: no está en verde");
    process.exit(green ? 0 : 1);
  } catch (error) {
    console.log(`CI de main: no se pudo consultar — ${error instanceof Error ? error.message : error}`);
    process.exit(1);
  }
}
