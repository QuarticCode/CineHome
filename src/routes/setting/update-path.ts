import { Router, type Request, type Response } from "express";
import { db } from "../..";
import { SettingsTable } from "../../db/settings-schema";
import { eq } from "drizzle-orm";

const UpdatePathRoute = Router();

UpdatePathRoute.post("/update", async (req: Request, res: Response) => {
  try {
    const { path, id } = req.body;

    if (!path || !id)
      return res.render("admin", { change_path_error: "Invalid Request" });

    const resolve = await db
      .update(SettingsTable)
      .set({ path: path })
      .where(eq(SettingsTable.id, id))
      .returning()
      .then((e) => {
        return e[0];
      });

    if (!resolve)
      return res.render("admin", { change_path_error: "Invalid Update Data" });

    res.render("admin");
  } catch (err) {
    console.log(err);
    res.render("admin", { change_path_error: "Internal Server Error" });
  }
});

export default UpdatePathRoute;
