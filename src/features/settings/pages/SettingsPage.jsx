import { LoaderCircle, RefreshCcw } from "lucide-react";
import { useTranslation } from "react-i18next";

import { PageHeader } from "@/shared/components/layout/PageHeader";
import { Button } from "@/shared/components/ui/button";
import { SettingsForm } from "../components/SettingsForm";
import { useSettings, useUpdateSettings } from "../hooks/useSettings";

export default function SettingsPage() {
  const { t } = useTranslation("settings");
  const settings = useSettings();
  const update = useUpdateSettings();

  return (
    <section className="space-y-6">
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
      {settings.isLoading ? (
        <div className="flex h-64 items-center justify-center"><LoaderCircle className="animate-spin text-primary" size={36} /></div>
      ) : settings.isError ? (
        <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border bg-card p-6 text-center shadow-soft">
          <p className="text-muted-foreground">{t("states.error")}</p>
          <Button variant="outline" onClick={() => settings.refetch()}><RefreshCcw />{t("retry")}</Button>
        </div>
      ) : (
        <SettingsForm settings={settings.data} saving={update.isPending} onSave={update.mutateAsync} />
      )}
    </section>
  );
}
