import { Router, type Request, type Response } from "express";
import { db } from "../..";
import { userTable } from "../../db/user-schema";
import { eq } from "drizzle-orm";
import { LoadPaths } from "../../scanner/paths/load-paths";

const deleteUser = Router();

deleteUser.post("/delete", async (req: Request, res: Response) => {
  try {
    const { id } = req.body;

    const returning_user = await db
      .delete(userTable)
      .where(eq(userTable.id, id))
      .limit(1)
      .returning();

    if (!returning_user) throw new Error("Invalid User");

    return res.redirect("/administrator");
  } catch (err) {
    console.log(err);
    const users = await db.select().from(userTable);
    const routes = await LoadPaths();
    return res.render("admin", { routes, users, delete_error: err });
  }
});

export default deleteUser;
