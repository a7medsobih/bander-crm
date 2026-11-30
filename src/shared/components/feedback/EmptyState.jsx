import { useTranslation } from "react-i18next";

export function EmptyState({ message }) {
  const { t } = useTranslation("common");
  return <div className="bander-card py-10 text-center text-sm text-muted-foreground">{message || t("noData")}</div>;
}
