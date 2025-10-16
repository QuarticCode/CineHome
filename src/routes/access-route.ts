import { Router, type Request, type Response } from "express";
import bcrypt from "bcryptjs";

const accessRoute = Router();

accessRoute.get("/access", (req: Request, res: Response) => {
  res.render("access-page", { error: "" });
});

accessRoute.post("/access", (req: Request, res: Response) => {
  const { password } = req.body;

  if (!bcrypt.compareSync(password, process.env.ADMIN_PASSWORD as string)) {
    return res.render("access-page", { error: "Incorrect Password" });
  } else {
    res.cookie("admin_permission_token", bcrypt.hashSync(password, 10), {
      httpOnly: true,
      expires: new Date(Date.now() + 90000),
    });
    res.render("register", { password_error: "" });
  }
});

export default accessRoute;
