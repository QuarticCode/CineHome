import { eq } from "drizzle-orm";
import { db } from "../..";
import { videoTable } from "../../db/video-schema";
import fs from "fs";
import path from "path";
import { seriesTable } from "../../db/series-schema";

export async function deleteUnusedThumbnail() {
  try {
    const dirPath = path.join(__dirname, "..\\..\\..\\public\\thumbnails");
    const thumbnails = fs.readdirSync(dirPath);

    for (const entry in thumbnails) {
      const fullPath = path.join(dirPath, thumbnails[entry]);

      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        const result_series = await db
          .select()
          .from(seriesTable)
          .where(
            eq(seriesTable.name, `${thumbnails[entry]}`.replace(dirPath, ""))
          );

        if (!result_series[0]) {
          fs.unlink(fullPath, (err) => {
            if (err) console.log(`Error ocurred ${err}`);
            console.log(`File detected ---> ${fullPath}`);
          });
        }

        continue;
      }

      const result_video = await db
        .select()
        .from(videoTable)
        .where(eq(videoTable.thumbnail, `\\${thumbnails[entry]}`));

      if (result_video[0] == undefined && thumbnails[entry] != ".gitignore") {
        fs.unlink(fullPath, (err) => {
          if (err) console.log(`Error ocurred ${err}`);
          console.log(`File detected ---> ${fullPath}`);
        });
      }
    }
  } catch (err) {
    console.log(`Error in delete --> ${err}`);
  }
}
