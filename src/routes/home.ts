import { Router, type Request, type Response } from "express";
import fs from "fs";
import path from "path";

const home = Router();

home.get("/", (req: Request, res: Response) => {
  const contents = fs
    .readdirSync(path.join(__dirname, "../../public/videos"))
    .map((name) => {
      const itemPath = path.join(
        path.join(__dirname, "../../public/videos"),
        name
      );
      const isDir = fs.statSync(itemPath).isDirectory();
      return { name, type: isDir ? "folder" : "video" };
    });
  res.render("folder", { contents, currentPath: "" });
});

export default home;
