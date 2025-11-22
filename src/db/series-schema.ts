import { int, text, sqliteTable } from "drizzle-orm/sqlite-core";

export const seriesTable = sqliteTable("series", {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  src: text().notNull(),
  videos: text(),
  thumbnail: text(),
});
