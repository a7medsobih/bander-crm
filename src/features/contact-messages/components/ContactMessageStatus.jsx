import { useTranslation } from "react-i18next";

export function ContactMessageStatus({ status }) {
  const { t } = useTranslation("contactMessages"); const isNew = status === "new";
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${isNew ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>{isNew && <span className="size-1.5 rounded-full bg-primary" />}{t(isNew ? "status.new" : "status.read")}</span>;
}
