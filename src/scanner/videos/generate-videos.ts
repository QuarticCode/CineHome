import path from "path";
import { db } from "../..";
import { videoTable } from "../../db/video-schema";
import { generateThumbnails } from "../thumbnails/generate-thumbnails";
import { Video } from "../../types/Video";
import { GetVideosList } from "./get-videos-list";
import { LoadPaths } from "../paths/load-paths";

export async function GenerateVideos() {
  try {
    const settings_paths = await LoadPaths();

    settings_paths.map((setting) => {
      const videos: Array<Video> = GetVideosList(setting.path, setting.id);
      const thumbnail = path.join(__dirname, "../../../public/thumbnails");

      videos.map(async (video) => {
        const thumbnail_path = `${thumbnail}\\${video.name}.webp`;
        generateThumbnails(video.path, thumbnail_path);

        await db.insert(videoTable).values({
          ...video,
          thumbnail: thumbnail_path.replace(thumbnail, ""),
          path: video.path.replace(setting.path, "/media"),
        });
      });
    });
  } catch (err) {
    console.log(`Error in generate video action ---> ${err}`);
  }
}
