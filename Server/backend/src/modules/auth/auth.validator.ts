import { z } from "zod";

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