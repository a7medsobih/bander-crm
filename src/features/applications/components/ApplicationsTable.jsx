import { Eye } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/components/ui/table";
import { ApplicationStatus } from "./ApplicationStatus";

const display = (value) => value || "—";
const applicationId = (application) => application._id || application.id;
const localized = (value, language) => value?.[language] || value?.ar || value?.en || "—";
const formatDate = (value, language) => value ? new Intl.DateTimeFormat(language === "en" ? "en-GB" : "ar-EG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)) : "—";

export function ApplicationsTable({ applications, onOpen }) {
  const { t, i18n } = useTranslation(["applications", "common"]); const language = i18n.resolvedLanguage?.startsWith("en") ? "en" : "ar";
  return <div className="overflow-x-auto"><Table className="min-w-[1040px]"><TableHeader className="bg-muted"><TableRow>{["name", "email", "phone", "job", "submittedAt", "status"].map((column) => <TableHead key={column} className="px-4 py-4 text-start font-semibold text-muted-foreground">{t(`applications:table.${column}`)}</TableHead>)}<TableHead className="px-4 py-4 text-start font-semibold text-muted-foreground">{t("common:actions")}</TableHead></TableRow></TableHeader><TableBody>{applications.map((application) => <TableRow key={applicationId(application)} role="button" tabIndex={0} onClick={() => onOpen(application)} onKeyDown={(event) => { if (event.target !== event.currentTarget || !["Enter", " "].includes(event.key)) return; event.preventDefault(); onOpen(application); }} className="cursor-pointer hover:bg-primary/5"><TableCell className="px-4 py-3 font-semibold">{display(application.fullName)}</TableCell><TableCell className="px-4 py-3 text-muted-foreground">{display(application.email)}</TableCell><TableCell className="px-4 py-3 text-muted-foreground" dir="ltr">{display(application.phone)}</TableCell><TableCell className="px-4 py-3">{localized(application.job?.title, language)}</TableCell><TableCell className="whitespace-nowrap px-4 py-3 text-muted-foreground">{formatDate(application.createdAt, language)}</TableCell><TableCell className="px-4 py-3"><ApplicationStatus status={application.status} /></TableCell><TableCell className="px-4 py-3"><button type="button" onClick={(event) => { event.stopPropagation(); onOpen(application); }} onKeyDown={(event) => event.stopPropagation()} className="inline-flex size-9 items-center justify-center rounded-lg border transition hover:bg-muted" aria-label={t("applications:actions.open")}><Eye size={17} /></button></TableCell></TableRow>)}</TableBody></Table></div>;
}
