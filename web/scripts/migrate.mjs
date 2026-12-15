import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import pg from "pg";

// Aplica las migraciones de web/drizzle. Nunca imprime la dirección de la base.
if (!process.env.DATABASE_URL) {
  console.error("Migraciones: falta DATABASE_URL");
  process.exit(1);
}

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 15_000 });
try {
  await migrate(drizzle(pool), { migrationsFolder: "drizzle" });
  console.log("Migraciones: aplicadas");
} catch (error) {
  console.error(`Migraciones: fallaron — ${error instanceof Error ? error.message : error}`);
  process.exitCode = 1;
} finally {
  await pool.end();
}
