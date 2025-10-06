import { Router, type Request, type Response } from "express";
import fs from "fs";
import path from "path";
import { settings } from "../settings";

const home = Router();

home.get("/", (req: Request, res: Response) => {
  const contents = fs
    .readdirSync(settings.content_path)
    .map((name) => {
      const itemPath = path.join(
        settings.content_path,
        name
      );
      const isDir = fs.statSync(itemPath).isDirectory();
      return { name, type: isDir ? "folder" : "video" };
    });
  res.render("folder", { contents, currentPath: "" });
});

export default home;
