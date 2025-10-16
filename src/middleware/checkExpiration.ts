import { Request, Response, NextFunction } from "express";
import { db } from "..";
import { userTable } from "../db/schema";
import { eq } from "drizzle-orm";

export const checkExpiration = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const session_id = req.cookies?.session_id;

  const user = await db
    .select()
    .from(userTable)
    .where(eq(userTable.id, session_id))
    .limit(1)
    .then((e) => {
      return e[0];
    });

  const now = new Date();
  const expiration = new Date(user.expired_date!);

  if (expiration < now) {
    return res.render("expired-message");
  }

  next();
};
