import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/appError.js";
import { verifyAccessToken } from "../utils/jwt.js";

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(AppError.unauthorized("Missing access token", "MISSING_TOKEN"))
  }

  try {
    const acessToken = authHeader.split(" ")[1];
    const id = verifyAccessToken(acessToken);
    req.userId=id;
    next()
  } catch (error) {
    return next(AppError.unauthorized("Invalid or expired token", "INVALID_TOKEN"))
  }
};
