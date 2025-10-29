import fs from "fs";
import path from "path";
import { db } from "..";
import { eq } from "drizzle-orm";
import { settings } from "../settings";
import { SqliteSequenceTable } from "../db/sqlite-schema";
import { videoTable } from "../db/video-schema";
import { Video } from "../types/Video";

export async function scanAndInsert() {
  const SUPPORTED = [".mp4", ".webm", ".ogg"];

  await db.delete(videoTable);
  await db
    .update(SqliteSequenceTable)
    .set({ seq: 1 })
    .where(eq(SqliteSequenceTable.name, "video"));

  const files = fs.readdirSync(settings.content_path);

  for (const name of files) {
    const ext = path.extname(name).toLowerCase();
    if (!SUPPORTED.includes(ext)) continue;

    const fullPath = path.join(settings.content_path, name);

    const video: Video = {
      name: path.basename(fullPath.replace(path.extname(fullPath), "")),
      path: fullPath,
    };

    await db.insert(videoTable).values(video);
  }

  console.log("✅ Videos escaneados e insertados");
}
