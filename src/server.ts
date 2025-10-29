import express from "express";
import path from "path";

const app = express();
const PORT = 3000;

import home from "./routes/home";
import video from "./routes/video";
import { settings } from "./settings";
import cookieParser from "cookie-parser";
import accessRoute from "./routes/access-route";
import user from "./routes/user";
import administrator from "./routes/administrator";
import SettingsRoute from "./routes/setting";

app.use(cookieParser());
app.use(express.urlencoded());
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));
app.use("/media", express.static(settings.content_path));
app.use("/css", express.static(path.join(__dirname, "../css")));

// Video.js source files
app.use(
  "/video/js",
  express.static(
    path.join(__dirname, "../node_modules/video.js/dist/video.min.js")
  )
);
app.use(
  "/video/css",
  express.static(
    path.join(__dirname, "../node_modules/video.js/dist/video-js.css")
  )
);

app.use(accessRoute);
app.use(home);
app.use(video);
app.use(user);
app.use(administrator);
app.use(SettingsRoute);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
