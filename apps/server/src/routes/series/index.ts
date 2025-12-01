import { Router } from "express";
import SerieRoute from "./serie";
import { checkUser } from "../../middleware/checkUser";
import { checkExpiration } from "../../middleware/checkExpiration";
import GetSerie from "./get-serie";
import AddSerieRoute from "./add-serie";
import DeleteSerieRoute from "./delete-serie";
const SeriesRoute = Router();

SeriesRoute.use(checkUser, checkExpiration);
SeriesRoute.use("/serie", GetSerie);
SeriesRoute.use("/serie", DeleteSerieRoute);
SeriesRoute.use("/serie", AddSerieRoute);
SeriesRoute.use("/serie", SerieRoute);

export default SeriesRoute;
