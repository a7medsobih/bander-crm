import { Mail, Settings2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { SettingsField } from "../form/SettingsField";
import { SettingsSectionCard } from "../form/SettingsSectionCard";

export function AdminSettingsTab() {
  const { t } = useTranslation("settings");

  return (
    <SettingsSectionCard
      icon={Settings2}
      title={t("sections.admin.title")}
      description={t("sections.admin.description")}
    >
      <div className="max-w-xl">
        <SettingsField
          name="contactRecipientEmail"
          label={t("fields.contactRecipientEmail")}
          dir="ltr"
          type="email"
        />
      </div>
      <div className="mt-4 flex items-center gap-2 rounded-xl bg-muted/60 px-3 py-2.5 text-sm text-muted-foreground">
        <Mail size={16} className="shrink-0" />
        <span>{t("sections.admin.hint")}</span>
      </div>
    </SettingsSectionCard>
  );
}
