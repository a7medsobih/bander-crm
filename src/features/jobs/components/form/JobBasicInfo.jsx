import { LabeledSelect } from "@/shared/components/ui/labeledSelect";
import { SelectItem } from "@/shared/components/ui/select";
import { Controller } from "react-hook-form";

import { JobLocalizedFields } from "./JobLocalizedFields";

export function JobBasicInfo({
  companies,
  form,
  activeLanguage,
  onLanguageChange,
  registerLocalizedField,
  getErrorMessage,
  t,
}) {
  const {
    control,
    register,
    formState: { errors },
  } = form;

  return (
    <section className="space-y-5 rounded-2xl border bg-card p-6 shadow-soft">
      <h3 className="text-lg font-bold">{t("sections.basic")}</h3>
      <div>
        <Controller
          control={control}
          name="company"
          render={({ field }) => (
            <LabeledSelect
              className="w-full sm:w-72"
              label={t("form.company")}
              placeholder={t("form.company")}
              value={field.value}
              onValueChange={field.onChange}
              onBlur={field.onBlur}
              triggerRef={field.ref}
              error={getErrorMessage(errors.company)}
              required
            >
              {companies.map((company) => {
                const id = company._id || company.id;
                return (
                  <SelectItem key={id} value={id}>
                    {company.title?.ar || company.title?.en}
                  </SelectItem>
                );
              })}
            </LabeledSelect>
          )}
        />
      </div>
      <JobLocalizedFields
        activeLanguage={activeLanguage}
        onLanguageChange={onLanguageChange}
        control={control}
        register={register}
        errors={errors}
        registerLocalizedField={registerLocalizedField}
        getErrorMessage={getErrorMessage}
        t={t}
      />
    </section>
  );
}
