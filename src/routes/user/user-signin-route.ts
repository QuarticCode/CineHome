import { Router, type Request, type Response } from "express";
import { db } from "../..";
import { userTable } from "../../db/user-schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

const userSignInRoute = Router();

userSignInRoute.get("/signin", (req: Request, res: Response) => {
  res.render("signin");
});

userSignInRoute.post("/signin", async (req: Request, res: Response) => {
  try {
    const { name, password } = req.body;

    const match = await db
      .select()
      .from(userTable)
      .where(eq(userTable.name, name))
      .limit(1)
      .then((e) => {
        return e[0];
      });

    if (!match) {
      return res.render("signin", { error: "Invalid User" });
    }

    if (match.is_connected == "on") {
      return res.render("signin", { error: "El usuario ya esta conectado..." });
    }

    if (!bcrypt.compareSync(password, match.password)) {
      return res.render("signin", { error: "Incorrect Password" });
    }

    const resolve = await db
      .update(userTable)
      .set({ is_connected: "on" })
      .where(eq(userTable.id, match.id))
      .returning()
      .then((e) => {
        return e[0];
      });

    if (!resolve) throw new Error();

    res.cookie("session_token", match.password, {
      httpOnly: true,
      expires: new Date(match.expired_date.toString()),
    });

    res.cookie("session_id", match.id, {
      httpOnly: true,
      expires: new Date(match.expired_date.toString()),
    });

    res.redirect(301, "/");
  } catch (err) {
    return res.render("access-page", { error: "Internal Server Error" });
  }
});

export default userSignInRoute;
