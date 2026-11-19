import { JOB_LANGUAGES, JOB_LOCALIZED_FIELDS } from "../../constants/jobForm";
import { LanguageTabs } from "@/shared/components/toolbar";
import { JobRepeater } from "./JobRepeater";
import { JobTextField } from "./JobTextField";

export function JobLocalizedFields({
  activeLanguage,
  onLanguageChange,
  control,
  register,
  errors,
  registerLocalizedField,
  getErrorMessage,
  t,
}) {
  return (
    <>
      <LanguageTabs
        value={activeLanguage}
        onChange={onLanguageChange}
        ariaLabel={t("languages.ar")}
        items={JOB_LANGUAGES.map((language) => ({
          id: language,
          label: t(`languages.${language}`),
          badge: (
            Object.values(errors).some((error) => error?.[language]) && (
              <span className="size-2 rounded-full bg-destructive" aria-label={t("validation.required")} />
            )
          ),
        }))}
      />
      {JOB_LANGUAGES.map((language) => (
        <div
          key={language}
          hidden={activeLanguage !== language}
          className="space-y-4"
        >
          {JOB_LOCALIZED_FIELDS.map(({ name, textarea }) => (
            <JobTextField
              key={name}
              label={t(`form.${name}`)}
              textarea={textarea}
              required
              error={getErrorMessage(errors[name]?.[language])}
              {...registerLocalizedField(name, language)}
            />
          ))}
          <JobRepeater
            control={control}
            register={register}
            name={`responsibilities.${language}`}
            label={t("form.responsibilities")}
            addLabel={t("form.addItem")}
            minItems={1}
            required
            errorAt={(index) =>
              index === undefined
                ? errors.responsibilities?.[language]
                : errors.responsibilities?.[language]?.[index]
            }
            getErrorMessage={getErrorMessage}
          />
          <JobRepeater
            control={control}
            register={register}
            name={`requirements.${language}`}
            label={t("form.requirements")}
            addLabel={t("form.addItem")}
            minItems={1}
            required
            errorAt={(index) =>
              index === undefined
                ? errors.requirements?.[language]
                : errors.requirements?.[language]?.[index]
            }
            getErrorMessage={getErrorMessage}
          />
        </div>
      ))}
    </>
  );
}
