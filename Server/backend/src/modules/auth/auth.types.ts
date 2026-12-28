import { z } from "zod";
import { createInsertSchema } from "drizzle-orm/zod";
import { refreshTokens, usersTable } from "../../db/schema.js";
import { loginSchema, registerSchema } from "./auth.validator.js";

export const insertUserSchema = createInsertSchema(usersTable, {
  email: z.email().trim().toLowerCase(),
  username: (schema) => schema.trim().toLowerCase(),
});
export const createRefreshTokenSchema = createInsertSchema( refreshTokens);

export type InsertUserData = z.infer<typeof insertUserSchema>;
export type RegisterDataType = z.infer<typeof registerSchema>;
export type loginDataType = z.infer<typeof loginSchema>;

export type CreatedUserResult = {
  id: number;
  name: string;
  email: string;
  username: string;
  at: Date;
};

export type UserDataWithPassword = {
  id: number;
  name: string;
  email: string;
  username: string;
  passwordHash: string;
  createdAt: Date;
};

export type UserDataWithTokens = {
  id: number;
  name: string;
  email: string;
  username: string;
  accessToken?: string;
  refreshToken?: string;
};




