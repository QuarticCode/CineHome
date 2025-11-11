import { Router, type Request, type Response } from "express";
import { db } from "../..";
import { SettingsTable } from "../../db/settings-schema";
import { eq } from "drizzle-orm";
import { LoadPaths } from "../../scanner/paths/load-paths";
import { userTable } from "../../db/user-schema";

const UpdatePathRoute = Router();

UpdatePathRoute.post("/update", async (req: Request, res: Response) => {
  try {
    const { path, id } = req.body;

    if (!path || !id) throw new Error("Bad Request");

    const resolve = await db
      .update(SettingsTable)
      .set({ path: path })
      .where(eq(SettingsTable.id, id))
      .returning();

    if (!resolve[0]) throw new Error("Invalid Update Data");

    res.redirect("/administrator");
  } catch (err) {
    console.log(err);
    const users = await db.select().from(userTable);
    const routes = await LoadPaths();
    return res.render("admin", { routes, users, delete_error: err });
  }
});

export default UpdatePathRoute;
