import { spawnSync } from "node:child_process";
import path from "node:path";
import { expect, test, type TestInfo } from "@playwright/test";

const OK = "Prueba de humo: OK";
const PREFIJO_FALLO = "Prueba de humo: FALLÓ — "; // raya larga U+2014 con un espacio a cada lado

// Corre `npm run smoke -- <dirección>` desde web/ (dos carpetas por encima de tests/acceptance).
function correrHumo(testInfo: TestInfo, direccion?: string) {
  const web = path.resolve(testInfo.project.testDir, "..", "..");
  const comando = direccion === undefined ? "npm run smoke" : `npm run smoke -- ${direccion}`;
  const resultado = spawnSync(comando, {
    cwd: web,
    shell: true,
    encoding: "utf8",
    timeout: 40_000,
  });
  const lineas = (resultado.stdout ?? "").split(/\r?\n/);
  return { codigo: resultado.status, lineas, stdout: resultado.stdout ?? "" };
}

function lineasDeFallo(lineas: string[]) {
  return lineas.filter((linea) => linea.startsWith(PREFIJO_FALLO));
}

test.describe("criterio 5: prueba de humo", () => {
  test.setTimeout(60_000);

  test("criterio 5: contra la app corriendo guarda un dato, dice Prueba de humo: OK y termina con código 0", async ({
    request,
    baseURL,
  }, testInfo) => {
    // El servidor tiene que estar arriba antes de correr el script.
    expect((await request.get("/")).status()).toBe(200);
    const antes = (await (await request.get("/api/checks")).json()).count;

    const { codigo, lineas, stdout } = correrHumo(testInfo, baseURL);

    expect(lineas).toContain(OK);
    expect(lineasDeFallo(lineas)).toEqual([]);
    expect(codigo, stdout).toBe(0);
    const despues = (await (await request.get("/api/checks")).json()).count;
    expect(despues).toBe(antes + 1);
  });

  test("criterio 5: contra una dirección donde no escucha nadie dice FALLÓ — y termina con código 1", async ({}, testInfo) => {
    const { codigo, lineas, stdout } = correrHumo(testInfo, "http://127.0.0.1:9");

    expect(lineasDeFallo(lineas)).toHaveLength(1);
    expect(lineasDeFallo(lineas)[0].length).toBeGreaterThan(PREFIJO_FALLO.length); // trae el motivo
    expect(lineas).not.toContain(OK);
    expect(codigo, stdout).toBe(1);
  });

  test("criterio 5: sin dirección dice FALLÓ — y termina con código 1", async ({}, testInfo) => {
    const { codigo, lineas, stdout } = correrHumo(testInfo);

    expect(lineasDeFallo(lineas)).toHaveLength(1);
    expect(lineasDeFallo(lineas)[0].length).toBeGreaterThan(PREFIJO_FALLO.length);
    expect(lineas).not.toContain(OK);
    expect(codigo, stdout).toBe(1);
  });

  test("criterio 5: contra un servidor que responde pero sin la API (estado distinto de 201) dice FALLÓ — y termina con código 1", async ({
    request,
    baseURL,
  }, testInfo) => {
    expect((await request.get("/")).status()).toBe(200);

    const { codigo, lineas, stdout } = correrHumo(testInfo, `${baseURL}/ruta-que-no-existe`);

    expect(lineasDeFallo(lineas)).toHaveLength(1);
    expect(lineas).not.toContain(OK);
    expect(codigo, stdout).toBe(1);
  });
});
