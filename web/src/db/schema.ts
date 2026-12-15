import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const checks = pgTable("checks", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  note: text().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
