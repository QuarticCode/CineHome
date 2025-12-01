import express from "express";
import path from "path";

const app = express();

import home from "./routes/home";
import video from "./routes/video";
import cookieParser from "cookie-parser";
import accessRoute from "./routes/access-route";
import user from "./routes/user";
import administrator from "./routes/administrator";
import SettingsRoute from "./routes/setting";
import { LoadPaths } from "./scanner/paths/load-paths";
import { LoadSeries } from "./scanner/series/load-series";
import SeriesRoute from "./routes/series";

app.use(cookieParser());
app.use(express.urlencoded());
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "./views"));
app.use("/css", express.static(path.join(__dirname, "../css")));

// Charge statics media routes
const set_static_routes = async () => {
  const paths = await LoadPaths();
  const series_path = await LoadSeries();

  paths.map((static_path) => {
    app.use("/media", express.static(static_path.path));
  });

  series_path.map((static_serie_path) => {
    app.use(
      `/serie/${static_serie_path.id}`,
      express.static(static_serie_path.src)
    );
  });
};
app.use(
  "/thumbnails",
  express.static(path.join(__dirname, "..\\public\\thumbnails"))
);
set_static_routes();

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
app.use(SeriesRoute);

app.listen(parseInt(process.env.PORT!), "0.0.0.0", () => {
  console.log(`Servidor corriendo en http://localhost:${process.env.PORT}`);
});
