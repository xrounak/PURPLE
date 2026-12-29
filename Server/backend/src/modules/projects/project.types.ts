import { z } from "zod";

export const createProjectSchema = z.object({
  title: z.string().trim().min(1).max(100).optional(),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
  fps: z.number().int().positive().optional(),
  durationMs: z.number().int().nonnegative().optional(),
  thumbnailUrl: z.string().url().optional(),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
