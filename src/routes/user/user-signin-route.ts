import { Router, type Request, type Response } from "express";
import { db } from "../..";
import { userTable } from "../../db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

const userSignInRoute = Router();

userSignInRoute.get("/signin", async (req: Request, res: Response) => {
  res.render("signin");
});

userSignInRoute.post("/signin", async (req: Request, res: Response) => {
  const { name, password } = req.body;

  console.log(req.body);

  const match = await db
    .select()
    .from(userTable)
    .where(eq(userTable.name, name))
    .limit(1)
    .then((e) => {
      return e[0];
    });

  console.log(match);

  if (match && bcrypt.compareSync(password, match.password)) {
    res.cookie("session_token", match.password);
  }
  res.cookie("session_id", match.id, { httpOnly: true });

  res.redirect(301, "/");
});

export default userSignInRoute;
