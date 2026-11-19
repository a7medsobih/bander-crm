import { Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PageHeader } from "@/shared/components/layout/PageHeader";

export function ContactMessagesHeader({ unreadCount, isLoading }) {
  const { t } = useTranslation("contactMessages");
  return <PageHeader eyebrow={t("eyebrow")} title={t("title")} description={t("description")} actions={<div className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3 shadow-sm"><Mail className="text-primary" size={20} /><div><p className="text-xs text-muted-foreground">{t("unread.label")}</p><p className="text-xl font-bold tabular-nums">{isLoading ? "—" : unreadCount}</p></div></div>} />;
}
