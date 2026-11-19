import { z } from "zod";
export const loginSchema = z.object({ email: z.email("auth:validation.emailInvalid"), password: z.string().min(1, "auth:validation.passwordRequired").max(128, "auth:validation.passwordMax") });
