import { useTranslation } from "react-i18next";

export function CustomerStatusBadge({ status }) {
  const { t } = useTranslation("customers");
  return <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">{t(`status.${status}`)}</span>;
}
