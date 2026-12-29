import jwt from "jsonwebtoken";
import "dotenv/config";
import { ACCESSTOKENLIFE } from "../const/index.js";
import { randomBytes } from "node:crypto";
import { AppError } from "./appError.js";

export interface TokenPayload {
  username: string;
}

const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET!;
// const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET!;

export const signAccessToken = async (id: number) =>
  jwt.sign({ userId: id }, ACCESS_SECRET, {
    expiresIn: ACCESSTOKENLIFE,
    algorithm: "HS256",
  });

export const generateRefreshToken = () => {
  return randomBytes(32).toString("base64url");
};

export const verifyAccessToken = (token: string):number => {
  const decoded = jwt.verify(token, ACCESS_SECRET, {
    algorithms: ["HS256"],
  });
  if (
    typeof decoded !== "object" ||
    decoded === null ||
    typeof decoded.userId !== "number"
  ) {
    throw AppError.unauthorized("Invalid token payload", "INVALID_TOKEN");
  }
  return decoded.userId;
};
