import { createUser,findUserByEmail,findUserByUsername } from "./auth.query.js";
import { RegisterDataType } from "./auth.types.js";
import { hashPassword } from "../../utils/hash.js";
import { AppError } from "../../utils/appError.js";


export const registerService = async (data : RegisterDataType):Promise<Object | string>=>{

    const existingUser = await findUserByEmail(data.email);
    if(existingUser)throw AppError.conflict("Email already registred");

    const existingUser2 = await findUserByUsername(data.username);
    if(existingUser2)throw AppError.conflict("Username taken");



    const hashedPassword =  await hashPassword(data.password);
    const user = await createUser({
        name : data.name,
        email : data.email,
        username : data.username,
        passwordHash : hashedPassword,
    });
    return user;
}