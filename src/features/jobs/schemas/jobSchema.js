import { z } from "zod";
import { localizedText, withLocalizedReview } from "@/shared/validation/localizedReview";
const m = { required: "jobs:validation.required", max: "jobs:validation.max" };
const localized = (max) => localizedText(max, m);
const list = z.object({ ar: z.array(z.string().trim().min(1, m.required).max(1000, m.max)).min(1, m.required).max(100, m.max), en: z.array(z.string().trim().min(1, m.required).max(1000, m.max)).min(1, m.required).max(100, m.max) });
const base = z.object({ company: z.string().min(1, m.required), title: localized(200), summary: localized(1000), description: localized(10000), location: localized(200), responsibilities: list, requirements: list, skills: z.array(z.string().trim().min(1, m.required).max(100, m.max)).max(100, m.max), type: z.enum(["full-time", "part-time", "contract", "internship"]), workplace: z.enum(["onsite", "remote", "hybrid"]), isOpen: z.boolean(), isVisible: z.boolean(), publishedAt: z.string().optional() });
export const createJobSchema = (options) => withLocalizedReview(base, { fields: ["title", "summary", "description", "location"], message: "jobs:validation.translationReview", ...options });
export const jobDefaults = { company: "", title: { ar: "", en: "" }, summary: { ar: "", en: "" }, description: { ar: "", en: "" }, location: { ar: "", en: "" }, responsibilities: { ar: [""], en: [""] }, requirements: { ar: [""], en: [""] }, skills: [], type: "full-time", workplace: "onsite", isOpen: true, isVisible: true, publishedAt: new Date().toISOString().slice(0, 16) };
