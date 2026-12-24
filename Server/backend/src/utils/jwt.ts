import jwt from "jsonwebtoken";
import "dotenv/config";
import { ACCESSTOKENLIFE } from "../const/index.js"

export interface TokenPayload {
  userName: string;
}

const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET!;
// const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET!;

export const signAccessToken = async (payload: TokenPayload) =>
  jwt.sign(payload, ACCESS_SECRET, { expiresIn: ACCESSTOKENLIFE, algorithm: "HS256" });

// export const signRefreshToken = async (payload: TokenPayload) =>
//   jwt.sign(payload, REFRESH_SECRET, { expiresIn: "7d", algorithm: "HS256" });

export const verifyAccessToken = async (token: string) => {
  const decoded = jwt.verify(token, ACCESS_SECRET, {
    algorithms: ["HS256"],
  });
  return decoded as TokenPayload;
};
