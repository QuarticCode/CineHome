import { Router } from "express";
import AddPathRoute from "./add-path";
import DeletePathRoute from "./delete-path";
import UpdatePathRoute from "./update-path";

const SettingsRoute = Router();

SettingsRoute.use("/setting", AddPathRoute);
SettingsRoute.use("/setting", DeletePathRoute);
SettingsRoute.use("/setting", UpdatePathRoute);

export default SettingsRoute;
