import { Router, type Request, type Response } from "express";
import { db } from "../..";
import { SettingsTable } from "../../db/settings-schema";
import { eq } from "drizzle-orm";
import { userTable } from "../../db/user-schema";
import { LoadPaths } from "../../scanner/paths/load-paths";

const DeletePathRoute = Router();

DeletePathRoute.post("/delete", async (req: Request, res: Response) => {
  try {
    const { id } = req.body;

    if (!id) throw new Error("Invalid Request");

    const resolve = await db
      .delete(SettingsTable)
      .where(eq(SettingsTable.id, id))
      .returning()
      .then((e) => {
        return e[0];
      });

    if (!resolve) throw new Error("Invalid Delete Data");

    return res.redirect("/administrator");
  } catch (err) {
    console.log(err);
    const users = await db.select().from(userTable);
    const routes = await LoadPaths();
    return res.render("admin", { routes, users, delete_error: err });
  }
});

export default DeletePathRoute;
