import { useTranslation } from "react-i18next";

import { SearchFilterToolbar } from "@/shared/components/toolbar";
import { Button } from "@/shared/components/ui/button";

export function CustomerFilters({
  search,
  values,
  companies,
  assignees,
  selectedCount,
  onSearchChange,
  onFilterChange,
  onReset,
  onAssignSelected,
}) {
  const { t } = useTranslation("customers");

  return (
    <SearchFilterToolbar
      searchValue={search}
      onSearchChange={onSearchChange}
      searchPlaceholder={t("search")}
      filters={[
        {
          key: "status",
          value: values.status || "all",
          onChange: (value) => onFilterChange("status", value),
          ariaLabel: t("fields.status"),
          options: [
            { value: "all", label: t("allStatuses") },
            ...["lead", "customer", "inactive"].map((value) => ({ value, label: t(`status.${value}`) })),
          ],
        },
        {
          key: "company",
          value: values.companyId || "all",
          onChange: (value) => onFilterChange("companyId", value),
          ariaLabel: t("fields.company"),
          options: [
            { value: "all", label: t("allCompanies") },
            ...companies.map((item) => ({ value: item.id || item._id, label: item.name })),
          ],
        },
        {
          key: "followup",
          value: values.followUpState || "all",
          onChange: (value) => onFilterChange("followUpState", value),
          ariaLabel: t("followupState"),
          options: [
            { value: "all", label: t("allFollowups") },
            ...["overdue", "today", "upcoming", "none"].map((value) => ({ value, label: t(`followups.${value}`) })),
          ],
        },
        {
          key: "assigned",
          value: values.assignedTo || "all",
          onChange: (value) => onFilterChange("assignedTo", value),
          ariaLabel: t("fields.assignedTo"),
          options: [
            { value: "all", label: t("allAssignees") },
            { value: "unassigned", label: t("unassigned") },
            ...assignees.map((item) => ({ value: item._id, label: item.fullName })),
          ],
        },
      ]}
      onReset={onReset}
      showReset={Boolean(search || values.status || values.companyId || values.followUpState || values.assignedTo)}
      actions={
        selectedCount > 0 && (
          <Button variant="outline" onClick={onAssignSelected}>
            {t("assignSelected", { count: selectedCount })}
          </Button>
        )
      }
    />
  );
}
