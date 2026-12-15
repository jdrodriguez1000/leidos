import { count, eq } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { checks } from "./schema";

export type Db = PgDatabase<PgQueryResultHKT, Record<string, unknown>>;
export type Check = { id: number; note: string };

const columns = { id: checks.id, note: checks.note };

export async function saveCheck(db: Db, note: string): Promise<Check> {
  const [saved] = await db.insert(checks).values({ note }).returning(columns);
  return saved;
}

export async function findCheck(db: Db, id: number): Promise<Check | undefined> {
  const [found] = await db.select(columns).from(checks).where(eq(checks.id, id));
  return found;
}

export async function countChecks(db: Db): Promise<number> {
  const [row] = await db.select({ total: count() }).from(checks);
  return row.total;
}
