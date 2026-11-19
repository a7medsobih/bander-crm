import { ChevronLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";

const localized = (value, language) =>
  value?.[language] || value?.ar || value?.en || "—";
const imageUrl = (item) => item?.coverImage || item?.coverMedia?.url || "";
const formatDate = (value, language) =>
  value
    ? new Intl.DateTimeFormat(language === "ar" ? "ar-EG" : "en-GB", {
        dateStyle: "medium",
      }).format(new Date(value))
    : "—";

export function NewsTable({ items, onOpen }) {
  const { t, i18n } = useTranslation("news");
  const language = i18n.resolvedLanguage?.startsWith("en") ? "en" : "ar";
  return (
    <Table className="min-w-[760px]">
      <TableHeader className="bg-muted">
        <TableRow>
          <TableHead className="px-4 py-4 text-start font-semibold text-muted-foreground">
            {t("table.title")}
          </TableHead>
          <TableHead className="px-4 py-4 text-start font-semibold text-muted-foreground">
            {t("table.category")}
          </TableHead>
          <TableHead className="px-4 py-4 text-start font-semibold text-muted-foreground">
            {t("table.published")}
          </TableHead>
          <TableHead className="px-4 py-4 text-start font-semibold text-muted-foreground">
            {t("table.status")}
          </TableHead>
          <TableHead className="w-10" />
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((item) => (
          <TableRow
            key={item._id || item.id}
            tabIndex={0}
            role="button"
            onClick={() => onOpen(item)}
            onKeyDown={(event) => event.key === "Enter" && onOpen(item)}
            className="cursor-pointer hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <TableCell className="px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="size-12 overflow-hidden rounded-lg bg-muted">
                  {imageUrl(item) && (
                    <img
                      src={imageUrl(item)}
                      alt=""
                      className="size-full object-cover"
                    />
                  )}
                </div>
                <span className="max-w-72 truncate font-semibold">
                  {localized(item.title, language)}
                </span>
              </div>
            </TableCell>
            <TableCell className="px-4 py-3 text-muted-foreground">
              {localized(item.category, language)}
            </TableCell>
            <TableCell className="px-4 py-3 text-muted-foreground">
              {formatDate(item.publishedAt, language)}
            </TableCell>
            <TableCell className="px-4 py-3">
              <span
                className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${item.status === "published" ? "bg-emerald-500/10 text-emerald-700" : "bg-amber-500/10 text-amber-700"}`}
              >
                {t(item.status === "published" ? "published" : "draft")}
              </span>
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
