import { Router, type Request, type Response } from "express";
import { db } from "../..";
import { SettingsTable } from "../../db/settings-schema";
import { Setting } from "../../types/Setting";

const AddPathRoute = Router();

AddPathRoute.post("/add", async (req: Request, res: Response) => {
  try {
    const { path } = req.body;

    if (!path)
      return res.render("admin", { change_path_error: "Invalid Request" });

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

    if (!resolve)
      return res.render("admin", { change_path_error: "Invalid Insert Data" });

    res.render("admin");
  } catch (err) {
    console.log(err);
    res.render("admin", { change_path_error: "Internal Server Error" });
  }
});

export default AddPathRoute;
