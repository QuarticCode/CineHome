import { Router, type Request, type Response } from "express";
import { checkUser } from "../middleware/checkUser";
import { checkExpiration } from "../middleware/checkExpiration";
import { db } from "..";
import { videoTable } from "../db/video-schema";
import { eq } from "drizzle-orm";

const video = Router();

video.get(
  /^\/videos\/(.+)$/,
  checkUser,
  checkExpiration,
  async (req: Request, res: Response) => {
    try {
      const id = req.params[0];

      if (!id) throw new Error();

      const video = await db
        .select()
        .from(videoTable)
        .where(eq(videoTable.id, Number.parseInt(id)))
        .then((e) => {
          return e[0];
        });

      if (!video) throw new Error();

      res.render("watch", {
        videoPath: video.path,
        filename: video.name,
      });
    } catch (err) {
      return res.status(500).render("not-found");
    }
  }
);

export default video;
