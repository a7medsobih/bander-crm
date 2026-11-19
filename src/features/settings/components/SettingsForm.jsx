import { zodResolver } from "@hookform/resolvers/zod";
import {
  Building2,
  Globe2,
  LoaderCircle,
  Phone,
  Save,
  Settings2,
} from "lucide-react";
import { createElement, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { useUnsavedChangesGuard } from "@/shared/hooks/useUnsavedChangesGuard";
import { Button } from "@/shared/components/ui/button";
import { ConfirmDialog } from "@/shared/components/ui/confirmDialog";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared/components/ui/tabs";
import { appToast } from "@/shared/lib/toast";
import { settingsSchema } from "../schemas/settingsSchema";
import {
  getChangedSettings,
  getSettingsFormValues,
} from "../utils/settingsForm";
import { AdminSettingsTab } from "./tabs/AdminSettingsTab";
import { ContactSettingsTab } from "./tabs/ContactSettingsTab";
import { FooterSettingsTab } from "./tabs/FooterSettingsTab";
import { SocialSettingsTab } from "./tabs/SocialSettingsTab";

const tabs = [
  { id: "contact", icon: Phone },
  { id: "social", icon: Globe2 },
  { id: "footer", icon: Building2 },
  { id: "admin", icon: Settings2 },
];

function tabForErrors(errors) {
  if (errors.phone || errors.email || errors.address) return "contact";
  if (errors.social) return "social";
  if (errors.footer) return "footer";
  if (errors.contactRecipientEmail) return "admin";
  return "contact";
}

export function SettingsForm({ settings, saving, onSave }) {
  const { t, i18n } = useTranslation("settings");
  const direction = i18n.dir(i18n.resolvedLanguage || i18n.language);
  const [activeTab, setActiveTab] = useState("contact");
  const form = useForm({
    resolver: zodResolver(settingsSchema),
    defaultValues: getSettingsFormValues(settings),
  });
  const {
    handleSubmit,
    reset,
    formState: { dirtyFields, isDirty },
  } = form;
  const navigation = useUnsavedChangesGuard(isDirty);

  const submit = async (values) => {
    const payload = getChangedSettings(values, dirtyFields);
    if (!Object.keys(payload).length) {
      appToast.error(t("messages.noChanges"));
      return;
    }

    try {
      const saved = await onSave(payload);
      reset(getSettingsFormValues(saved));
    } catch {
      // The React Query mutation reports the API error with the shared toast helper.
    }
  };

  return (
    <FormProvider {...form}>
      <form
        dir={direction}
        noValidate
        onSubmit={handleSubmit(submit, (errors) =>
          setActiveTab(tabForErrors(errors)),
        )}
        className="space-y-6"
      >
        <Tabs
          key={direction}
          dir={direction}
          value={activeTab}
          onValueChange={setActiveTab}
          className="gap-6"
        >
          <div dir={direction} className="overflow-x-auto">
            <TabsList
              dir={direction}
              variant="line"
              aria-label={t("tabs.ariaLabel")}
              className="min-w-max justify-start"
            >
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  dir={direction}
                  className="px-4 py-2.5  cursor-pointer"
                >
                  {createElement(tab.icon, { size: 17 })}
                  {t(`tabs.${tab.id}`)}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <TabsContent
            value="contact"
            forceMount
            className="data-[state=inactive]:hidden"
          >
            <ContactSettingsTab />
          </TabsContent>
          <TabsContent
            value="social"
            forceMount
            className="data-[state=inactive]:hidden"
          >
            <SocialSettingsTab />
          </TabsContent>
          <TabsContent
            value="footer"
            forceMount
            className="data-[state=inactive]:hidden"
          >
            <FooterSettingsTab />
          </TabsContent>
          <TabsContent
            value="admin"
            forceMount
            className="data-[state=inactive]:hidden"
          >
            <AdminSettingsTab />
          </TabsContent>
        </Tabs>

        <div className="sticky bottom-4 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card/95 p-4 shadow-soft backdrop-blur">
          <p
            className={`text-sm font-medium ${isDirty ? "text-amber-600 dark:text-amber-400" : "text-muted-foreground"}`}
          >
            {isDirty ? t("messages.unsaved") : t("messages.saved")}
          </p>
          <Button type="submit" disabled={!isDirty || saving}>
            {saving ? <LoaderCircle className="animate-spin" /> : <Save />}
            {t("save")}
          </Button>
        </div>
        <ConfirmDialog
          open={navigation.blocker.state === "blocked"}
          onOpenChange={(open) => !open && navigation.blocker.reset?.()}
          title={t("leave.title")}
          description={t("leave.description")}
          confirmLabel={t("leave.confirm")}
          onConfirm={() => navigation.blocker.proceed?.()}
          variant="default"
        />
      </form>
    </FormProvider>
  );
}
