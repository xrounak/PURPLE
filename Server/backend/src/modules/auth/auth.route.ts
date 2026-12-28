import { Router} from "express";
import { loginController, logoutController, refreshController, registerController } from "./auth.controller.js";
import { validate } from "../../middleware/validator.middleware.js";
import { loginSchema, registerSchema } from "./auth.validator.js";
import z from "zod";

const authRouter = Router();

authRouter.post('/register',validate(registerSchema),registerController);
authRouter.post('/login',validate(loginSchema),loginController);
authRouter.post('/logout',logoutController);
authRouter.post('/refresh',refreshController);

export default authRouter;