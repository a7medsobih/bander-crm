import { LabeledSelect } from "@/shared/components/ui/labeledSelect";
import { SelectItem } from "@/shared/components/ui/select";
import { Controller } from "react-hook-form";

import { JobSkills } from "./JobSkills";

const jobTypes = ["full-time", "part-time", "contract", "internship"];
const workplaces = ["onsite", "remote", "hybrid"];

export function JobDetails({ form, t }) {
  const { control, register, formState: { errors } } = form;

  return (
    <section className="space-y-5 rounded-2xl border bg-card p-6 shadow-soft">
      <h3 className="text-lg font-bold">{t("sections.details")}</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Controller
          control={control}
          name="type"
          render={({ field }) => (
            <LabeledSelect
              label={t("form.type")}
              value={field.value}
              onValueChange={field.onChange}
              onBlur={field.onBlur}
              triggerRef={field.ref}
              error={errors.type?.message ? t(errors.type.message) : null}
              required
            >
              {jobTypes.map((type) => (
                <SelectItem value={type} key={type}>{t(`types.${type}`)}</SelectItem>
              ))}
            </LabeledSelect>
          )}
        />
        <Controller
          control={control}
          name="workplace"
          render={({ field }) => (
            <LabeledSelect
              label={t("form.workplace")}
              value={field.value}
              onValueChange={field.onChange}
              onBlur={field.onBlur}
              triggerRef={field.ref}
              error={errors.workplace?.message ? t(errors.workplace.message) : null}
              required
            >
              {workplaces.map((workplace) => (
                <SelectItem value={workplace} key={workplace}>{t(`workplaces.${workplace}`)}</SelectItem>
              ))}
            </LabeledSelect>
          )}
        />
      </div>
      <JobSkills
        control={control}
        register={register}
        errors={errors}
        getErrorMessage={(error) =>
          error?.message ? t(error.message, { max: error.maximum ?? 100 }) : null
        }
        t={t}
      />
    </section>
  );
}
