import { createUser } from "./auth.query.js";
import { RegisterDataType } from "./auth.types.js";
import { hashPassword } from "../../utils/hash.js";

export const registerService = async (data : RegisterDataType)=>{
    const hashedPassword =  await hashPassword(data.password);
    const user = await createUser({
        name : data.name,
        email : data.email,
        username : data.username,
        passwordHash : hashedPassword,
    });
    return user;
}