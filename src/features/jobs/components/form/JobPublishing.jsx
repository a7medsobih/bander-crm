import { useWatch } from "react-hook-form";

import { Switch } from "@/shared/components/ui/switch";

import { JobTextField } from "./JobTextField";

function JobToggle({ label, description, checked, state, onChange }) {
  return (
    <div className="flex items-center justify-between rounded-xl border p-4">
      <div>
        <p className="font-semibold">
          {label} <span className="text-primary">({state})</span>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

export function JobPublishing({ form, t }) {
  const { control, register, setValue } = form;
  const isOpen = useWatch({ control, name: "isOpen" });
  const isVisible = useWatch({ control, name: "isVisible" });

  return (
    <section className="space-y-4 rounded-2xl border bg-card p-6 shadow-soft">
      <h3 className="text-lg font-bold">{t("sections.publishing")}</h3>
      <JobTextField
        label={t("form.publishedAt")}
        type="datetime-local"
        {...register("publishedAt")}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <JobToggle
          label={t("form.isOpen")}
          description={t("form.isOpenHelp")}
          checked={isOpen}
          state={isOpen ? t("open") : t("closed")}
          onChange={(value) =>
            setValue("isOpen", value, { shouldDirty: true })
          }
        />
        <JobToggle
          label={t("form.isVisible")}
          description={t("form.isVisibleHelp")}
          checked={isVisible}
          state={isVisible ? t("visible") : t("hidden")}
          onChange={(value) =>
            setValue("isVisible", value, { shouldDirty: true })
          }
        />
      </div>
    </section>
  );
}
