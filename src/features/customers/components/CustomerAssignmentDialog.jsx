import { useTranslation } from "react-i18next";

import { FormModal } from "@/shared/components/ui/formModal";
import { LabeledSelect } from "@/shared/components/ui/labeledSelect";
import { SelectItem } from "@/shared/components/ui/select";

export function CustomerAssignmentDialog({ open, onClose, onSubmit, loading, target, onTargetChange, assignees }) {
  const { t } = useTranslation("customers");
  return (
    <FormModal open={open} onClose={onClose} title={t("assign")} onSubmit={onSubmit} loading={loading}>
      <LabeledSelect
        label={t("fields.assignedTo")}
        value={target || "unassigned"}
        onValueChange={(value) => onTargetChange(value === "unassigned" ? "" : value)}
        disabled={loading}
      >
        <SelectItem value="unassigned">{t("unassigned")}</SelectItem>
        {assignees.map((item) => <SelectItem key={item._id} value={item._id}>{item.fullName}</SelectItem>)}
      </LabeledSelect>
      <p className="mt-2 text-sm text-muted-foreground">{t("visibleAssigneesOnly")}</p>
    </FormModal>
  );
}
