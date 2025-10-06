import express from "express";
import path from "path";
import fs from "fs";

const app = express();
const PORT = 3000;
const VIDEO_ROOT = path.join(__dirname, "../public/videos");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));
app.use("/media", express.static(VIDEO_ROOT));
app.use("/css", express.static(path.join(__dirname, "../css")));

// Ruta dinámica usando expresión regular compatible con Express 5
app.get(/^\/videos\/(.+)$/, (req, res) => {
  const relativePath = req.params[0] as string;
  const fullPath = path.join(VIDEO_ROOT, relativePath);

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

// Página raíz
app.get("/", (req, res) => {
  const contents = fs.readdirSync(VIDEO_ROOT).map((name) => {
    const itemPath = path.join(VIDEO_ROOT, name);
    const isDir = fs.statSync(itemPath).isDirectory();
    return { name, type: isDir ? "folder" : "video" };
  });
  res.render("folder", { contents, currentPath: "" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
