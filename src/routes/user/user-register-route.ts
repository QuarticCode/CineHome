import { Router, type Request, type Response } from "express";
import bcrypt from "bcryptjs";
import { User } from "../../types/User";
import { db } from "../..";
import { userTable } from "../../db/schema";

const userRegisterRoute = Router();

userRegisterRoute.get("/register", (req: Request, res: Response) => {
  res.render("register");
});

userRegisterRoute.post("/register", async (req, res) => {
  const password = bcrypt.hashSync(req.body.password, 10);

  const user: User = {
    name: req.body.name,
    phone_number: req.body.phone_number,
    password,
    expired_date: req.body.expired_date,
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

  res.cookie("session_id", returning_user.id, { httpOnly: true });

  return res.redirect(200, "/");
});

export default userRegisterRoute;
