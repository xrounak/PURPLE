import {
  createUser,
  findUserByEmail,
  findUserByUsername,
  findUserForAuth,
  createRefreshToken,
  revokeRefreshTokenByHash,
} from "./auth.query.js";
import { RegisterDataType } from "./auth.types.js";
import { hashPassword, verifyPassword, hashToken } from "../../utils/hash.js";
import { AppError } from "../../utils/appError.js";
import { CreatedUserResult, UserDataWithTokens } from "./auth.types.js";
import { signAccessToken, generateRefreshToken } from "../../utils/jwt.js";
import { REFRESHTOKENLIFE } from "../../const/index.js";
import { db } from "../../db/index.js";

export const registerService = async (
  data: RegisterDataType,
): Promise<UserDataWithTokens> => {
  const existingUser = await findUserByEmail(data.email);
  if (existingUser) throw AppError.conflict("Email already registred");

  const existingUser2 = await findUserByUsername(data.username);
  if (existingUser2) throw AppError.conflict("Username taken");

  const hashedPassword = await hashPassword(data.password);

  const refreshToken = generateRefreshToken();
  const refresTokenHash = hashToken(refreshToken);
  const expiresAt = new Date(Date.now() + REFRESHTOKENLIFE * 1000);

  const user = await db.transaction(async (tx) => {
    const created: UserDataWithTokens = await createUser(
      {
        name: data.name,
        email: data.email,
        username: data.username,
        passwordHash: hashedPassword,
      },
      tx,
    );
    await createRefreshToken(created.id, refresTokenHash, expiresAt, tx);
    created.accessToken = await signAccessToken(created.username);
    created.refreshtoken = refreshToken;
    return created;
  });

  return user;
};

export const loginService = async (
  username: string,
  password: string,
): Promise<UserDataWithTokens> => {
  const user = await findUserForAuth(username);
  if (!user)
    throw AppError.unauthorized("username does not exists", "Invalid username");

  const isLegit: boolean = await verifyPassword(user.passwordHash, password);

  if (!isLegit)
    throw AppError.unauthorized("Wrong Password", "Invalid password");

  const accessToken = await signAccessToken(user.username);
  const refreshtoken = generateRefreshToken();

  const userWithToken = {
    id: user.id,
    name: user.name,
    email: user.email,
    username: user.username,
    accessToken: accessToken,
    refreshtoken: refreshtoken,
  };

  const refresTokenHash = hashToken(userWithToken.refreshtoken);
  const expiresAt = new Date(Date.now() + REFRESHTOKENLIFE * 1000);
  await createRefreshToken(userWithToken.id, refresTokenHash, expiresAt);

  return userWithToken;
};

export const logoutService = async(refreshToken : string)=>{
  const hashedToken = hashToken(refreshToken);
  await revokeRefreshTokenByHash(hashedToken);
}