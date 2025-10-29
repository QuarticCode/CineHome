import { Router, type Request, type Response } from "express";
import { db } from "../..";
import { SettingsTable } from "../../db/settings-schema";
import { eq } from "drizzle-orm";

const DeletePathRoute = Router();

DeletePathRoute.post("/delete", async (req: Request, res: Response) => {
  try {
    const { id } = req.body;

    if (!id)
      return res.render("admin", { change_path_error: "Invalid Request" });

    const resolve = await db
      .delete(SettingsTable)
      .where(eq(SettingsTable.id, id))
      .returning()
      .then((e) => {
        return e[0];
      });

    if (!resolve)
      return res.render("admin", { change_path_error: "Invalid Delete Data" });

    res.render("admin");
  } catch (err) {
    console.log(err);
    res.render("admin", { change_path_error: "Internal Server Error" });
  }
});

export default DeletePathRoute;
