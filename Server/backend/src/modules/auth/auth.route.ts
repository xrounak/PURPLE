import { Router} from "express";
import { loginController, registerController } from "./auth.controller.js";
import { validate } from "../../middleware/validator.middleware.js";
import { loginSchema, registerSchema } from "./auth.validator.js";

const authRouter = Router();

authRouter.post('/register',validate(registerSchema),registerController);
authRouter.post('/login',validate(loginSchema),loginController);

export default authRouter;