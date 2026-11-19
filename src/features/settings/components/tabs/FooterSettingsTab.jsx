import { Building2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { LocalizedSettingsFields } from "../form/LocalizedSettingsFields";
import { SettingsSectionCard } from "../form/SettingsSectionCard";

export function FooterSettingsTab() {
  const { t } = useTranslation("settings");

  return (
    <SettingsSectionCard
      icon={Building2}
      title={t("sections.footer.title")}
      description={t("sections.footer.description")}
    >
      <LocalizedSettingsFields
        ariaLabel={t("sections.footer.title")}
        fields={[
          { name: "footer.copyright", label: t("fields.copyright"), max: 200 },
          {
            name: "footer.about",
            label: t("fields.about"),
            max: 2000,
            textarea: true,
          },
        ]}
      />
    </SettingsSectionCard>
  );
}
