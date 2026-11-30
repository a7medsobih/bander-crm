import { z } from "zod";

export const companySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "validation.nameMin")
    .max(120, "validation.nameMax"),
  code: z.string().trim().min(2, "validation.codeMin").max(24, "validation.codeMax").regex(/^[a-zA-Z0-9_-]+$/, "validation.codeFormat"),
  description: z
    .string()
    .trim()
    .max(1000, "validation.descriptionMax")
    .optional()
    .or(z.literal("")),
});
