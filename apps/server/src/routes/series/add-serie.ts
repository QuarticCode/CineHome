import { Router, Response, Request } from "express";
import { db } from "../..";
import { seriesTable } from "../../db/series-schema";

const AddSerieRoute = Router();

AddSerieRoute.post("/add", async (req: Request, res: Response) => {
  try {
    const { name, src } = req.body;

    const returning = await db
      .insert(seriesTable)
      .values({
        name,
        src,
      })
      .returning();

    if (!returning[0]) throw new Error();
  } catch (err) {
    console.log(`Error in insert serie ---> ${err}`);
  } finally {
    res.redirect("/administrator");
  }
});

export default AddSerieRoute;
