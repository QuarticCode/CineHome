import { Router, type Request, type Response } from "express";
import bcrypt from "bcryptjs";
import { User } from "../../types/User";
import { db } from "../..";
import { userTable } from "../../db/schema";
import { checkAdminPermission } from "../../middleware/checkAdminPermission";

const userRegisterRoute = Router();

userRegisterRoute.get(
  "/register",
  checkAdminPermission,
  (req: Request, res: Response) => {
    res.render("register", { password_error: "" });
  }
);

userRegisterRoute.post("/register", checkAdminPermission, async (req, res) => {
  if (req.body.password) {
    const password = req.body.password as string;

    if (password.length < 8) {
      return res.render("register", {
        password_error: "Debe de tener al menos 8 caracteres",
      });
    }

    if (!password.includes("@") || !password.includes("*")) {
      return res.render("register", {
        password_error: "Debe de tener al menos una @ o un *",
      });
    }
  }

  const password = bcrypt.hashSync(req.body.password, 10);

  const user: User = {
    name: req.body.name,
    phone_number: req.body.phone_number,
    password,
    expired_date: req.body.expired_date,
    is_connected: "on",
  };

  const returning_user = await db
    .insert(userTable)
    .values({ ...user })
    .returning()
    .then((e) => {
      return e[0];
    });

  res.cookie(
    "session_token",
    bcrypt.hashSync(returning_user.id.toString(), 10),
    {
      httpOnly: true,
    }
  );

  res.cookie("session_id", returning_user.id, {
    httpOnly: true,
    expires: new Date(returning_user.expired_date.toString()),
  });

  res.clearCookie("admin_permission_token");

  res.redirect(301, "/");
});

export default userRegisterRoute;
