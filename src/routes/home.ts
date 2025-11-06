import { Router, type Request, type Response } from "express";
import { checkUser } from "../middleware/checkUser";
import { checkExpiration } from "../middleware/checkExpiration";
import { db } from "..";
import { videoTable } from "../db/video-schema";
import { like } from "drizzle-orm";
import video from "./video";

const home = Router();

home.get(
  "/",
  checkUser,
  checkExpiration,
  async (req: Request, res: Response) => {
    const videos = await db.select().from(videoTable);

    console.log(`-> ${videos[0].thumnail}`)

    res.render("folder", { videos });
  }
);

home.post(
  "/",
  checkUser,
  checkExpiration,
  async (req: Request, res: Response) => {
    try {
      const { search } = req.body;

      if (!search) {
        return res.status(301).redirect("/");
      }
      const videos = await db
        .select()
        .from(videoTable)
        .where(like(videoTable.name, `%${search}%`));

      res.status(200).render("folder", { videos });
    } catch (err) {
      console.log(`-------> ${err}`);
      res.status(301).redirect("/");
    }
  }
);

export default home;
