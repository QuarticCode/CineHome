import { Router, type Request, type Response } from "express";
import { AppDataSource } from "../data-source";
import { User } from "../models/User";

const router = Router();

router.get("/register", (req: Request, res: Response) => {
  res.render("register");
});

router.post("/register", async (req, res) => {
  const user = new User();

  user.name = req.body.name;
  user.phone_number = req.body.phone_number;
  req.body.is_admin == "on" ? (user.is_admin = true) : (user.is_admin = false);
  user.expired_date = req.body.expired_date;

  await AppDataSource.manager.save(user);

  res.cookie("userId", user.id, { httpOnly: true });
  res.redirect("/");
});

export default router;
