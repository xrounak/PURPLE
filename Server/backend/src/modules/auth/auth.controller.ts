import { Request, Response, NextFunction } from "express";
import type { RegisterDataType } from "./auth.types.js";
import { registerService } from "./auth.service.js";
import { CreatedUserResult } from "./auth.types.js";
import z from "zod";
import { signAccessToken } from "../../utils/jwt.js";
import { TokenPayload } from "../../utils/jwt.js";
import { ACCESSTOKENLIFE } from "../../const/index.js";

export const registerController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = req.body as RegisterDataType;

    type createduser = z.infer<CreatedUserResult>;


    const payload: TokenPayload = { userName: data.username };
    const accesstoken = await signAccessToken(payload);

    const user: createduser = await registerService(data);

    res.cookie("accesstoken", accesstoken, {
      httpOnly: true,                         // blocks document.cookie access (XSS protection)
      secure: false,                         // requires HTTPS in production
      sameSite: "lax",      // "none" needed if frontend & API are on different domains
      maxAge: ACCESSTOKENLIFE * 1000,                 // 15 minutes in milliseconds
    });

    return res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
