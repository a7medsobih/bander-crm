import { Eye, Pencil, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import { useMe } from "@/features/auth";
import { DataTable } from "@/shared/components/data-table";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { Pagination } from "@/shared/components/pagination";
import { SearchFilterToolbar } from "@/shared/components/toolbar";
import { Button } from "@/shared/components/ui/button";
import { ConfirmDialog } from "@/shared/components/ui/confirmDialog";
import { Switch } from "@/shared/components/ui/switch";
import { appToast } from "@/shared/lib/toast";
import { showErrorToast } from "@/shared/lib/showErrorToast";

import { CompanyDetailsModal } from "../components/CompanyDetailsModal";
import { CompanyFormModal } from "../components/CompanyFormModal";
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
  const [search, setSearch] = useState("");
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
      search,
      isActive: status === "all" ? "" : status === "active",
    }),
    [page, search, status],
  );
  const companiesQuery = useCompanies(params, canView);
  const detailsQuery = useCompany(detailsId, canView && Boolean(detailsId));
  const createCompany = useCreateCompany();
  const updateCompany = useUpdateCompany();

  const resetPage = (callback) => (value) => {
    setPage(1);
    callback(value);
  };
  const resetFilters = () => {
    setSearch("");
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

  const columns = [
      { header: t("fields.name"), accessor: "name", sortable: true },
      { header: t("fields.code"), accessor: "code", sortable: true },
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
                setDetailsId(company.id ?? company._id);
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
                    setFormCompany(company);
                  }}
                  aria-label={t("actions.edit")}
                >
                  <Pencil size={17} />
                </Button>
                <Switch
                  checked={company.isActive}
                  onCheckedChange={() =>
                    company.isActive
                      ? setStatusTarget(company)
                      : updateStatus(company)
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
        searchValue={search}
        onSearchChange={resetPage(setSearch)}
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
        showReset={Boolean(search || status !== "all")}
      />
      {companiesQuery.isLoading ? (
        <div className="bander-card py-12 text-center text-sm text-muted-foreground">
          {t("states.loading")}
        </div>
      ) : companiesQuery.isError ? (
        <div className="bander-card space-y-4 py-12 text-center">
          <p className="text-sm text-destructive">{t("states.error")}</p>
          <Button variant="outline" onClick={() => companiesQuery.refetch()}>
            {t("actions.retry")}
          </Button>
        </div>
      ) : (
        <>
          <DataTable
            data={companiesQuery.data?.items ?? []}
            columns={columns}
            keyExtractor={(company) => company.id ?? company._id}
            onRowClick={(company) => setDetailsId(company.id ?? company._id)}
            emptyMessage={t("states.empty")}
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
