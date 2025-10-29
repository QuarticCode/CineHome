import { Router, type Request, type Response } from "express";
import fs from "fs";
import { checkUser } from "../middleware/checkUser";
import { checkExpiration } from "../middleware/checkExpiration";
import { db } from "..";
import { videoTable } from "../db/video-schema";
import { eq } from "drizzle-orm";
import { SettingsTable } from "../db/settings-schema";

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

    const video_route = await db
      .select()
      .from(SettingsTable)
      .where(eq(SettingsTable.id, video.setting_id))
      .limit(1)
      .then((e) => {
        return e[0];
      });

    res.render("watch", {
      videoPath: video.path.replace(video_route.path, ""),
      filename: video.name,
    });
  }
);

export default video;
