import { Router, type Response, type Request } from "express";
import { checkUser } from "../middleware/checkUser";
import { checkExpiration } from "../middleware/checkExpiration";
import { checkIsAdmin } from "../middleware/checkIsAdmin";
import { LoadPaths } from "../scanner/load-paths";

const administrator = Router();

administrator.get(
  "/administrator",
  checkUser,
  checkExpiration,
  checkIsAdmin,
  async (req: Request, res: Response) => {
    try {
      const routes = await LoadPaths();
      return res.render("admin", { routes });
    } catch (err) {
      return res.redirect(200, "/");
    }
  }
);

export default administrator;
