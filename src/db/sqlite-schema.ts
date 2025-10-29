import { int, text, sqliteTable } from "drizzle-orm/sqlite-core";

export const SqliteSequenceTable = sqliteTable("sqlite_sequence", {
  name: text().notNull(),
  seq: int().notNull(),
});