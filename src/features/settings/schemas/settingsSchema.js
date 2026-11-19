import { z } from "zod";

const optionalEmail = z
  .string()
  .trim()
  .refine(
    (value) => !value || z.email().safeParse(value).success,
    "validation.email",
  );

const optionalUrl = z
  .string()
  .trim()
  .refine((value) => {
    if (!value) return true;
    try {
      const url = new URL(value);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  }, "validation.url");

const localizedText = (max) =>
  z.object({
    ar: z.string().trim().max(max, "validation.max"),
    en: z.string().trim().max(max, "validation.max"),
  });

const optionalWhatsapp = z
  .string()
  .trim()
  .refine(
    (value) =>
      !value ||
      /^\+?[1-9]\d{6,14}$/.test(value) ||
      /^https:\/\/wa\.me\/[1-9]\d{6,14}\/?$/.test(value),
    "validation.whatsapp",
  );

export const settingsSchema = z.object({
  phone: z
    .string()
    .trim()
    .max(30, "validation.phoneMax")
    .regex(/^[0-9\s\-()+]*$/, "validation.phone"),
  email: optionalEmail,
  address: localizedText(200),
  social: z.object({
    facebook: optionalUrl,
    linkedin: optionalUrl,
    instagram: optionalUrl,
    x: optionalUrl,
    youtube: optionalUrl,
    whatsapp: optionalWhatsapp,
  }),
  footer: z.object({
    copyright: localizedText(200),
    about: localizedText(2000),
  }),
  contactRecipientEmail: optionalEmail,
});

export const settingsDefaultValues = {
  phone: "",
  email: "",
  address: { ar: "", en: "" },
  social: {
    facebook: "",
    linkedin: "",
    instagram: "",
    x: "",
    youtube: "",
    whatsapp: "",
  },
  footer: {
    copyright: { ar: "", en: "" },
    about: { ar: "", en: "" },
  },
  contactRecipientEmail: "",
};
