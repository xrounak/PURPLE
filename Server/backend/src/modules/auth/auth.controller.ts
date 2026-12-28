import { Request, Response, NextFunction } from "express";
import type { RegisterDataType, loginDataType } from "./auth.types.js";
import {
  registerService,
  loginService,
  logoutService,
  refreshService
} from "./auth.service.js";
import { ACCESSTOKENLIFE, REFRESHTOKENLIFE } from "../../const/index.js";
export const registerController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = req.body as RegisterDataType;
    const { accessToken, refreshToken, ...user } = await registerService(data);

    res.cookie("accessToken", accessToken, {
      httpOnly: false,
      secure: false,
      sameSite: "lax",
      maxAge: ACCESSTOKENLIFE * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: REFRESHTOKENLIFE * 1000,
    });

    return res.status(201).json({
      success: true,
      user,
      accessToken,
    });
  } catch (error) {
    next(error);
  }
};

export const loginController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { username, password } = req.body as loginDataType;
    const { accessToken, refreshToken, ...user } = await loginService(
      username,
      password,
    );
    res.cookie("accessToken", accessToken, {
      httpOnly: false,
      secure: false,
      sameSite: "lax",
      maxAge: ACCESSTOKENLIFE * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: REFRESHTOKENLIFE * 1000,
    });

    return res.status(200).json({
      success: true,
      user,
      accessToken,
    });
  } catch (error) {
    next(error);
  }
};

export const logoutController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.cookies?.refreshToken;
  try {
    await logoutService(token);

    res.clearCookie("refreshToken", {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
    });
    res.clearCookie("accessToken");

    return res.status(200).json({
      success: true,
      message: "logout",
    });
  } catch (error) {
    next(error);
  }
};


export const refreshController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.cookies?.refreshToken;
    console.log(req.cookies);
    const { accessToken, refreshToken, ...user } = await refreshService(token);

    res.cookie("accessToken", accessToken, {
      httpOnly: false,
      secure: false,
      sameSite: "lax",
      maxAge: ACCESSTOKENLIFE * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: REFRESHTOKENLIFE * 1000,
    });

    return res.status(200).json({
      success: true,
      user,
      accessToken,
    });
  } catch (error) {
    res.clearCookie("refreshToken", {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
    });
    res.clearCookie("accessToken");
    next(error);
  }
};
