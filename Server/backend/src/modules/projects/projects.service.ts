import { createProject,getProjectById,getProjectsByUserId } from "./project.query.js";
import type { CreateProjectInput } from "./project.types.js";

export const createProjectService = async(data:CreateProjectInput,userId:number)=>{
    return await createProject(data,userId);
}

export const getProjectByIdService = async(id:string,userId:number)=>{
    return await getProjectById(id,userId);
}

export const getProjectsByUserIdService = async(userId:number)=>{
    return await getProjectsByUserId(userId);
}