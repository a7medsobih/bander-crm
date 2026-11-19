import { z } from "zod";
import { localizedText, withLocalizedReview } from "@/shared/validation/localizedReview";

const messages = { required: "companies:validation.required", max: "companies:validation.max" };
const localized = (max) => localizedText(max, messages);

const baseCompanySchema = z.object({
  title: localized(200),
  subtitle: localized(200),
  description: localized(5000),
  services: z.array(z.object({ title: localized(200) })).max(100, "companies:validation.servicesMax"),
  contact: z.string().trim().url("companies:validation.contact"),
  order: z.coerce.number().int().min(1, "companies:validation.order").max(500, "companies:validation.order"),
  isActive: z.boolean(),
});

export const createCompanySchema = (reviewOptions) =>
  withLocalizedReview(baseCompanySchema, {
    fields: ["title", "subtitle", "description", { field: "services", localizedKey: "title" }],
    message: "companies:validation.translationReview",
    ...reviewOptions,
  });

export const companyDefaultValues = {
  title: { ar: "", en: "" }, subtitle: { ar: "", en: "" }, description: { ar: "", en: "" },
  services: [], contact: "", order: 1, isActive: true,
};
