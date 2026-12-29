import { db } from "../../db/index.js";
import { projectTable } from "../../db/schema.js";
import { eq , and} from "drizzle-orm";
import type { DbExecutor } from "../auth/auth.query.js";
import { CreateProjectInput } from "./project.types.js";

export const createProject = async(
    data:CreateProjectInput,
    userId:number,
    executor:DbExecutor=db,
)=>{
    const [newProject] = await executor
    .insert(projectTable)
    .values({userId,...data})
    .returning();

    return newProject;
}

export const getProjectById = async (
  id: string,
  userId: number,
  executor: DbExecutor = db
) => {
  const [project] = await executor
    .select()
    .from(projectTable)
    .where(and(eq(projectTable.id, id), eq(projectTable.userId, userId)))
    .limit(1);

  return project ?? null;
};

export const  getProjectsByUserId =async(userId:number,executor:DbExecutor=db)=>{
    const projects = await executor.select().from(projectTable).where(eq(projectTable.userId,userId)).limit(18);
    return projects;
}