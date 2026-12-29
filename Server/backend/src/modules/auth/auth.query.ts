import { db } from "../../db/index.js";
import { usersTable, refreshTokens } from "../../db/schema.js";
import {
  insertUserSchema,
  type InsertUserData,
  UserDataWithPassword,
  CreatedUserResult,
} from "./auth.types.js";
import { eq } from "drizzle-orm";

export type DbExecutor =
  | typeof db
  | Parameters<Parameters<typeof db.transaction>[0]>[0];

export const createUser = async (
  data: InsertUserData,
  executor: DbExecutor = db,
): Promise<CreatedUserResult> => {
  const parsed = insertUserSchema.parse(data);

  const [user] = await executor.insert(usersTable).values(parsed).returning({
    id: usersTable.id,
    name: usersTable.name,
    email: usersTable.email,
    username: usersTable.username,
    at: usersTable.createdAt,
  });

  if (!user) {
    throw new Error("User insertion did not return a record");
  }

  return user;
};

export const findUserById = async (id: number): Promise<CreatedUserResult> => {
  const [data] = await db
    .select({
      id: usersTable.id,
      name: usersTable.name,
      email: usersTable.email,
      username: usersTable.username,
      at: usersTable.createdAt,
    })
    .from(usersTable)
    .where(eq(usersTable.id, id))
    .limit(1);

  return data;
};

export const findUserByEmail = async (
  email: string,
): Promise<CreatedUserResult> => {
  const e = email.trim().toLowerCase();
  const [data] = await db
    .select({
      id: usersTable.id,
      name: usersTable.name,
      email: usersTable.email,
      username: usersTable.username,
      at: usersTable.createdAt,
    })
    .from(usersTable)
    .where(eq(usersTable.email, e))
    .limit(1);

  return data;
};

export const findUserByUsername = async (
  username: string,
): Promise<CreatedUserResult> => {
  const e = username.trim().toLowerCase();

  const [data] = await db
    .select({
      id: usersTable.id,
      name: usersTable.name,
      email: usersTable.email,
      username: usersTable.username,
      at: usersTable.createdAt,
    })
    .from(usersTable)
    .where(eq(usersTable.username, e))
    .limit(1);

  return data;
};

export const findUserForAuth = async (
  username: string,
): Promise<UserDataWithPassword> => {
  const e = username.trim().toLowerCase();

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.username, e))
    .limit(1);
  return user;
};

export const createRefreshToken = async (
  userId: number,
  tokenHash: string,
  expiresAt: Date,
  executor: DbExecutor = db,
) => {
  const refreshToken = await executor
    .insert(refreshTokens)
    .values({ userId, tokenHash, expiresAt });
};

export const revokeRefreshTokenByHash = async (
  tokenHash: string,
  executor: DbExecutor = db,
) => {
  const [data] = await executor
    .update(refreshTokens)
    .set({ revoked: true })
    .where(eq(refreshTokens.tokenHash, tokenHash))
    .returning();

  return data;
};

export const findRefreshTokenByHash = async (
  hash: string,
  executor: DbExecutor = db,
): Promise<{
  id: string;
  userId: number;
  tokenHash: string;
  expiresAt: Date;
  revoked: boolean;
  createdAt: Date;
}> => {
  const [token] = await executor
    .select()
    .from(refreshTokens)
    .where(eq(refreshTokens.tokenHash, hash))
    .limit(1);

  return token;
};

export const revokeAllTokenOfUser = async (
  userId: number, 
  executor: DbExecutor = db
) => {
  await executor
    .update(refreshTokens)
    .set({ revoked: true })
    .where(eq(refreshTokens.userId, userId));
};
