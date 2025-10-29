import { db } from "..";
import { eq } from "drizzle-orm";
import { settings } from "../settings";
import { SqliteSequenceTable } from "../db/sqlite-schema";
import { videoTable } from "../db/video-schema";
import { Video } from "../types/Video";
import { GetVideosList } from "./get-videos-list";

export async function scanAndInsert() {
  await db.delete(videoTable);
  await db
    .update(SqliteSequenceTable)
    .set({ seq: 0 })
    .where(eq(SqliteSequenceTable.name, "video"));

  const videos: Array<Video> = GetVideosList(settings.content_path);

  videos.map(async (video) => {
    await db.insert(videoTable).values(video);
  });

  console.log("✅ Videos escaneados e insertados");
}
