import { z } from "zod";
import { createInsertSchema } from 'drizzle-orm/zod';
import { usersTable } from "../../db/schema.js";
import { registerSchema } from "./auth.validator.js";

export const insertUserSchema = createInsertSchema(usersTable,{
    email : z.email().trim().toLowerCase(),
    username : (schema)=>schema.trim().toLowerCase()
});


export type InsertUserData = z.infer<typeof insertUserSchema>;

export type RegisterDataType = z.infer<typeof registerSchema>;

export type CreatedUserResult = {
  insertedId: number;
  insertedName: string;
  insertedEmail: string;
  insertedUserName: string;
  insertedAt: Date;
};