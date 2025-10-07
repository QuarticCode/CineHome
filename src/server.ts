import express from "express";
import path from "path";

const app = express();
const PORT = 3000;

import home from "./routes/home";
import video from "./routes/video";
import admin from "./routes/admin";
import router from "./routes/user.routes";
import { settings } from "./settings";
import { AppDataSource } from "./data-source";
import cookieParser from "cookie-parser";

app.use(cookieParser());
app.use(express.urlencoded());
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));
app.use("/media", express.static(settings.content_path));
app.use("/css", express.static(path.join(__dirname, "../css")));

AppDataSource.initialize().then(() => {
  app.use("/", router);
  // Página raíz
  app.use(home);
  // Ruta dinámica usando expresión regular compatible con Express 5
  app.use(video);
  // Admin Page
  app.use(admin);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
