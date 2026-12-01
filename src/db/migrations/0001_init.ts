import type { Kysely } from "kysely";

// Keep the column list in sync with src/db/schema.ts.

export async function up(db: Kysely<unknown>): Promise<void> {
  console.debug("Migration 0001_init: creating settings table");
  await db.schema
    .createTable("settings")
    .addColumn("key", "text", (col) => col.primaryKey())
    .addColumn("value", "text", (col) => col.notNull())
    .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
  console.debug("Migration 0001_init: dropping settings table");
  await db.schema.dropTable("settings").execute();
}
