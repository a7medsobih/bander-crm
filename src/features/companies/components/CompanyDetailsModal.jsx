import { useTranslation } from "react-i18next";

import { Modal } from "@/shared/components/ui/dialog";

export function CompanyDetailsModal({
  open,
  onOpenChange,
  company,
  loading,
  error,
}) {
  const { t } = useTranslation("companies");
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={t("details.title")}
      size="md"
    >
      {loading && (
        <p className="text-sm text-muted-foreground">{t("states.loading")}</p>
      )}
      {error && <p className="text-sm text-destructive">{t("states.error")}</p>}
      {company && (
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">{t("fields.name")}</dt>
            <dd className="mt-1 font-semibold">{company.name}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("fields.status")}</dt>
            <dd className="mt-1 font-semibold">
              {company.isActive ? t("status.active") : t("status.inactive")}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-muted-foreground">{t("fields.description")}</dt>
            <dd className="mt-1 whitespace-pre-wrap">
              {company.description || t("details.noDescription")}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("fields.usersCount")}</dt>
            <dd className="mt-1 font-semibold">{company.usersCount ?? 0}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">
              {t("fields.customersCount")}
            </dt>
            <dd className="mt-1 font-semibold">
              {company.customersCount ?? 0}
            </dd>
          </div>
        </dl>
      )}
    </Modal>
  );
}
