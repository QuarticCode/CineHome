import { Router } from "express";
import deleteUser from "./delete";
import userInfoRoute from "./user-info-route";
import userLogout from "./user-logout";
import userRegisterRoute from "./user-register-route";
import userSignInRoute from "./user-signin-route";
import userUpdateRoute from "./user-update";
import { checkUser } from "../../middleware/checkUser";

const user = Router();

user.use("/user", userSignInRoute);

user.use("/user", checkUser);

user.use("/user", deleteUser);
user.use("/user", userInfoRoute);
user.use("/user", userLogout);
user.use("/user", userRegisterRoute);
user.use("/user", userUpdateRoute);

export default user;
