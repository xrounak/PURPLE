import { Router, Request, Response } from "express";
import { CreateProjectsController, getProjectByIdController, getProjectsByUserIdController } from "./project.controller.js";
import { requireAuth } from "../../middleware/auth.middleware.js";
import { validate } from "../../middleware/validator.middleware.js";
import { createProjectSchema } from "./project.types.js";

const projectRouter = Router();
projectRouter.use(requireAuth);
projectRouter.get('/projects', getProjectsByUserIdController);
projectRouter.post('/create', validate(createProjectSchema), CreateProjectsController);
projectRouter.get('/:id', getProjectByIdController);
export default projectRouter