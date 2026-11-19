import { MapPin, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";

import { LocalizedSettingsFields } from "../form/LocalizedSettingsFields";
import { SettingsField } from "../form/SettingsField";
import { SettingsSectionCard } from "../form/SettingsSectionCard";

export function ContactSettingsTab() {
  const { t } = useTranslation("settings");

  return (
    <div className="space-y-5">
      <SettingsSectionCard
        icon={Phone}
        title={t("sections.contact.detailsTitle")}
        description={t("sections.contact.description")}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <SettingsField
            name="phone"
            label={t("fields.phone")}
            dir="ltr"
            inputMode="tel"
            max={30}
          />
          <SettingsField
            name="email"
            label={t("fields.email")}
            dir="ltr"
            type="email"
          />
        </div>
      </SettingsSectionCard>
      <SettingsSectionCard
        icon={MapPin}
        title={t("fields.address")}
        description={t("sections.contact.addressDescription")}
      >
        <LocalizedSettingsFields
          ariaLabel={t("fields.address")}
          fields={[{ name: "address", label: t("fields.address"), max: 200 }]}
        />
      </SettingsSectionCard>
    </div>
  );
}
