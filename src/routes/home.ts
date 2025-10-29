import { Router, type Request, type Response } from "express";
import { checkUser } from "../middleware/checkUser";
import { checkExpiration } from "../middleware/checkExpiration";
import { db } from "..";
import { videoTable } from "../db/video-schema";

const home = Router();

home.get(
  "/",
  checkUser,
  checkExpiration,
  async (req: Request, res: Response) => {
    const videos = await db.select().from(videoTable);

    res.render("folder", { videos });
  }
);

export default home;
