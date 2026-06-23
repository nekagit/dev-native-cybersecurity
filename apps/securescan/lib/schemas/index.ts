import { z } from "zod";

export const createProjectSchema = z.object({
  name: z.string().min(1).max(100),
  url: z.string().url().refine((u) => u.startsWith("http://") || u.startsWith("https://"), {
    message: "URL must be http or https",
  }),
});

export const createScanSchema = z.object({
  projectId: z.string().min(1),
  config: z.object({ depth: z.number().min(1).max(3) }).optional(),
});

export const createOrgSchema = z.object({
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .min(2)
    .max(50)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with hyphens"),
});

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(1).max(100),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type CreateScanInput = z.infer<typeof createScanSchema>;
export type CreateOrgInput = z.infer<typeof createOrgSchema>;
