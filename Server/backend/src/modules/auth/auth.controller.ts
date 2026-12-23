import { Request, Response, NextFunction } from "express";
import type { RegisterDataType } from "./auth.types.js";
import { registerService } from "./auth.service.js";
import { CreatedUserResult } from "./auth.types.js";

export const registerController = async(
    req: Request, 
    res: Response, 
    next: NextFunction
) => {
    try {
        const data = req.body as RegisterDataType;

        const user = await registerService(data);

        return res.status(201).json({
            success : true,
            data : user
        })
        
    } catch (error) {
     next(error);   
    }
};
