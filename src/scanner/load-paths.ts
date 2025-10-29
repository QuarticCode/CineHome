import path from "path";
import { db } from "..";
import { SettingsTable } from "../db/settings-schema";

export async function LoadPaths(paths: string[] = []) {
  try {
    const db_paths = await db.select().from(SettingsTable);

    if (db_paths.length !== 0) {
      db_paths.map((e) => {
        paths.push(e.path);
      });
      return paths;
    }

    return paths;
  } catch (err) {
    console.log(err);
  }
}
