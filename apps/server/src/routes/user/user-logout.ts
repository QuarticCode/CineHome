import { Router, type Request, type Response } from "express";
import { checkUser } from "../../middleware/checkUser";
import { db } from "../..";
import { userTable } from "../../db/user-schema";
import { eq } from "drizzle-orm";

const userLogout = Router();

userLogout.post("/logout", async (req: Request, res: Response) => {
  try {
    const session_id = req.cookies?.session_id;

    const resolve = await db
      .update(userTable)
      .set({ is_connected: "off" })
      .where(eq(userTable.id, session_id))
      .returning();

    if (!resolve) throw new Error();

    res.clearCookie("session_id");
    res.clearCookie("session_token");

    return res.redirect(301, "/access");
  } catch (err) {
    return res.render("access-page", { error: "Internal Server Error" });
  }
});

export default userLogout;
