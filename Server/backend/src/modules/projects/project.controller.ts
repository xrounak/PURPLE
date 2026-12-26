import { Request, Response, NextFunction } from "express";

export const projectsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  return res.status(200).json({
    success: true,
    message: "Now you can acess your presonal projects",
  });
};
