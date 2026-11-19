import { z } from "zod";

export const localizedText = (max, messages) =>
  z.object({
    ar: z.string().trim().min(1, messages.required).max(max, messages.max),
    en: z.string().trim().min(1, messages.required).max(max, messages.max),
  });

/** Adds review requirements for multilingual edit fields through Zod. */
export function withLocalizedReview(schema, options) {
  const {
    fields,
    getInitialValues = () => ({}),
    getReviewed = () => ({}),
    message = "validation.translationReview",
  } = options;

  return schema.superRefine((values, context) => {
    const initialValues = getInitialValues();
    const reviewed = getReviewed();

    fields.forEach((definition) => {
      const { field, localizedKey } =
        typeof definition === "string" ? { field: definition } : definition;
      const fieldValues = Array.isArray(values[field])
        ? values[field]
        : [values[field]];
      const initialFieldValues = Array.isArray(initialValues[field])
        ? initialValues[field]
        : [initialValues[field]];

      fieldValues.forEach((item, index) => {
        const localizedValue = localizedKey ? item?.[localizedKey] : item;
        const initialLocalizedValue = localizedKey
          ? initialFieldValues[index]?.[localizedKey]
          : initialFieldValues[index];
        const reviewState = Array.isArray(values[field])
          ? reviewed[field]?.[index]
          : reviewed[field];
        const reviewValue = localizedKey
          ? reviewState?.[localizedKey]
          : reviewState;
        const pathPrefix = Array.isArray(values[field])
          ? [field, index]
          : [field];
        const localizedPath = localizedKey
          ? [...pathPrefix, localizedKey]
          : pathPrefix;

        ["ar", "en"].forEach((language) => {
          const otherLanguage = language === "ar" ? "en" : "ar";
          const changed =
            localizedValue?.[language] !== (initialLocalizedValue?.[language] ?? "");

          if (changed && !reviewValue?.[otherLanguage]) {
            context.addIssue({
              code: z.ZodIssueCode.custom,
              path: [...localizedPath, otherLanguage],
              message,
            });
          }
        });
      });
    });
  });
}
