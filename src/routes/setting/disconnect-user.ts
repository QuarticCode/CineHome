import { Router, type Request, type Response } from "express";
import { db } from "../..";
import { userTable } from "../../db/user-schema";
import { eq } from "drizzle-orm";
import { LoadPaths } from "../../scanner/paths/load-paths";

const DisconnectUser = Router();

DisconnectUser.post("/disconnect", async (req: Request, res: Response) => {
  try {
    const { id } = req.body;

    if (!id) throw new Error("Bad Request");

    await db
      .update(userTable)
      .set({ is_connected: "off" })
      .where(eq(userTable.id, id));

    return res.redirect("/administrator");
  } catch (err) {
    console.log(err);
    const users = await db.select().from(userTable);
    const routes = await LoadPaths();
    return res.render("admin", { routes, users, delete_error: err });
  }
});

export default DisconnectUser;
