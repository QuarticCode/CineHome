import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";

export const checkIsAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const session_admin_token = req.cookies?.session_admin_token;

  if (
    !session_admin_token ||
    !bcrypt.compareSync(
      session_admin_token,
      process.env.ADMIN_PASSWORD as string
    )
  ) {
    return res.redirect("/");
  }

  next();
};
