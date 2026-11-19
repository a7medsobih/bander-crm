import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Tooltip } from "radix-ui";
import { Eye, GripVertical, Pencil, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Switch } from "@/shared/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import { cn } from "@/shared/utils/cn";

const idOf = (company) => company._id || company.id;
const logoOf = (company) => company.logo || company.logoMedia?.url;
function IconAction({ label, onClick, destructive, children }) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        <button
          type="button"
          onClick={onClick}
          aria-label={label}
          className={cn(
            "inline-flex size-9 items-center justify-center rounded-lg border transition hover:bg-muted",
            destructive && "text-destructive hover:bg-destructive/10",
          )}
        >
          {children}
        </button>
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content
          side="top"
          sideOffset={6}
          className="z-50 rounded-md bg-foreground px-2 py-1 text-xs text-background shadow-lg"
        >
          {label}
          <Tooltip.Arrow className="fill-foreground" />
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
function SortableRow({
  company,
  language,
  onPreview,
  onEdit,
  onDelete,
  onToggle,
  togglingId,
}) {
  const id = idOf(company);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });
  const { t } = useTranslation(["companies", "common"]);
  const text = (field) =>
    company[field]?.[language] ||
    company[field]?.ar ||
    company[field]?.en ||
    t("table.notAvailable");
  return (
    <TableRow
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        isDragging && "relative z-10 bg-muted/50 opacity-70 shadow-lg",
      )}
    >
      <TableCell className="w-12 px-2 py-4 text-center">
        <button
          type="button"
          className="cursor-grab touch-none rounded p-1 text-muted-foreground hover:text-primary active:cursor-grabbing"
          aria-label={t("dragHandle")}
          {...attributes}
          {...listeners}
        >
          <GripVertical size={18} />
        </button>
      </TableCell>
      <TableCell className="px-4 py-4">
        <div className="flex min-w-48 items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted font-bold text-primary">
            {logoOf(company) ? (
              <img
                src={logoOf(company)}
                alt=""
                className="size-full object-contain"
              />
            ) : (
              text("title").slice(0, 1)
            )}
          </div>
          <span className="font-semibold">{text("title")}</span>
        </div>
      </TableCell>
      <TableCell className="px-4 py-4 text-muted-foreground">
        {text("subtitle")}
      </TableCell>
      <TableCell className="px-4 py-4">
        {company.services?.length || 0}
      </TableCell>
      <TableCell className="px-4 py-4">
        <div className="flex items-center gap-2">
          <Switch
            checked={company.isActive}
            disabled={togglingId === id}
            onCheckedChange={() => onToggle(id)}
            aria-label={
              company.isActive ? t("common:active") : t("common:inactive")
            }
          />
          <span
            className={
              company.isActive ? "text-primary" : "text-muted-foreground"
            }
          >
            {company.isActive ? t("common:active") : t("common:inactive")}
          </span>
        </div>
      </TableCell>
      <TableCell className="px-4 py-4 font-medium">{company.order}</TableCell>
      <TableCell className="px-4 py-4">
        <div className="flex items-center gap-2">
          <IconAction label={t("preview")} onClick={() => onPreview(company)}>
            <Eye size={16} />
          </IconAction>
          <IconAction label={t("common:edit")} onClick={() => onEdit(company)}>
            <Pencil size={16} />
          </IconAction>
          <IconAction
            label={t("common:delete")}
            onClick={() => onDelete(company)}
            destructive
          >
            <Trash2 size={16} />
          </IconAction>
        </div>
      </TableCell>
    </TableRow>
  );
}
export function CompaniesTable({
  companies,
  onPreview,
  onEdit,
  onDelete,
  onToggle,
  togglingId,
}) {
  const { i18n, t } = useTranslation("companies");
  const language = i18n.language.startsWith("en") ? "en" : "ar";
  return (
    <Tooltip.Provider delayDuration={250}>
      <Table className="min-w-[980px]">
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead
              className="w-12 px-2 py-4"
              aria-label={t("dragHandle")}
            />
            <TableHead className="px-4 py-4 text-start font-semibold text-muted-foreground">
              {t("table.company")}
            </TableHead>
            <TableHead className="px-4 py-4 text-start font-semibold text-muted-foreground">
              {t("table.subtitle")}
            </TableHead>
            <TableHead className="px-4 py-4 text-start font-semibold text-muted-foreground">
              {t("table.services")}
            </TableHead>
            <TableHead className="px-4 py-4 text-start font-semibold text-muted-foreground">
              {t("table.status")}
            </TableHead>
            <TableHead className="px-4 py-4 text-start font-semibold text-muted-foreground">
              {t("table.order")}
            </TableHead>
            <TableHead className="px-4 py-4 text-start font-semibold text-muted-foreground">
              {t("common:actions")}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {companies.map((company) => (
            <SortableRow
              key={idOf(company)}
              company={company}
              language={language}
              onPreview={onPreview}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggle={onToggle}
              togglingId={togglingId}
            />
          ))}
        </TableBody>
      </Table>
    </Tooltip.Provider>
  );
}
