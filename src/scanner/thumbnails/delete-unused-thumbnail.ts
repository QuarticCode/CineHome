import { eq } from "drizzle-orm";
import { db } from "../..";
import { videoTable } from "../../db/video-schema";
import fs from "fs";
import path from "path";

export async function deleteUnusedThumbnail(
  dirPath = path.join(__dirname, "..\\..\\..\\public\\thumbnails")
) {
  try {
    const thumbnails = fs.readdirSync(dirPath);

    for (const entry in thumbnails) {
      const fullPath = path.join(dirPath, thumbnails[entry]);

      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        deleteUnusedThumbnail(fullPath);
      }

      const result_video = await db
        .select()
        .from(videoTable)
        .where(eq(videoTable.thumbnail, `\\${thumbnails[entry]}`));

      if (result_video[0] == undefined && thumbnails[entry] != ".gitignore") {
        fs.unlink(fullPath, (err) => {
          if (err) throw err;
          console.log(`File detected ---> ${fullPath}`);
        });
      }
    }
  } catch (err) {
    console.log(err);
  }
}
