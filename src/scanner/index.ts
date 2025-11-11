import { db } from "..";
import { eq } from "drizzle-orm";
import { SqliteSequenceTable } from "../db/sqlite-schema";
import { videoTable } from "../db/video-schema";
import { deleteUnusedThumbnail } from "./thumbnails/delete-unused-thumbnail";
import { GenerateVideos } from "./videos/generate-videos";
import { GenerateSeries } from "./series/generate-series";

export async function scanAndInsert() {
  await db.delete(videoTable);
  await db
    .update(SqliteSequenceTable)
    .set({ seq: 0 })
    .where(eq(SqliteSequenceTable.name, "video"));

  await GenerateVideos();

  await GenerateSeries();

  // await deleteUnusedThumbnail();

  console.log("✅ Videos escaneados e insertados");
}
