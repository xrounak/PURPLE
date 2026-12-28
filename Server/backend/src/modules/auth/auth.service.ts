import {
  createUser,
  findUserByEmail,
  findUserByUsername,
  findUserForAuth,
  createRefreshToken,
  revokeRefreshTokenByHash,
  findRefreshTokenByHash,
  findUserById,
  revokeAllTokenOfUser,
} from "./auth.query.js";
import { RegisterDataType } from "./auth.types.js";
import { hashPassword, verifyPassword, hashToken } from "../../utils/hash.js";
import { AppError } from "../../utils/appError.js";
import { CreatedUserResult, UserDataWithTokens } from "./auth.types.js";
import { signAccessToken, generateRefreshToken } from "../../utils/jwt.js";
import { REFRESHTOKENLIFE } from "../../const/index.js";
import { db } from "../../db/index.js";

// register user service ---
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
    created.refreshToken = refreshToken;
    return created;
  });

  return user;
};

//login service ------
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
  const refreshToken = generateRefreshToken();

  const userWithToken = {
    id: user.id,
    name: user.name,
    email: user.email,
    username: user.username,
    accessToken: accessToken,
    refreshToken: refreshToken,
  };

  const refresTokenHash = hashToken(userWithToken.refreshToken);
  const expiresAt = new Date(Date.now() + REFRESHTOKENLIFE * 1000);
  await createRefreshToken(userWithToken.id, refresTokenHash, expiresAt);

  return userWithToken;
};

//logout service -----
export const logoutService = async (refreshToken: string) => {
  const hashedToken = hashToken(refreshToken);
  await revokeRefreshTokenByHash(hashedToken);
};

// get access token with refresh token and rotate refresh token-----
export const refreshService = async (
  token: string,
): Promise<UserDataWithTokens> => {
  if (!token) throw AppError.unauthorized("Refresh token is missing");
  
  console.log("x")
  const hash = hashToken(token);

  const storedToken = await findRefreshTokenByHash(hash);

  if (!storedToken) {
    throw AppError.forbidden("Invalid token");
  }

  if (storedToken.revoked) {
    await revokeAllTokenOfUser(storedToken.userId);
    throw AppError.forbidden("Token reuse detected");
  }
  if(storedToken.expiresAt < new Date()){
    await revokeAllTokenOfUser(storedToken.userId);
    throw AppError.forbidden("Token expired");
  }

  const user:UserDataWithTokens = await findUserById(storedToken.userId);

  if (!user) throw AppError.unauthorized("user not found");

  const newAccessToken = await signAccessToken(user.username);
  const newRefreshToken = generateRefreshToken();
  const newRefreshTokenhash = hashToken(newRefreshToken);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

   await db.transaction(async (tx)=>{
    await revokeRefreshTokenByHash(hash,tx);
    // console.log("old one revoked")
    await createRefreshToken(user.id,newRefreshTokenhash,expiresAt,tx);
    // console.log("new one genrated");

    user.accessToken = newAccessToken;
    user.refreshToken = newRefreshToken;

  })

  return user;

};
