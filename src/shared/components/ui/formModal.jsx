import { LoaderCircle, X } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";

const sizeClasses = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-[calc(100vw-2rem)]",
};

/**
 * Modal shell for create / update forms. The page owns the form (React Hook
 * Form + Zod) and passes it as children. Wire submit via `formId` or `onSubmit`.
 */
export function FormModal({
  open,
  isOpen,
  onOpenChange,
  onClose,
  title,
  description,
  size = "xl",
  children,
  onSubmit,
  onCancel,
  submitLabel,
  cancelLabel,
  loading = false,
  loadingLabel,
  submitIcon,
  formId,
}) {
  const { t } = useTranslation("common");

  const resolvedOpen = open ?? isOpen ?? false;

  const handleOpenChange = (nextOpen) => {
    onOpenChange?.(nextOpen);
    if (!nextOpen) {
      onClose?.();
    }
  };

  const handleClose = () => {
    handleOpenChange(false);
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
      return;
    }
    handleClose();
  };

  const resolvedSubmitLabel = submitLabel ?? t("save");
  const resolvedCancelLabel = cancelLabel ?? t("cancel");
  const resolvedLoadingLabel = loadingLabel ?? t("modal.saving");

  return (
    <Dialog open={resolvedOpen} onOpenChange={handleOpenChange}>
      <DialogContent className={sizeClasses[size] ?? sizeClasses.md}>
        <DialogHeader>
          <div className="min-w-0 space-y-1">
            <DialogTitle className="text-lg font-bold">{title}</DialogTitle>
            {description && (
              <DialogDescription className="text-sm text-muted-foreground">
                {description}
              </DialogDescription>
            )}
          </div>
          <DialogClose
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border bg-muted text-muted-foreground transition hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            aria-label={t("close")}
          >
            <X size={18} />
          </DialogClose>
        </DialogHeader>
        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
          {children}
        </div>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            disabled={loading}
          >
            {resolvedCancelLabel}
          </Button>
          <Button
            type={formId ? "submit" : "button"}
            form={formId}
            onClick={formId ? undefined : onSubmit}
            disabled={loading}
          >
            {loading ? (
              <>
                <LoaderCircle className="animate-spin" size={16} />
                {resolvedLoadingLabel}
              </>
            ) : (
              <>
                {submitIcon}
                {resolvedSubmitLabel}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
