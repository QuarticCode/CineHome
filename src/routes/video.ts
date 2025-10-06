import { Router, type Request, type Response } from "express";
import path from "path";
import fs from "fs";

const video = Router();

video.get(/^\/videos\/(.+)$/, (req, res) => {
  const relativePath = req.params[0] as string;
  const fullPath = path.join(
    path.join(__dirname, "../../public/videos"),
    relativePath
  );

  if (!fs.existsSync(fullPath)) {
    return res.status(404).send("No encontrado");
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
