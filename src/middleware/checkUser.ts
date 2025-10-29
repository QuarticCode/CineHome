import { Request, Response, NextFunction } from "express";
import { userTable } from "../db/user-schema";
import { db } from "..";
import { eq } from "drizzle-orm";

export const checkUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const session_id = req.cookies?.session_id;
  const session_token = req.cookies?.session_token;

  if (!session_id || !session_token) {
    return res.redirect("/access");
  }

  const user = await db
    .select()
    .from(userTable)
    .where(eq(userTable.id, session_id))
    .limit(1)
    .then((e) => {
      return e[0];
    });

  if (!user) {
    return res.redirect("/access");
  }

  next();
};
