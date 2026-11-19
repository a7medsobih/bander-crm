import { ChevronLeft, Pencil } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
const label = (value, lang) => value?.[lang] || value?.ar || value?.en || "—";
const Badge = ({ ok, yes, no }) => (
  <span
    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${ok ? "bg-emerald-500/10 text-emerald-700" : "bg-muted text-muted-foreground"}`}
  >
    {ok ? yes : no}
  </span>
);
export function JobsTable({ jobs, onOpen }) {
  const { t, i18n } = useTranslation("jobs");
  const lang = i18n.resolvedLanguage?.startsWith("en") ? "en" : "ar";
  return (
    <Table className="min-w-[760px]">
      <TableHeader className="bg-muted">
        <TableRow>
          {[
            "title",
            "company",
            "type",
            "workplace",
            "open",
            "visible",
            "published",
          ].map((key) => (
            <TableHead
              key={key}
              className="px-4 py-4 text-start font-semibold text-muted-foreground"
            >
              {t(`table.${key}`)}
            </TableHead>
          ))}
          <TableHead />
        </TableRow>
      </TableHeader>
      <TableBody>
        {jobs.map((job) => (
          <TableRow
            key={job._id}
            role="button"
            tabIndex={0}
            onClick={() => onOpen(job)}
            onKeyDown={(e) => e.key === "Enter" && onOpen(job)}
            className="cursor-pointer hover:bg-primary/5"
          >
            <TableCell className="px-4 py-3 font-semibold">
              {label(job.title, lang)}
            </TableCell>
            <TableCell className="px-4 py-3 text-muted-foreground">
              {label(job.company?.title, lang)}
            </TableCell>
            <TableCell className="px-4 py-3">
              {t(`types.${job.type}`)}
            </TableCell>
            <TableCell className="px-4 py-3">
              {t(`workplaces.${job.workplace}`)}
            </TableCell>
            <TableCell className="px-4 py-3">
              <Badge ok={job.isOpen} yes={t("open")} no={t("closed")} />
            </TableCell>
            <TableCell className="px-4 py-3">
              <Badge ok={job.isVisible} yes={t("visible")} no={t("hidden")} />
            </TableCell>
            <TableCell className="px-4 py-3 text-muted-foreground">
              {job.publishedAt
                ? new Intl.DateTimeFormat(lang === "ar" ? "ar-EG" : "en-GB", {
                    dateStyle: "medium",
                  }).format(new Date(job.publishedAt))
                : "—"}
            </TableCell>
            <TableCell>
              <ChevronLeft
                className="text-muted-foreground rtl:rotate-180"
                size={18}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
