import { db } from "../../db/index.js";
import { usersTable } from "../../db/schema.js";
import { insertUserSchema, type InsertUserData } from "./auth.types.js";
import { CreatedUserResult } from "./auth.types.js";
import { eq } from "drizzle-orm";

export const createUser = async (
  data: InsertUserData
): Promise<CreatedUserResult> => {
  const parsed = insertUserSchema.parse(data);

  const [user] = await db
    .insert(usersTable)
    .values(parsed)
    .returning({
      Id: usersTable.id,
      Name: usersTable.name,
      Email: usersTable.email,
      UserName: usersTable.username,
      At: usersTable.createdAt,
    });

  if (!user) {
    throw new Error("User insertion did not return a record");
  }

  return user;
};

export const findUserByEmail = async (email: string): Promise<CreatedUserResult | null> => {
  const e = email.trim().toLowerCase();
  const [data] = await db.select({
    "Id": usersTable.id,
    "Name": usersTable.name,
    "Email": usersTable.email,
    "UserName": usersTable.username,
    "At": usersTable.createdAt
  }).from(usersTable).where(eq(usersTable.email, e)).limit(1);

  if (!data) return null;
  return data;
}

export const findUserByUsername = async (username: string): Promise<CreatedUserResult | null> => {
  const e = username.trim().toLocaleLowerCase();

  const [data] = await db.select({
    "Id": usersTable.id,
    "Name": usersTable.name,
    "Email": usersTable.email,
    "UserName": usersTable.username,
    "At": usersTable.createdAt
  }).from(usersTable).where(eq(usersTable.username, e)).limit(1);

  if (!data) return null;
  return data;
}

