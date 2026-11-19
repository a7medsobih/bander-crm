import { z } from "zod";
import {
  localizedText,
  withLocalizedReview,
} from "@/shared/validation/localizedReview";

const messages = {
  required: "news:validation.required",
  max: "news:validation.max",
};
const localized = (max) => localizedText(max, messages);
const baseNewsSchema = z.object({
  title: localized(200),
  subtitle: localized(200),
  content: localized(10000),
  category: localized(200),
  seo: z.object({
    metaTitle: z.object({
      ar: z.string().trim().max(200, messages.max),
      en: z.string().trim().max(200, messages.max),
    }),
    metaDescription: z.object({
      ar: z.string().trim().max(5000, messages.max),
      en: z.string().trim().max(5000, messages.max),
    }),
  }),
  publishedAt: z.string().trim(),
  status: z.enum(["draft", "published"]),
});
export const createNewsSchema = (reviewOptions) =>
  withLocalizedReview(baseNewsSchema, {
    fields: ["title", "subtitle", "content", "category"],
    message: "news:validation.translationReview",
    ...reviewOptions,
  });
export const newsDefaultValues = {
  title: { ar: "", en: "" },
  subtitle: { ar: "", en: "" },
  content: { ar: "", en: "" },
  category: { ar: "", en: "" },
  seo: { metaTitle: { ar: "", en: "" }, metaDescription: { ar: "", en: "" } },
  publishedAt: new Date().toISOString().slice(0, 16),
  status: "draft",
};
