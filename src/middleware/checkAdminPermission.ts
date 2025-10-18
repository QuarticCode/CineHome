import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";

export const checkAdminPermission = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const admin_permission_token = req.cookies?.admin_permission_token;

  if (
    !admin_permission_token ||
    !bcrypt.compareSync(
      admin_permission_token,
      process.env.ADMIN_PASSWORD as string
    )
  ) {
    res.render("access-page", { error: ""});
  }

  next();
};
