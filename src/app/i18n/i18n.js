import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpApi from "i18next-http-backend";
import { initReactI18next } from "react-i18next";

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .use(HttpApi)
  .init({
    fallbackLng: "ar",
    supportedLngs: ["ar", "en"],
    ns: [
      "common",
      "nav",
      "auth",
      "companies",
      "users",
      "customers",
      "opportunities",
      "activities",
    ],
    defaultNS: "common",
    detection: {
      order: ["localStorage", "cookie", "htmlTag"],
      caches: ["localStorage", "cookie"],
    },

    backend: {
      loadPath: "/locales/{{lng}}/{{ns}}.json",
    },
    interpolation: {
      escapeValue: false,
    },
  });

function syncDocumentLanguage(language) {
  const supportedLanguage = language?.startsWith("en") ? "en" : "ar";
  document.documentElement.lang = supportedLanguage;
  document.documentElement.dir = supportedLanguage === "ar" ? "rtl" : "ltr";
}

syncDocumentLanguage(i18n.resolvedLanguage || i18n.language);
i18n.on("languageChanged", syncDocumentLanguage);

export default i18n;
