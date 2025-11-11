import { Router, type Request, type Response } from "express";
import { db } from "../..";
import { userTable } from "../../db/user-schema";
import { eq } from "drizzle-orm";
import { checkIsAdmin } from "../../middleware/checkIsAdmin";
import { LoadPaths } from "../../scanner/paths/load-paths";

const userUpdateRoute = Router();

userUpdateRoute.post(
  "/update",
  checkIsAdmin,
  async (req: Request, res: Response) => {
    try {
      const { id, new_expiration_date } = req.body;

      const user = await db
        .select()
        .from(userTable)
        .where(eq(userTable.id, id))
        .limit(1);

      if (!user[0]) throw new Error();

      const resolve = await db
        .update(userTable)
        .set({ expired_date: new_expiration_date })
        .where(eq(userTable.id, id))
        .returning();

      res.json({ ...resolve, Ok: true });
    } catch (err) {
      console.log(err);
      const users = await db.select().from(userTable);
      const routes = await LoadPaths();
      return res.render("admin", {
        routes,
        users,
        error_user_date_expiration: "User not found!",
      });
    }
  }
);

export default userUpdateRoute;
