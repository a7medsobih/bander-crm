import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { LanguageTabs } from "@/shared/components/toolbar";
import { SettingsField } from "./SettingsField";

const languages = ["ar", "en"];

export function LocalizedSettingsFields({ fields, ariaLabel }) {
  const { t } = useTranslation("settings");
  const [language, setLanguage] = useState("ar");
  const {
    formState: { errors },
  } = useFormContext();
  const fieldError = (field, lang) =>
    field.name.split(".").reduce((current, key) => current?.[key], errors)?.[
      lang
    ];

  return (
    <div className="space-y-5">
      <LanguageTabs
        value={language}
        onChange={setLanguage}
        ariaLabel={ariaLabel}
        items={languages.map((lang) => ({
          id: lang,
          label: t(`languages.${lang}`),
          badge: fields.some((field) => fieldError(field, lang)) ? (
            <span
              className="size-2 rounded-full bg-destructive"
              aria-label={t("validation.error")}
            />
          ) : null,
        }))}
      />
      {fields.map((field) => (
        <div key={field.name}>
          {languages.map((lang) => (
            <div key={lang} hidden={language !== lang}>
              <SettingsField
                name={`${field.name}.${lang}`}
                label={`${field.label} — ${t(`languages.${lang}`)}`}
                textarea={field.textarea}
                max={field.max}
                dir={lang === "ar" ? "rtl" : "ltr"}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
