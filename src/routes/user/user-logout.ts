import { Router, type Request, type Response } from "express";
import { checkUser } from "../../middleware/checkUser";

const userLogout = Router();

userLogout.post("/logout", checkUser, (req: Request, res: Response) => {
  res.clearCookie("session_id");
  res.clearCookie("session_token");

  res.redirect(301, "/");
});

export default userLogout;
