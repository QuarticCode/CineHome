import { Router, Response, Request } from "express";
import { db } from "../..";
import { seriesTable } from "../../db/series-schema";
import { eq } from "drizzle-orm";

const DeleteSerieRoute = Router();

DeleteSerieRoute.post("/delete", async (req: Request, res: Response) => {
  try {
    const { id } = req.body;

    if(!id) throw new Error();

    const returning = await db.delete(seriesTable).where(eq(seriesTable.id, id)).returning();

    if (!returning[0]) throw new Error();

  } catch (err) {
    console.log(`Error in delete serie ---> ${err}`);
  } finally {
    res.redirect("/administrator");
  }
});

export default DeleteSerieRoute;
