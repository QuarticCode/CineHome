import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";

export const checkAdminPermission = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const admin_permission_token = req.cookies?.admin_permission_token;
    if (!admin_permission_token) throw new Error();
    const isValid = await bcrypt.compare(
      process.env.ADMIN_PASSWORD_NOHASH!,
      admin_permission_token
    );
    if (!isValid) return res.render("access-page", { error: "" });
    return next();
  } catch (err) {
    return res.status(500).send("Internal error");
  }
};
