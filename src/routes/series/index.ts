import { Router } from "express";
import SerieRoute from "./serie";
import { checkUser } from "../../middleware/checkUser";
import { checkExpiration } from "../../middleware/checkExpiration";
import GetSerie from "./get-serie";
const SeriesRoute = Router();

SeriesRoute.use(checkUser, checkExpiration);
SeriesRoute.use("/serie", SerieRoute);
SeriesRoute.use("/serie", GetSerie);

export default SeriesRoute;
