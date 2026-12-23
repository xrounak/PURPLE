import { Router} from "express";
import { registerController } from "./auth.controller.js";
import { validate } from "../../middleware/validator.middleware.js";
import { registerSchema } from "./auth.validator.js";

const authRouter = Router();

authRouter.post('/register',validate(registerSchema),registerController);
// authRouter.post('/login');

export default authRouter;