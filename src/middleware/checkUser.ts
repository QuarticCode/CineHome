import { Request, Response, NextFunction } from "express";
import { userTable } from "../db/schema";
import { db } from "..";
import { eq } from "drizzle-orm";

export const checkUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const session_id = req.cookies?.session_id;

  if (!session_id) {
    return res.redirect("/register");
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
    return res.redirect("/register");
  }

  next();
};
