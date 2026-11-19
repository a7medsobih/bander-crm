import { useTranslation } from "react-i18next";

const STATUS_CLASSES = {
  pending: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  reviewing: "bg-sky-500/10 text-sky-700 dark:text-sky-400",
  shortlisted: "bg-violet-500/10 text-violet-700 dark:text-violet-400",
  rejected: "bg-destructive/10 text-destructive",
  accepted: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
};

export function ApplicationStatus({ status }) {
  const { t } = useTranslation("applications");
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_CLASSES[status] || "bg-muted text-muted-foreground"}`}
    >
      {t(`status.${status}`, { defaultValue: status || "—" })}
    </span>
  );
}
