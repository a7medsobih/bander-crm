import { LoaderCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

export function LoadingState() {
  const { t } = useTranslation("common");
  return (
    <div className="flex min-h-32 items-center justify-center gap-2 text-sm text-muted-foreground">
      <LoaderCircle className="animate-spin" size={18} />
      {t("loading")}
    </div>
  );
}
