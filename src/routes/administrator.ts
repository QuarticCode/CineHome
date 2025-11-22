import { Router, type Response, type Request } from "express";
import { checkUser } from "../middleware/checkUser";
import { checkExpiration } from "../middleware/checkExpiration";
import { checkIsAdmin } from "../middleware/checkIsAdmin";
import { LoadPaths } from "../scanner/paths/load-paths";
import { db } from "..";
import { userTable } from "../db/user-schema";
import { seriesTable } from "../db/series-schema";

const administrator = Router();

administrator.get(
  "/administrator",
  checkUser,
  checkExpiration,
  checkIsAdmin,
  async (req: Request, res: Response) => {
    try {
      const routes = await LoadPaths();
      const users = await db.select().from(userTable);
      const series = await db.select().from(seriesTable);

      return res.render("admin", { routes, users, series });
    } catch (err) {
      return res.redirect(200, "/");
    }
  }
);

export default administrator;
