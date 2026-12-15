import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { countChecks, findCheck, saveCheck } from "../../src/db/checks";

// Base en memoria nueva para cada prueba: nada depende del orden ni de otra prueba.
let client: PGlite;
let db: ReturnType<typeof drizzle>;

beforeEach(async () => {
  client = new PGlite();
  db = drizzle(client);
  await migrate(db, { migrationsFolder: "drizzle" });
});

afterEach(async () => {
  await client.close();
});

describe("criterio 2: repositorio de datos de prueba", () => {
  it("criterio 2: guarda una nota y devuelve su id entero y la misma nota", async () => {
    const guardado = await saveCheck(db, "nota de prueba");

    expect(guardado).toEqual({ id: 1, note: "nota de prueba" });
  });

  it("criterio 2: dos notas guardadas reciben ids distintos", async () => {
    const primero = await saveCheck(db, "primera");
    const segundo = await saveCheck(db, "segunda");

    expect(segundo.id).toBe(primero.id + 1);
  });

  it("criterio 2: busca por id y devuelve la nota guardada tal cual, con espacios", async () => {
    const guardado = await saveCheck(db, "  Leí ñandú  ");

    expect(await findCheck(db, guardado.id)).toEqual({ id: guardado.id, note: "  Leí ñandú  " });
  });

  it("criterio 4: buscar un id que no existe devuelve undefined", async () => {
    await saveCheck(db, "una");

    expect(await findCheck(db, 999)).toBeUndefined();
  });

  it("criterio 2: cuenta 0 sin datos y suma uno por cada nota guardada", async () => {
    expect(await countChecks(db)).toBe(0);

    await saveCheck(db, "una");
    await saveCheck(db, "otra");

    expect(await countChecks(db)).toBe(2);
  });
});
