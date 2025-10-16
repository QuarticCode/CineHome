import { Router, type Response, type Request } from "express";
import { existsSync } from "fs";
import { settings } from "../settings";
import { checkUser } from "../middleware/checkUser";
import { checkExpiration } from "../middleware/checkExpiration";
import { checkIsAdmin } from "../middleware/checkIsAdmin";

const admin = Router();

admin.get(
  "/admin",
  checkUser,
  checkExpiration,
  checkIsAdmin,
  (req: Request, res: Response) => {
    res.render("admin");
  }
);

admin.post(
  "/admin",
  checkUser,
  checkExpiration,
  checkIsAdmin,
  (req: Request, res: Response) => {
    const { path } = req.body;

    if (existsSync(path)) {
      settings.setPath(path);
      res.render("admin");
    } else {
      res.render("admin");
    }
  }
);

export default admin;
