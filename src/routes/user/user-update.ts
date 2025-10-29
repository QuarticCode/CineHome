import { Router, type Request, type Response } from "express";
import { db } from "../..";
import { userTable } from "../../db/user-schema";
import { eq } from "drizzle-orm";
import { checkIsAdmin } from "../../middleware/checkIsAdmin";

const userUpdateRoute = Router();

userUpdateRoute.post("/update", checkIsAdmin, async (req: Request, res: Response) => {
  const { name, new_expiration_date } = req.body;

  const user = await db
    .select()
    .from(userTable)
    .where(eq(userTable.name, name))
    .limit(1)
    .then((e) => {
      return e[0];
    });

  if (!user) {
    return res.render("admin", { error_user_date_expiration: "User not found!" });
  }

  const resolve = await db.update(userTable)
    .set({ expired_date: new_expiration_date })
    .where(eq(userTable.name, name)).returning()

  res.json({ ...resolve, Ok: true });
});

export default userUpdateRoute;
