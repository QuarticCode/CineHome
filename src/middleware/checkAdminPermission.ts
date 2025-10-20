import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";

export const checkAdminPermission = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const admin_permission_token = req.cookies?.admin_permission_token;
    if (!admin_permission_token) throw new Error();
    if (
      !bcrypt.compareSync(
        process.env.ADMIN_PASSWORD_NOHASH!,
        admin_permission_token
      )
    ) {
      return res.render("access-page");
    }
    next();
  } catch (err) {
    return res.status(500).send("Internal error");
  }
};
