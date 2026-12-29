import { Request, Response, NextFunction } from "express";
import type { CreateProjectInput } from "./project.types.js";
import {
  createProjectService,
  getProjectByIdService,
  getProjectsByUserIdService,
} from "./projects.service.js";
import { AppError } from "../../utils/appError.js";

export const CreateProjectsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.userId;
    if (!userId) throw AppError.unauthorized();
    const data = req.body as CreateProjectInput;
    const project = await createProjectService(data, userId);

    return res.status(200).json({
      success: true,
      project,
    });
  } catch (error) {
    next(error);
  }
};

export const getProjectByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = req.params.id as string;

    const userId = req.userId;
    if (!userId) throw AppError.unauthorized();
    const project = await getProjectByIdService(id, userId);

    if (project == null) throw AppError.notFound("Project not found");

    return res.status(200).json({
      success: true,
      project,
    });
  } catch (error) {
    next(error);
  }
};

export const getProjectsByUserIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.userId;
    if (!userId) throw AppError.unauthorized();
    const projects = await getProjectsByUserIdService(userId);

    return res.status(200).json({
      success: true,
      projects,
    });
  } catch (error) {
    next(error);
  }
};
