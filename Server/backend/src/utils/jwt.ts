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

export const signAccessToken = async (payload: string) =>
  jwt.sign({ username: payload }, ACCESS_SECRET, {
    expiresIn: ACCESSTOKENLIFE,
    algorithm: "HS256",
  });

export const generateRefreshToken = () => {
  return randomBytes(32).toString("base64url");
};

export const verifyAccessToken = (token: string):string => {
  const decoded = jwt.verify(token, ACCESS_SECRET, {
    algorithms: ["HS256"],
  });
  console.log("ver")
  if (
    typeof decoded !== "object" ||
    decoded === null ||
    typeof decoded.username !== "string"
  ) {
    throw AppError.unauthorized("Invalid token payload", "INVALID_TOKEN");
  }
  return decoded.username;
};
