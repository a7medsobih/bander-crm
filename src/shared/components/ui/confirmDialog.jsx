import { AlertTriangle, LoaderCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "./button";
import { Modal } from "./dialog";

/** A small reusable confirmation dialog for destructive or irreversible actions. */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  onConfirm,
  loading = false,
  variant = "destructive",
}) {
  const { t } = useTranslation("common");

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      size="sm"
      footer={
        <>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
            {t("cancel")}
          </Button>
          <Button variant={variant} onClick={onConfirm} disabled={loading}>
            {loading && <LoaderCircle className="animate-spin" />}
            {confirmLabel ?? t("confirm")}
          </Button>
        </>
      }
    >
      <div className="flex gap-3 rounded-xl bg-destructive/10 p-4 text-sm text-bander-text-secondary">
        <AlertTriangle className="shrink-0 text-destructive" size={20} />
        <p>{description}</p>
      </div>
    </Modal>
  );
}
