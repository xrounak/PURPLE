import jwt from "jsonwebtoken";

export interface TokenPayload {
  userId: string;
  role?: string;
}

const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET!;
const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET!;

export const signAccessToken = async (payload: TokenPayload) =>
  jwt.sign(payload, ACCESS_SECRET, { expiresIn: "15m", algorithm: "HS256" });

export const signRefreshToken = async (payload: TokenPayload) =>
  jwt.sign(payload, REFRESH_SECRET, { expiresIn: "7d", algorithm: "HS256" });

export const verifyAccessToken = async (token: string) => {
  const decoded = jwt.verify(token, process.env.ACCESS_SECRET!, {
    algorithms: ["HS256"],
  });
  return decoded as TokenPayload;
};

export const verifyRefreshToken = async (token: string) =>
  jwt.verify(token, REFRESH_SECRET, { algorithms: ["HS256"] }) as TokenPayload;
