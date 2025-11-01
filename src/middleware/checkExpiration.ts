import { Request, Response, NextFunction } from "express";
import { db } from "..";
import { userTable } from "../db/user-schema";
import { eq } from "drizzle-orm";

export const checkExpiration = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const session_id = req.cookies?.session_id;

  if (!session_id) {
    return res.render("access-page");
  }

  const returning_user = await db
    .select()
    .from(userTable)
    .where(eq(userTable.id, session_id))
    .limit(1);

  const user = returning_user[0];

  if (!user) {
    return res.render("access-page", { error: "Internal Server Error" });
  }

  const now = new Date();
  const expiration = new Date(user.expired_date!);

  if (expiration <= now) {
    return res.render("messages/expired-message");
  }

  next();
};
