import { Router } from "express";
import AddPathRoute from "./add-path";
import DeletePathRoute from "./delete-path";
import UpdatePathRoute from "./update-path";
import DisconnectUser from "./disconnect-user";
import { checkIsAdmin } from "../../middleware/checkIsAdmin";

const SettingsRoute = Router();

SettingsRoute.use("/setting", checkIsAdmin);

SettingsRoute.use("/setting", AddPathRoute);
SettingsRoute.use("/setting", DeletePathRoute);
SettingsRoute.use("/setting", UpdatePathRoute);
SettingsRoute.use("/setting", DisconnectUser);

export default SettingsRoute;
