import { useTranslation } from "react-i18next";
import { Button } from "@/shared/components/ui/button";

export function ErrorState({ onRetry }) {
  const { t } = useTranslation("common");
  return <div className="bander-card space-y-3 py-10 text-center text-sm text-destructive"><p>{t("errors.unknown")}</p>{onRetry && <Button variant="outline" onClick={onRetry}>{t("retry")}</Button>}</div>;
}
