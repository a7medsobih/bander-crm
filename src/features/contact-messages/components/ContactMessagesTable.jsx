import { useTranslation } from "react-i18next";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/components/ui/table";
import { ContactMessageActions } from "./ContactMessageActions";
import { ContactMessageStatus } from "./ContactMessageStatus";

const messageId = (message) => message._id || message.id;
const display = (value) => value || "—";
const formatDate = (value, language) => value ? new Intl.DateTimeFormat(language?.startsWith("en") ? "en-GB" : "ar-EG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)) : "—";
export function ContactMessagesTable({ messages, onOpen, onDelete, pendingId }) {
  const { t, i18n } = useTranslation(["contactMessages", "common"]);
  return <div className="overflow-x-auto"><Table className="min-w-[960px]"><TableHeader className="bg-muted"><TableRow>{["name", "email", "company", "subject", "sentAt", "status"].map((column) => <TableHead key={column} className="px-4 py-4 text-start font-semibold text-muted-foreground">{t(`contactMessages:table.${column}`)}</TableHead>)}<TableHead className="px-4 py-4 text-start font-semibold text-muted-foreground">{t("common:actions")}</TableHead></TableRow></TableHeader><TableBody>{messages.map((message) => { const id = messageId(message); const pending = pendingId === id; return <TableRow key={id} className={message.status === "new" ? "bg-primary/[0.03]" : undefined}><TableCell className="px-4 py-3 font-semibold">{display(message.fullName)}</TableCell><TableCell className="px-4 py-3 text-muted-foreground">{display(message.email)}</TableCell><TableCell className="px-4 py-3 text-muted-foreground">{display(message.companyName)}</TableCell><TableCell className="max-w-56 truncate px-4 py-3">{display(message.subject)}</TableCell><TableCell className="whitespace-nowrap px-4 py-3 text-muted-foreground">{formatDate(message.createdAt, i18n.resolvedLanguage)}</TableCell><TableCell className="px-4 py-3"><ContactMessageStatus status={message.status} /></TableCell><TableCell className="px-4 py-3"><ContactMessageActions onOpen={() => onOpen(message)} onDelete={() => onDelete(message)} disabled={pending} /></TableCell></TableRow>; })}</TableBody></Table></div>;
}
