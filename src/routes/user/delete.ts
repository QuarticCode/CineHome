import { Router, type Request, type Response } from "express";
import { db } from "../..";
import { userTable } from "../../db/user-schema";
import { eq } from "drizzle-orm";

const deleteUser = Router();

deleteUser.post("/delete", async (req: Request, res: Response) => {
  try {
    const { name } = req.body;

    const returning_user = await db
      .delete(userTable)
      .where(eq(userTable.name, name))
      .limit(1)
      .returning();

    if (!returning_user) {
      throw new Error();
    }

    return res.render("admin");
  } catch (err) {
    return res.render("admin", { delete_error: "Invalid User" });
  }
});

export default deleteUser;