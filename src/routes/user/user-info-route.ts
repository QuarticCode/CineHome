import { Router, type Request, type Response } from "express";
import { db } from "../..";
import { userTable } from "../../db/schema";
import { eq } from "drizzle-orm";
import { checkUser } from "../../middleware/checkUser";
import { checkExpiration } from "../../middleware/checkExpiration";

const userInfoRoute = Router();

userInfoRoute.get(
  "/account",
  checkUser,
  checkExpiration,
  async (req: Request, res: Response) => {
    const id = req.cookies?.session_id;
    const user = await db
      .select()
      .from(userTable)
      .where(eq(userTable.id, id))
      .limit(1)
      .then((e) => {
        return e[0];
      });

    res.render("account", { ...user });
  }
);

export default userInfoRoute;
