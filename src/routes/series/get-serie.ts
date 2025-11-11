import { Router, Response, Request } from "express";
import { db } from "../..";
import { seriesTable } from "../../db/series-schema";
import { eq } from "drizzle-orm";
import { videoTable } from "../../db/video-schema";
const GetSerie = Router();

GetSerie.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (!id) throw new Error();

    const series = await db
      .select()
      .from(seriesTable)
      .where(eq(seriesTable.id, Number.parseInt(id)));

    if (!series) throw new Error();

    const videos_id: Array<number> = JSON.parse(series[0].videos || "[]");

    const videos = await Promise.all(
      videos_id.map(async (id) => {
        const video = await db
          .select()
          .from(videoTable)
          .where(eq(videoTable.id, id));
        return video[0];
      })
    );

    return res.render("folder", { videos });
  } catch (err) {
    return res.redirect("/serie");
  }
});

export default GetSerie;
