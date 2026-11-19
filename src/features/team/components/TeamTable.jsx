// src/features/team/components/TeamTable.jsx
import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";
import { Tooltip } from "radix-ui";
import { GripVertical, Pencil, Trash2 } from "lucide-react";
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

const getId = (member) => member._id || member.id;
const getImage = (member) =>
  member.image || member.imageMedia?.url || member.media?.url;

function IconAction({ label, onClick, children, destructive = false }) {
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
  member,
  onEdit,
  onDelete,
  onToggle,
  language,
  togglingId,
}) {
  const id = getId(member);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });
  const { t } = useTranslation(["team", "common"]);
  const text = (field) =>
    member[field]?.[language] ||
    member[field]?.ar ||
    member[field]?.en ||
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
          <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-sm font-bold text-primary">
            {getImage(member) ? (
              <img
                src={getImage(member)}
                alt=""
                className="size-full object-cover"
              />
            ) : (
              text("name").slice(0, 1)
            )}
          </div>
          <span className="font-semibold">{text("name")}</span>
        </div>
      </TableCell>
      <TableCell className="px-4 py-4 text-muted-foreground">
        {text("jobTitle")}
      </TableCell>
      <TableCell className="px-4 py-4 text-muted-foreground">
        {text("company")}
      </TableCell>
      <TableCell className="px-4 py-4">
        <div className="flex items-center gap-2">
          <Switch
            checked={member.isActive}
            disabled={togglingId === id}
            onCheckedChange={() => onToggle(id)}
            aria-label={
              member.isActive ? t("common:active") : t("common:inactive")
            }
          />
          <span
            className={
              member.isActive ? "text-primary" : "text-muted-foreground"
            }
          >
            {member.isActive ? t("common:active") : t("common:inactive")}
          </span>
        </div>
      </TableCell>
      <TableCell className="px-4 py-4 font-medium">{member.order}</TableCell>
      <TableCell className="px-4 py-4">
        <div className="flex items-center gap-2">
          <IconAction label={t("common:edit")} onClick={() => onEdit(member)}>
            <Pencil size={16} />
          </IconAction>
          <IconAction
            label={t("common:delete")}
            onClick={() => onDelete(member)}
            destructive
          >
            <Trash2 size={16} />
          </IconAction>
        </div>
      </TableCell>
    </TableRow>
  );
}

export function TeamTable({ members, onEdit, onDelete, onToggle, togglingId }) {
  const { i18n, t } = useTranslation("team");
  const language = i18n.language.startsWith("en") ? "en" : "ar";
  return (
    <Tooltip.Provider delayDuration={250}>
      <Table className="min-w-[920px]">
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead
              className="w-12 px-2 py-4"
              aria-label={t("dragHandle")}
            />
            <TableHead className="px-4 py-4 text-start font-semibold text-muted-foreground">
              {t("table.member")}
            </TableHead>
            <TableHead className="px-4 py-4 text-start font-semibold text-muted-foreground">
              {t("table.jobTitle")}
            </TableHead>
            <TableHead className="px-4 py-4 text-start font-semibold text-muted-foreground">
              {t("table.company")}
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
          {members.map((member) => (
            <SortableRow
              key={getId(member)}
              member={member}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggle={onToggle}
              togglingId={togglingId}
              language={language}
            />
          ))}
        </TableBody>
      </Table>
    </Tooltip.Provider>
  );
}
