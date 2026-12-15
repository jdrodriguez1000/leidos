import { expect, test, type APIRequestContext } from "@playwright/test";

// Sin mode "serial" a propósito: con workers: 1 y sin fullyParallel, las pruebas de un archivo corren
// en orden en un solo worker (los conteos no se cruzan), y si una falla las demás igual corren.

const INVALID_NOTE = { error: "INVALID_NOTE" };
const CHECK_NOT_FOUND = { error: "CHECK_NOT_FOUND" };

async function contar(request: APIRequestContext): Promise<number> {
  const respuesta = await request.get("/api/checks");
  expect(respuesta.status()).toBe(200);
  const cuerpo = await respuesta.json();
  expect(Number.isInteger(cuerpo.count)).toBe(true);
  expect(cuerpo.count).toBeGreaterThanOrEqual(0);
  return cuerpo.count;
}

async function guardar(request: APIRequestContext, nota: string) {
  const respuesta = await request.post("/api/checks", { data: { note: nota } });
  expect(respuesta.status()).toBe(201);
  const cuerpo = await respuesta.json();
  return cuerpo as { id: number; note: string };
}

test.describe("criterio 2: guardar un dato de prueba y pedirlo por su número", () => {
  test("criterio 2: un dato válido responde 201 con id entero y la misma nota", async ({
    request,
  }) => {
    const respuesta = await request.post("/api/checks", { data: { note: "nota de prueba" } });

    expect(respuesta.status()).toBe(201);
    expect(respuesta.headers()["content-type"]).toContain("application/json");
    const cuerpo = await respuesta.json();
    expect(Number.isInteger(cuerpo.id)).toBe(true);
    expect(cuerpo.id).toBeGreaterThanOrEqual(1);
    expect(cuerpo.note).toBe("nota de prueba");
  });

  test("criterio 2: al pedirlo por su número recibo la misma nota", async ({ request }) => {
    const creado = await guardar(request, "Leí ñandú en la finca");

    const respuesta = await request.get(`/api/checks/${creado.id}`);

    expect(respuesta.status()).toBe(200);
    expect(await respuesta.json()).toEqual({ id: creado.id, note: "Leí ñandú en la finca" });
  });

  test("criterio 2: dos datos guardados reciben números distintos y cada uno devuelve su nota", async ({
    request,
  }) => {
    const primero = await guardar(request, "primera nota");
    const segundo = await guardar(request, "segunda nota");

    expect(segundo.id).not.toBe(primero.id);
    const leidoPrimero = await (await request.get(`/api/checks/${primero.id}`)).json();
    const leidoSegundo = await (await request.get(`/api/checks/${segundo.id}`)).json();
    expect(leidoPrimero).toEqual({ id: primero.id, note: "primera nota" });
    expect(leidoSegundo).toEqual({ id: segundo.id, note: "segunda nota" });
  });

  test("criterio 2: guardar un dato suma uno al conteo de GET /api/checks", async ({ request }) => {
    const antes = await contar(request);

    await guardar(request, "para contar");

    expect(await contar(request)).toBe(antes + 1);
  });
});

test.describe("criterio 2: notas válidas en sus bordes se guardan tal cual", () => {
  const casos: Array<{ nombre: string; nota: string }> = [
    { nombre: "1 carácter", nota: "a" },
    { nombre: "100 caracteres", nota: "a".repeat(100) },
    { nombre: "100 caracteres con ñ y tildes", nota: "ñ".repeat(50) + "é".repeat(50) },
    { nombre: "1 espacio, sin recortar", nota: " " },
    { nombre: "espacios al inicio y al final", nota: "  con espacios  " },
  ];

  for (const { nombre, nota } of casos) {
    test(`criterio 2: acepta una nota de ${nombre} y la devuelve igual`, async ({ request }) => {
      const creado = await guardar(request, nota);
      expect(creado.note).toBe(nota);

      const leido = await (await request.get(`/api/checks/${creado.id}`)).json();
      expect(leido).toEqual({ id: creado.id, note: nota });
    });
  }
});

test.describe("criterio 3: se rechaza una nota inválida con INVALID_NOTE y no se guarda nada", () => {
  const casos: Array<{ nombre: string; enviar: (request: APIRequestContext) => ReturnType<APIRequestContext["post"]> }> = [
    {
      nombre: "sin note",
      enviar: (request) => request.post("/api/checks", { data: {} }),
    },
    {
      nombre: "note null",
      enviar: (request) => request.post("/api/checks", { data: { note: null } }),
    },
    {
      nombre: "note numérica",
      enviar: (request) => request.post("/api/checks", { data: { note: 123 } }),
    },
    {
      nombre: "note booleana",
      enviar: (request) => request.post("/api/checks", { data: { note: true } }),
    },
    {
      nombre: "note que es una lista",
      enviar: (request) => request.post("/api/checks", { data: { note: ["a"] } }),
    },
    {
      nombre: "note vacía (0 caracteres)",
      enviar: (request) => request.post("/api/checks", { data: { note: "" } }),
    },
    {
      nombre: "note de 101 caracteres",
      enviar: (request) => request.post("/api/checks", { data: { note: "a".repeat(101) } }),
    },
    {
      nombre: "note de 101 caracteres con ñ",
      enviar: (request) => request.post("/api/checks", { data: { note: "ñ".repeat(101) } }),
    },
    {
      nombre: "un cuerpo que no es JSON",
      enviar: (request) =>
        request.post("/api/checks", {
          headers: { "content-type": "application/json" },
          data: "esto no es JSON {",
        }),
    },
    {
      nombre: "un cuerpo vacío",
      enviar: (request) =>
        request.post("/api/checks", {
          headers: { "content-type": "application/json" },
          data: "",
        }),
    },
    {
      nombre: "un cuerpo de texto plano",
      enviar: (request) =>
        request.post("/api/checks", {
          headers: { "content-type": "text/plain" },
          data: "hola",
        }),
    },
  ];

  for (const { nombre, enviar } of casos) {
    test(`criterio 3: rechaza ${nombre} con 400 INVALID_NOTE y no guarda nada`, async ({
      request,
    }) => {
      const antes = await contar(request);

      const respuesta = await enviar(request);

      expect(respuesta.status()).toBe(400);
      expect(await respuesta.json()).toEqual(INVALID_NOTE);
      expect(await contar(request)).toBe(antes);
    });
  }
});

test.describe("criterio 4: un número de dato de prueba que no existe responde CHECK_NOT_FOUND", () => {
  const ids = [
    { nombre: "un número muy grande que no existe", id: "999999999" },
    { nombre: "un número fuera del rango de enteros de 32 bits", id: "99999999999999999999" },
    { nombre: "un texto (abc)", id: "abc" },
    { nombre: "cero", id: "0" },
    { nombre: "un negativo (-1)", id: "-1" },
    { nombre: "un decimal (1.5)", id: "1.5" },
  ];

  for (const { nombre, id } of ids) {
    test(`criterio 4: pedir ${nombre} responde 404 CHECK_NOT_FOUND`, async ({ request }) => {
      const respuesta = await request.get(`/api/checks/${id}`);

      expect(respuesta.status()).toBe(404);
      expect(await respuesta.json()).toEqual(CHECK_NOT_FOUND);
    });
  }

  test("criterio 4: pedir un número muy por encima del último guardado responde 404 CHECK_NOT_FOUND", async ({
    request,
  }) => {
    const creado = await guardar(request, "último");

    const respuesta = await request.get(`/api/checks/${creado.id + 1000000}`);

    expect(respuesta.status()).toBe(404);
    expect(await respuesta.json()).toEqual(CHECK_NOT_FOUND);
  });
});
