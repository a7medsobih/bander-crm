import { JobRepeater } from "./JobRepeater";

export function JobSkills({ control, register, errors, getErrorMessage, t }) {
  return (
    <JobRepeater
      control={control}
      register={register}
      name="skills"
      label={t("form.skills")}
      addLabel={t("form.addItem")}
      errorAt={(index) => (index === undefined ? errors.skills : errors.skills?.[index])}
      getErrorMessage={getErrorMessage}
    />
  );
}
