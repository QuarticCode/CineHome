import { Router, type Request, type Response } from "express";
import fs from "fs";
import { checkUser } from "../middleware/checkUser";
import { checkExpiration } from "../middleware/checkExpiration";
import { db } from "..";
import { videoTable } from "../db/video-schema";
import { eq } from "drizzle-orm";
import { settings } from "../settings";

const video = Router();

video.get(
  /^\/videos\/(.+)$/,
  checkUser,
  checkExpiration,
  async (req: Request, res: Response) => {
    const id = req.params[0];

    const video = await db
      .select()
      .from(videoTable)
      .where(eq(videoTable.id, Number.parseInt(id)))
      .then((e) => {
        return e[0];
      });

    if (!video || !fs.existsSync(video.path)) {
      return res.render("not-found");
    }

    res.render("watch", {
      videoPath: video.path.replace(settings.content_path, ""),
      filename: video.name,
    });
  }
);

export default video;
