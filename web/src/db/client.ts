import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import type { Db } from "./checks";

// En desarrollo Next recarga los módulos: el pool se guarda en globalThis para no abrir uno por recarga.
const cache = globalThis as typeof globalThis & { __leidosDb?: Db };

export function getDb(): Db {
  if (!cache.__leidosDb) {
    cache.__leidosDb = drizzle(new Pool({ connectionString: process.env.DATABASE_URL }));
  }
  return cache.__leidosDb;
}
