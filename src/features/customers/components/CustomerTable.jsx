import { useTranslation } from "react-i18next";

import { DataTable } from "@/shared/components/data-table";
import { CustomerStatusBadge } from "@/shared/components/badges/CustomerStatusBadge";
import { Button } from "@/shared/components/ui/button";

export function CustomerTable({ items, user, onEdit, onClaim, claimPending, onAssign, onSelectionChange, onRowClick }) {
  const { t } = useTranslation("customers");
  const canEdit = user?.permissions?.includes("customers:update");
  const columns = [
    { header: t("fields.name"), accessor: "name" },
    {
      header: t("fields.phone"),
      accessor: (row) => row.phones?.[0] || row.phone || "—",
    },
    {
      header: t("fields.status"),
      accessor: (row) => <CustomerStatusBadge status={row.status} />,
    },
    {
      header: t("followupState"),
      accessor: (row) =>
        row.status === "inactive"
          ? "—"
          : t(`followups.${row.followUpState || "none"}`),
    },
    {
      header: t("fields.assignedTo"),
      accessor: (row) => row.assignedTo?.fullName || t("unassigned"),
    },
    {
      header: t("fields.actions"),
      accessor: (row) => (
        <div
          className="flex gap-2"
          onClick={(event) => event.stopPropagation()}
        >
          {canEdit &&
            (row.assignedTo ||
              user?.permissions?.includes("customers:assign")) && (
              <Button size="sm" variant="outline" onClick={() => onEdit(row)}>
                {t("edit")}
              </Button>
            )}
          {user?.permissions?.includes("customers:claim") &&
            !row.assignedTo && (
              <Button
                size="sm"
                onClick={() => onClaim(row.id || row._id)}
                disabled={claimPending}
              >
                {t("claim")}
              </Button>
            )}
          {user?.permissions?.includes("customers:assign") && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                onAssign([row.id || row._id]);
              }}
            >
              {t("assign")}
            </Button>
          )}
        </div>
      ),
    },
  ];
  return (
    <DataTable
      data={items}
      columns={columns}
      selectable={Boolean(user?.permissions?.includes("customers:assign"))}
      onSelectionChange={onSelectionChange}
      keyExtractor={(item) => item.id || item._id}
      onRowClick={onRowClick}
      emptyMessage={t("empty")}
    />
  );
}
