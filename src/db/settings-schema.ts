import { int, text, sqliteTable } from "drizzle-orm/sqlite-core";

export const SettingsTable = sqliteTable("settings", {
  id: int().primaryKey({ autoIncrement: true }),
  path: text().notNull(),
});
