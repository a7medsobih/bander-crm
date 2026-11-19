import { useTranslation } from "react-i18next";
import { ConfirmDialog } from "@/shared/components/ui/confirmDialog";

export function DeleteContactMessageDialog({
  message,
  onClose,
  onConfirm,
  loading,
}) {
  const { t } = useTranslation("contactMessages");
  return (
    <ConfirmDialog
      open={Boolean(message)}
      onOpenChange={(open) => !open && onClose()}
      title={t("delete.title")}
      description={t("delete.description", { name: message?.fullName || "" })}
      confirmLabel={t("delete.confirm")}
      onConfirm={onConfirm}
      loading={loading}
    />
  );
}
