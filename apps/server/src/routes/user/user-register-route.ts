import { Router, type Request, type Response } from "express";
import bcrypt from "bcryptjs";
import { User } from "../../types/User";
import { db } from "../..";
import { userTable } from "../../db/user-schema";
import { checkAdminPermission } from "../../middleware/checkAdminPermission";

const userRegisterRoute = Router();

userRegisterRoute.get(
  "/register",
  checkAdminPermission,
  (req: Request, res: Response) => {
    return res.render("register");
  }
);

userRegisterRoute.post(
  "/register",
  checkAdminPermission,
  async (req: Request, res: Response) => {
    try {
      const rawPassword = req.body.password as string;

      if (!rawPassword || rawPassword.length < 8) {
        return res.render("register", {
          password_error: "Debe de tener al menos 8 caracteres",
        });
      }

      const password = bcrypt.hashSync(rawPassword, 10);

      const user: User = {
        name: req.body.name,
        phone_number: req.body.phone_number,
        password,
        expired_date: req.body.expired_date,
        is_connected: "on",
      };

      const inserted = await db
        .insert(userTable)
        .values({ ...user })
        .returning();

      const returning_user = inserted[0];

      if (!returning_user) {
        return res.status(500).render("register", {
          general_error: "No se pudo registrar el usuario",
        });
      }

      res.cookie(
        "session_token",
        bcrypt.hashSync(returning_user.id.toString(), 10),
        {
          expires: new Date(returning_user.expired_date.toString()),
          httpOnly: true,
        }
      );

      res.cookie("session_id", returning_user.id, {
        httpOnly: true,
        expires: new Date(returning_user.expired_date.toString()),
      });

      res.clearCookie("admin_permission_token");

      return res.redirect(301, "/");
    } catch (err) {
      console.error("Error en registro:", err);
      return res.status(500).render("register", {
        general_error: "Ocurrió un error al registrar el usuario",
      });
    }
  }
);

export default userRegisterRoute;
