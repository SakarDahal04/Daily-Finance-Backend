import { Router } from "express";
import { login, refresh, signup } from "../controllers/auth.js";
import { errorHandler } from "../errorHandler.js";

const authRouter: Router = Router();

authRouter.post("/register", errorHandler(signup));
authRouter.post("/login", errorHandler(login));
authRouter.post("/token/refresh", errorHandler(refresh))

export default authRouter;
