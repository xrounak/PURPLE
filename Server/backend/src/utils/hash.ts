import argon2 from "argon2";
import { createHash } from "node:crypto";

export const hashPassword = async (password: string): Promise<string> => {
  return await argon2.hash(password);
};

export const verifyPassword = async (
  hash: string,
  plain: string,
): Promise<boolean> => {
  return await argon2.verify(hash, plain);
};

export const hashToken = (token: string): string => {
    return createHash("sha256").update(token).digest("hex");
};
