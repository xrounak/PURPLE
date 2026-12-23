import { db } from "../../db/index.js";
import { usersTable } from "../../db/schema.js";
import { insertUserSchema, type InsertUserData } from "./auth.types.js";
import { CreatedUserResult } from "./auth.types.js";

export const createUser = async (
  data: InsertUserData
): Promise<CreatedUserResult> => {
  const parsed = insertUserSchema.parse(data);

  const [user] = await db
    .insert(usersTable)
    .values(parsed)
    .returning({
      insertedId: usersTable.id,
      insertedName: usersTable.name,
      insertedEmail: usersTable.email,
      insertedUserName: usersTable.username,
      insertedAt: usersTable.createdAt,
    });

  if (!user) {
    throw new Error("User insertion did not return a record");
  }

  return user;
};