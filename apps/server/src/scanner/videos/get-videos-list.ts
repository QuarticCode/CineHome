import fs from "fs";
import path from "path";
import { Video } from "../../types/Video";

export function GetVideosList(
  dirPath: string,
  setting_id: number,
  results: Array<Video> = []
) {
  try {
    const SUPPORTED = [".mp4", ".webm", ".ogg"];
    const entries = fs.readdirSync(dirPath);

    for (const entry of entries) {
      const fullPath = path.join(dirPath, entry);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        GetVideosList(fullPath, setting_id, results);
      }

      const ext = path.extname(entry).toLowerCase();
      if (!SUPPORTED.includes(ext)) continue;

      const video: Video = {
        name: path.basename(fullPath).replace(ext, ""),
        path: fullPath,
        setting_id,
        thumbnail: "",
      };

      results.push(video);
    }

    return results;
  } catch (err) {
    console.log(`-------> ${err}`);
    return [];
  }
}
