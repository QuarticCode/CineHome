import { Router, Response, Request } from "express";
import { db } from "../..";
import { seriesTable } from "../../db/series-schema";
const SerieRoute = Router();

SerieRoute.get("/", async (req: Request, res: Response) => {
  try {
    const series = await db.select().from(seriesTable);

    if (!series) throw new Error();

    return res.render("series", { series });
  } catch (err) {
    return res.redirect("/");
  }
});

export default SerieRoute;
