import { z } from "zod";
import { createInsertSchema } from "drizzle-orm/zod";
import { refreshTokens, usersTable } from "../../db/schema.js";


export const registerSchema = z.object({
  name: z
    .string()
    .min(5, "name must be more than 5 char")
    .max(100, "name must be less than 100 char"),

  email: z.email("Invalid email address"), 
  
  username: z
    .string()
    .min(3, "username must be more than 3 char")
    .max(30, "username must be less than 30 char"),
    
  password: z.string().min(8, "password must be at least 8 char"),
});

export const loginSchema = z.object({
  username: z
    .string()
    .min(3, "username must be more than 3 char")
    .max(30, "username must be less than 30 char"),
    
  password: z.string().min(8, "password must be at least 8 char"),
});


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




