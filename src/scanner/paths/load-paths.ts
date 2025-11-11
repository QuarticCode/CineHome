import { db } from "../..";
import { SettingsTable } from "../../db/settings-schema";

export async function LoadPaths() {
  try {
    const db_paths = await db.select().from(SettingsTable);

    if (!db_paths || db_paths.length === 0) {
      return [];
    }

    return db_paths;
  } catch (err) {
    console.log(`-------> ${err}`);
    return [];
  }
}
