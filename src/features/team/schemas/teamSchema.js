import { z } from "zod";
import { localizedText, withLocalizedReview } from "@/shared/validation/localizedReview";

const messages = {
  required: "team:validation.required",
  max: "team:validation.max",
};

const baseTeamSchema = z.object({
  name: localizedText(200, messages),
  jobTitle: localizedText(200, messages),
  company: localizedText(200, messages),
  bio: localizedText(5000, messages),
  order: z.coerce
    .number()
    .int()
    .min(1, "team:validation.order")
    .max(500, "team:validation.order"),
  isActive: z.boolean(),
});

const localizedFields = ["name", "jobTitle", "company", "bio"];

export const createTeamSchema = (reviewOptions) =>
  withLocalizedReview(baseTeamSchema, {
    fields: localizedFields,
    message: "team:validation.translationReview",
    ...reviewOptions,
  });

export const teamSchema = createTeamSchema();

export const teamDefaultValues = {
  name: { ar: "", en: "" },
  jobTitle: { ar: "", en: "" },
  company: { ar: "", en: "" },
  bio: { ar: "", en: "" },
  order: 1,
  isActive: true,
};
