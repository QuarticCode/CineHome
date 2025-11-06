import { db } from "..";
import { eq } from "drizzle-orm";
import { SqliteSequenceTable } from "../db/sqlite-schema";
import { videoTable } from "../db/video-schema";
import { Video } from "../types/Video";
import { GetVideosList } from "./get-videos-list";
import { LoadPaths } from "./load-paths";
import path from "path";
import { generateThumbnails } from "./generate-thumbnails";
import { deleteUnusedThumbnail } from "./delete-unused-thumbnail";

export async function scanAndInsert() {
  await db.delete(videoTable);
  await db
    .update(SqliteSequenceTable)
    .set({ seq: 0 })
    .where(eq(SqliteSequenceTable.name, "video"));

  const settings_paths = await LoadPaths();

  settings_paths.map((setting) => {
    const videos: Array<Video> = GetVideosList(setting.path, setting.id);
    const thumbnail = path.join(__dirname, "../../public/thumbnails");

    videos.map(async (video) => {
      const thumbnail_path = `${thumbnail}\\${video.name}.webp`;
      generateThumbnails(video.path, thumbnail_path);

      await db.insert(videoTable).values({
        ...video,
        thumbnail: thumbnail_path.replace(thumbnail, ""),
        path: video.path.replace(setting.path, ""),
      });
    });
  });

  await deleteUnusedThumbnail();

  console.log("✅ Videos escaneados e insertados");
}
