import { Globe2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { SettingsField } from "../form/SettingsField";
import { SettingsSectionCard } from "../form/SettingsSectionCard";

const socialFields = ["facebook", "linkedin", "instagram", "x", "youtube", "whatsapp"];

export function SocialSettingsTab() {
  const { t } = useTranslation("settings");

  return (
    <SettingsSectionCard
      icon={Globe2}
      title={t("sections.social.title")}
      description={t("sections.social.description")}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {socialFields.map((name) => (
          <SettingsField
            key={name}
            name={`social.${name}`}
            label={t(`fields.social.${name}`)}
            dir="ltr"
            inputMode={name === "whatsapp" ? "tel" : "url"}
            placeholder={name === "whatsapp" ? t("hints.whatsapp") : "https://"}
          />
        ))}
      </div>
    </SettingsSectionCard>
  );
}
