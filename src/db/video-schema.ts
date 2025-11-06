import { int, text, sqliteTable } from "drizzle-orm/sqlite-core";

export const videoTable = sqliteTable("video", {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  path: text().notNull(),
  setting_id: int().notNull(),
  thumbnail: text().notNull(),
});
