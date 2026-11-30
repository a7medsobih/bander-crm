import { Eye, Pencil } from "lucide-react";
import { useTranslation } from "react-i18next";

import { DataTable } from "@/shared/components/data-table";
import { Button } from "@/shared/components/ui/button";
import { Switch } from "@/shared/components/ui/switch";

export function CompanyTable({ items, canUpdate, onView, onEdit, onDeactivate, onActivate }) {
  const { t } = useTranslation("companies");
  const columns = [
      { header: t("fields.name"), accessor: "name" },
      { header: t("fields.code"), accessor: "code" },
      {
        header: t("fields.description"),
        accessor: (company) => (
          <span className="line-clamp-2 text-bander-text-secondary">
            {company.description || t("details.noDescription")}
          </span>
        ),
      },
      {
        header: t("fields.usersCount"),
        accessor: (company) => company.usersCount ?? 0,
        align: "center",
      },
      {
        header: t("fields.customersCount"),
        accessor: (company) => company.customersCount ?? 0,
        align: "center",
      },
      {
        header: t("fields.status"),
        accessor: (company) => (
          <span
            className={
              company.isActive
                ? "rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400"
                : "rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground"
            }
          >
            {company.isActive ? t("status.active") : t("status.inactive")}
          </span>
        ),
        align: "center",
      },
      {
        header: t("fields.actions"),
        variant: "actions",
        align: "end",
        accessor: (company) => (
          <>
            <Button
              variant="ghost"
              size="icon"
              onClick={(event) => {
                event.stopPropagation();
                onView(company.id ?? company._id);
              }}
              aria-label={t("actions.view")}
            >
              <Eye size={17} />
            </Button>
            {canUpdate && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(event) => {
                    event.stopPropagation();
                    onEdit(company);
                  }}
                  aria-label={t("actions.edit")}
                >
                  <Pencil size={17} />
                </Button>
                <Switch
                  checked={company.isActive}
                  onCheckedChange={() =>
                    company.isActive
                      ? onDeactivate(company)
                      : onActivate(company)
                  }
                  onClick={(event) => event.stopPropagation()}
                  aria-label={t(
                    company.isActive
                      ? "actions.deactivate"
                      : "actions.activate",
                  )}
                />
              </>
            )}
          </>
        ),
      },
  ];

  return (
    <DataTable
      data={items}
      columns={columns}
      keyExtractor={(company) => company.id ?? company._id}
      onRowClick={(company) => onView(company.id ?? company._id)}
      emptyMessage={t("states.empty")}
    />
  );
}
