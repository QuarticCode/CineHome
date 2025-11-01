import { Router, type Request, type Response } from "express";
import { db } from "../..";
import { userTable } from "../../db/user-schema";
import { eq } from "drizzle-orm";

const DisconnectUser = Router();

DisconnectUser.post("/disconnect", async (req: Request, res: Response) => {
  try {
    const { id } = req.body;

    if (!id) throw new Error();

    await db
      .update(userTable)
      .set({ is_connected: "off" })
      .where(eq(userTable.id, id));

    return res.redirect(301, "/administrator");
  } catch (err) {
    return res.redirect(301, "/administrator");
  }
});

export default DisconnectUser;
