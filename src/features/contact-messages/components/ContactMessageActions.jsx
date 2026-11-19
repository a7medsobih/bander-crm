import { Eye, LoaderCircle, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/shared/components/ui/button";

export function ContactMessageActions({ onOpen, onDelete, disabled = false, compact = true, showOpen = true }) {
  const { t } = useTranslation(["contactMessages", "common"]);
  if (!compact) return <div className="flex flex-wrap gap-2">{showOpen && <Button variant="outline" onClick={onOpen} disabled={disabled}><Eye />{t("contactMessages:actions.open")}</Button>}<Button variant="destructive" onClick={onDelete} disabled={disabled}>{disabled && <LoaderCircle className="animate-spin" />}<Trash2 />{t("common:delete")}</Button></div>;
  return <div className="flex items-center gap-1"><button type="button" onClick={onOpen} disabled={disabled} aria-label={t("contactMessages:actions.open")} className="inline-flex size-9 items-center justify-center rounded-lg border transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"><Eye size={17} /></button><button type="button" onClick={onDelete} disabled={disabled} aria-label={t("common:delete")} className="inline-flex size-9 items-center justify-center rounded-lg border text-destructive transition hover:bg-destructive/10 disabled:cursor-not-allowed disabled:opacity-50">{disabled ? <LoaderCircle className="animate-spin" size={17} /> : <Trash2 size={17} />}</button></div>;
}
