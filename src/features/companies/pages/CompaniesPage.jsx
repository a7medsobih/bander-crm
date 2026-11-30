import { Plus } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import { useMe } from "@/features/auth";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { Pagination } from "@/shared/components/pagination";
import { SearchFilterToolbar } from "@/shared/components/toolbar";
import { Button } from "@/shared/components/ui/button";
import { ConfirmDialog } from "@/shared/components/ui/confirmDialog";
import { appToast } from "@/shared/lib/toast";
import { showErrorToast } from "@/shared/lib/showErrorToast";
import { useDebouncedSearch } from "@/shared/hooks/useDebouncedSearch";
import { LoadingState } from "@/shared/components/feedback/LoadingState";
import { companyKeys } from "../constants/companyKeys";

import { CompanyDetailsModal } from "../components/CompanyDetailsModal";
import { CompanyFormModal } from "../components/CompanyFormModal";
import { CompanyTable } from "../components/CompanyTable";
import {
  useCompanies,
  useCompany,
  useCreateCompany,
  useUpdateCompany,
} from "../hooks/useCompanies";

const PAGE_SIZE = 10;

function hasPermission(user, permission) {
  if (user?.roles?.includes("system_admin")) return true;
  const permissions = user?.permissions ?? user?.permissionKeys ?? [];
  return permissions.includes(permission);
}

export default function CompaniesPage() {
  const { t } = useTranslation("companies");
  const { data: user } = useMe();
  const [page, setPage] = useState(1);
  const search = useDebouncedSearch();
  const queryClient = useQueryClient();
  const [status, setStatus] = useState("all");
  const [formCompany, setFormCompany] = useState(undefined);
  const [detailsId, setDetailsId] = useState(null);
  const [statusTarget, setStatusTarget] = useState(null);

  const canView = hasPermission(user, "companies:view");
  const canCreate = hasPermission(user, "companies:create");
  const canUpdate = hasPermission(user, "companies:update");
  const params = useMemo(
    () => ({
      page,
      limit: PAGE_SIZE,
      search: search.search || undefined,
      isActive: status === "all" ? undefined : status === "active",
    }),
    [page, search.search, status],
  );
  const companiesQuery = useCompanies(params, canView && !search.isDebouncing);
  const detailsQuery = useCompany(detailsId, canView && Boolean(detailsId));
  const createCompany = useCreateCompany();
  const updateCompany = useUpdateCompany();

  const resetPage = (callback) => (value) => {
    setPage(1);
    callback(value);
  };
  const resetFilters = () => {
    queryClient.cancelQueries({ queryKey: companyKeys.lists() });
    search.reset();
    setStatus("all");
    setPage(1);
  };
  const closeForm = () => setFormCompany(undefined);
  const handleFormSubmit = (payload) => {
    const mutation = formCompany
      ? updateCompany.mutateAsync({
          id: formCompany.id ?? formCompany._id,
          payload,
        })
      : createCompany.mutateAsync(payload);
    mutation
      .then(() => {
        appToast.success(
          t(formCompany ? "messages.updated" : "messages.created"),
        );
        closeForm();
      })
      .catch((error) => showErrorToast(error, t));
  };
  const updateStatus = (company) => {
    if (!company) return;
    updateCompany
      .mutateAsync({
        id: company.id ?? company._id,
        payload: { isActive: !company.isActive },
      })
      .then(() => {
        appToast.success(
          t(
            company.isActive
              ? "messages.deactivated"
              : "messages.activated",
          ),
        );
        setStatusTarget(null);
      })
      .catch((error) => showErrorToast(error, t));
  };
  const handleStatusUpdate = () => updateStatus(statusTarget);

  if (!canView) {
    return (
      <div className="bander-card text-sm text-muted-foreground">
        {t("states.forbidden")}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("title")}
        description={t("description")}
        actions={
          canCreate && (
            <Button onClick={() => setFormCompany(null)}>
              <Plus size={18} />
              {t("actions.add")}
            </Button>
          )
        }
      />
      <SearchFilterToolbar
        searchValue={search.value}
        onSearchChange={(value) => {
          queryClient.cancelQueries({ queryKey: companyKeys.lists() });
          setPage(1);
          search.setValue(value);
        }}
        searchPlaceholder={t("searchPlaceholder")}
        filters={[
          {
            key: "status",
            value: status,
            onChange: resetPage(setStatus),
            placeholder: t("filters.status"),
            options: [
              { value: "all", label: t("filters.all") },
              { value: "active", label: t("status.active") },
              { value: "inactive", label: t("status.inactive") },
            ],
          },
        ]}
        onReset={resetFilters}
        showReset={Boolean(search.value || status !== "all")}
      />
      {companiesQuery.isLoading || search.isDebouncing ? (
        <LoadingState />
      ) : companiesQuery.isError ? (
        <div className="bander-card space-y-4 py-12 text-center">
          <p className="text-sm text-destructive">{t("states.error")}</p>
          <Button variant="outline" onClick={() => companiesQuery.refetch()}>
            {t("actions.retry")}
          </Button>
        </div>
      ) : (
        <>
          <CompanyTable
            items={companiesQuery.data?.items ?? []}
            canUpdate={canUpdate}
            onView={setDetailsId}
            onEdit={setFormCompany}
            onDeactivate={setStatusTarget}
            onActivate={updateStatus}
          />
          <Pagination
            className="mt-6"
            currentPage={companiesQuery.data?.page ?? page}
            totalPages={Math.max(
              1,
              Math.ceil((companiesQuery.data?.total ?? 0) / PAGE_SIZE),
            )}
            totalItems={companiesQuery.data?.total ?? 0}
            pageSize={PAGE_SIZE}
            onPageChange={setPage}
          />
        </>
      )}
      <CompanyFormModal
        open={formCompany !== undefined}
        company={formCompany}
        onClose={closeForm}
        onSubmit={handleFormSubmit}
        loading={createCompany.isPending || updateCompany.isPending}
      />
      <CompanyDetailsModal
        open={Boolean(detailsId)}
        onOpenChange={(open) => !open && setDetailsId(null)}
        company={detailsQuery.data}
        loading={detailsQuery.isLoading}
        error={detailsQuery.isError}
      />
      <ConfirmDialog
        open={Boolean(statusTarget)}
        onOpenChange={(open) => !open && setStatusTarget(null)}
        title={t("confirmDeactivate.title")}
        description={t("confirmDeactivate.description", {
          name: statusTarget?.name,
        })}
        confirmLabel={t("actions.deactivate")}
        onConfirm={handleStatusUpdate}
        loading={updateCompany.isPending}
      />
    </div>
  );
}
