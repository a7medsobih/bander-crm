import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

const errorAt = (errors, name) =>
  name.split(".").reduce((current, key) => current?.[key], errors);

export function SettingsField({
  name,
  label,
  textarea = false,
  max,
  className,
  ...inputProps
}) {
  const { t } = useTranslation("settings");
  const {
    register,
    formState: { errors },
  } = useFormContext();
  const error = errorAt(errors, name);
  const Input = textarea ? "textarea" : "input";

  return (
    <label className={`block space-y-1.5 text-start text-sm font-semibold ${className ?? ""}`}>
      <span>{label}</span>
      <Input
        {...register(name)}
        {...inputProps}
        className={`w-full rounded-xl border bg-background px-3 py-2.5 text-start text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10 ${
          textarea ? "min-h-28 resize-y" : "h-11"
        } ${error ? "border-destructive" : "border-border"}`}
      />
      {error && (
        <span className="block text-xs font-normal text-destructive">
          {t(error.message, { max: error.maximum ?? max ?? 200 })}
        </span>
      )}
    </label>
  );
}
