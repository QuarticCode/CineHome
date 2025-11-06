import { eq } from "drizzle-orm";
import { db } from "..";
import { videoTable } from "../db/video-schema";
import fs from "fs";
import path from "path";

export async function deleteUnusedThumbnail() {
  try {
    const dirPath = "..\\..\\public\\thumbnails";
    const thumbnails = fs.readdirSync(path.join(__dirname, dirPath));

    for (const entry in thumbnails) {
      const fullPath = path.join(dirPath, thumbnails[entry]);

      const result_video = await db
        .select()
        .from(videoTable)
        .where(eq(videoTable.thumbnail, `\\${thumbnails[entry]}`));

      if (result_video[0] == undefined && thumbnails[entry] != ".gitignore") {
        fs.unlink(
          path.join(
            __dirname,
            `..\\..\\public\\thumbnails\\${thumbnails[entry]}`
          ),
          (err) => {
            if (err) throw err;
            console.log(`File detected ---> ${fullPath}`);
          }
        );
      }
    }
  } catch (err) {
    console.log(err);
  }
}
