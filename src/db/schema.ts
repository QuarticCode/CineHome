import { int, text, sqliteTable } from "drizzle-orm/sqlite-core";

export const userTable = sqliteTable("user", {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  password: text().notNull(),
  phone_number: text().notNull(),
  expired_date: text().notNull(),
  is_connected: text().notNull(),
});
