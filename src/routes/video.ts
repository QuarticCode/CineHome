import { Router, type Request, type Response } from "express";
import path from "path";
import fs from "fs";
import { settings } from "../settings";
import { checkUser } from "../middleware/checkUser";
import { checkExpiration } from "../middleware/checkExpiration";

const video = Router();

video.get(/^\/videos\/(.+)$/, checkUser, checkExpiration, (req: Request, res: Response) => {
  const relativePath = req.params[0] as string;
  const fullPath = path.join(settings.content_path, relativePath);

  if (!fs.existsSync(fullPath) || !relativePath) {
    return res.render("not-found");
  }

  const stat = fs.statSync(fullPath);

  if (stat.isDirectory()) {
    const contents = fs.readdirSync(fullPath).map((name) => {
      const itemPath = path.join(fullPath, name);
      const isDir = fs.statSync(itemPath).isDirectory();
      return { name, type: isDir ? "folder" : "video" };
    });
    res.render("folder", { contents, currentPath: relativePath });
  } else {
    res.render("watch", {
      videoPath: encodeURIComponent(relativePath),
      filename: path.basename(relativePath),
    });
  }
});

export default video;
