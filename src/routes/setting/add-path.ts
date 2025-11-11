import { Router, type Request, type Response } from "express";
import { db } from "../..";
import { SettingsTable } from "../../db/settings-schema";
import { Setting } from "../../types/Setting";
import { userTable } from "../../db/user-schema";
import { LoadPaths } from "../../scanner/paths/load-paths";

const AddPathRoute = Router();

AddPathRoute.post("/add", async (req: Request, res: Response) => {
  try {
    const { path } = req.body;

    if (!path) throw new Error("Invalid Request");

    const setting: Setting = {
      path,
    };

    const resolve = await db
      .insert(SettingsTable)
      .values(setting)
      .returning()
      .then((e) => {
        return e[0];
      });

    if (!resolve) throw new Error("Invalid Request");

    return res.redirect("/administrator");
  } catch (err) {
    console.log(err);
    const users = await db.select().from(userTable);
    const routes = await LoadPaths();
    return res.render("admin", { routes, users, change_path_error: err });
  }
});

export default AddPathRoute;
