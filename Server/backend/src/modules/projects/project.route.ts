import { Router,Request,Response } from "express";
import { projectsController } from "./project.controller.js";
import { requireAuth } from "../../middleware/auth.middleware.js";

const projectRouter = Router();

projectRouter.get('/',requireAuth,projectsController);

export default projectRouter