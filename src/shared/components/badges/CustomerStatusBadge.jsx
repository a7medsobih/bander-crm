import { useTranslation } from "react-i18next";

export function CustomerStatusBadge({ status }) {
  const { t } = useTranslation("customers");
  const colors = {
    lead: "bg-blue-500/10 text-blue-700 dark:text-blue-300",
    customer: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    inactive: "bg-muted text-muted-foreground",
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${colors[status] || colors.inactive}`}>{t(`status.${status}`, { defaultValue: t("status.unknown") })}</span>;
}
