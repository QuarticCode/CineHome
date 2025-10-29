import "dotenv/config";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { scanAndInsert } from "./scanner";

export const db = drizzle(process.env.DB_FILE_PATH!);

scanAndInsert();
