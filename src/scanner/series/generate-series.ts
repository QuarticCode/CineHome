import path from "path";
import { db } from "../..";
import { seriesTable } from "../../db/series-schema";
import { videoTable } from "../../db/video-schema";
import { Video } from "../../types/Video";
import { GetVideosList } from "../videos/get-videos-list";
import { execSync } from "child_process";
import { eq } from "drizzle-orm";
import fs from "fs";
import { generateThumbnails } from "../thumbnails/generate-thumbnails";

export async function GenerateSeries() {
  try {
    const series = await db.select().from(seriesTable);

    if (!series) throw new Error();

    series.map(async (serie) => {
      const videos: Array<Video> = GetVideosList(serie.src, serie.id);
      const videos_id: Array<Number> = [];
      const thumbnail = path.join(
        __dirname,
        `../../../public/thumbnails/${serie.name}`
      );

      if (!fs.existsSync(thumbnail)) execSync(`mkdir "${thumbnail}"`);

      videos.map(async (video) => {
        const thumbnail_path = `${thumbnail}\\${video.name}.webp`;
        generateThumbnails(video.path, thumbnail_path);

        const resolve = await db
          .insert(videoTable)
          .values({
            ...video,
            name: `${serie.name} - ${video.name}`,
            path: video.path.replace(serie.src, `/serie/${serie.id}`),
            thumbnail: thumbnail_path.replace(thumbnail, `/${serie.name}`),
          })
          .returning();

        videos_id.push(resolve[0].id);

        await db
          .update(seriesTable)
          .set({ videos: JSON.stringify(videos_id) })
          .where(eq(seriesTable.id, serie.id));
          
        await db
          .update(seriesTable)
          .set({
            thumbnail: thumbnail_path.replace(thumbnail, `/${serie.name}`),
          })
          .where(eq(seriesTable.id, serie.id));
      });
    });
  } catch (err) {
    console.log(`Error or not found Series in GenerateSeries ---> ${err}`);
  }
}
