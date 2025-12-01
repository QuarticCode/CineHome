import { db } from "../..";
import { seriesTable } from "../../db/series-schema";

export async function LoadSeries() {
  try {
    const db_paths = await db.select().from(seriesTable);

    if (!db_paths || db_paths.length === 0) {
      return [];
    }

    return db_paths;
  } catch (err) {
    console.log(`-------> ${err}`);
    return [];
  }
}
