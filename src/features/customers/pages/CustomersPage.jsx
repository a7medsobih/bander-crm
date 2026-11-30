// src/features/customers/pages/CustomersPage.jsx
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useMe } from "@/features/auth";
import { useCompanies } from "@/features/companies";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { Button } from "@/shared/components/ui/button";
import { Pagination } from "@/shared/components/pagination";
import { useDebouncedSearch } from "@/shared/hooks/useDebouncedSearch";
import { LoadingState } from "@/shared/components/feedback/LoadingState";
import { ErrorState } from "@/shared/components/feedback/ErrorState";
import { showErrorToast } from "@/shared/lib/showErrorToast";
import { customerRepository } from "../api/customerRepository";
import { CustomerForm } from "../components/CustomerForm";
import { CustomerTable } from "../components/CustomerTable";
import { CustomerFilters } from "../components/CustomerFilters";
import { CustomerAssignmentDialog } from "../components/CustomerAssignmentDialog";

export default function CustomersPage() {
  const { t } = useTranslation("customers");
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: user } = useMe();
  const canCreate = user?.permissions?.includes("customers:create");
  const [form, setForm] = useState(undefined);
  const search = useDebouncedSearch();
  const [status, setStatus] = useState("");
  const [companyId, setCompanyId] = useState("");
  const [followUpState, setFollowUpState] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [selectedAssignee, setSelectedAssignee] = useState(null);
  const [selected, setSelected] = useState([]);
  const [assignment, setAssignment] = useState(null);
  const [target, setTarget] = useState("");
  const [selectionVersion, setSelectionVersion] = useState(0);
  const [page, setPage] = useState(1);
  const companiesQuery = useCompanies(
    { page: 1, limit: 100, isActive: true },
    Boolean(user?.permissions?.includes("companies:view")),
  );
  const companies = companiesQuery.data?.items || user?.companies || [];
  const query = useQuery({
    queryKey: [
      "customers",
      "list",
      {
        page,
        search: search.search,
        status,
        companyId,
        followUpState,
        assignedTo,
      },
    ],
    queryFn: ({ signal }) =>
      customerRepository.list(
        {
          page,
          search: search.search || undefined,
          status: status || undefined,
          companyId: companyId || undefined,
          followUpState: followUpState || undefined,
          assignedTo: assignedTo || undefined,
        },
        signal,
      ),
    enabled: !search.isDebouncing,
  });
  const claim = useMutation({
    mutationFn: customerRepository.claim,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["customers"] }),
    onError: (error) => showErrorToast(error, t),
  });
  const assign = useMutation({
    mutationFn: () =>
      assignment.ids.length === 1
        ? customerRepository.assign({
            id: assignment.ids[0],
            assignedTo: target || null,
          })
        : customerRepository.bulkAssign({
            ids: assignment.ids,
            assignedTo: target || null,
          }),
    onSuccess: () => {
      setAssignment(null);
      setSelected([]);
      setSelectionVersion((value) => value + 1);
      queryClient.invalidateQueries({ queryKey: ["customers"] });
    },
    onError: (error) => showErrorToast(error, t),
  });
  const assignees = Array.from(
    new Map(
      (query.data?.items || [])
        .filter((item) => item.assignedTo?._id)
        .map((item) => [item.assignedTo._id, item.assignedTo]),
    ).values(),
  );
  const filterAssignees =
    selectedAssignee &&
    !assignees.some((item) => item._id === selectedAssignee._id)
      ? [selectedAssignee, ...assignees]
      : assignees;
  const handleFilterChange = (filter, value) => {
    const setters = {
      status: setStatus,
      companyId: setCompanyId,
      followUpState: setFollowUpState,
      assignedTo: setAssignedTo,
    };
    if (filter === "assignedTo") {
      setSelectedAssignee(
        filterAssignees.find((item) => item._id === value) || null,
      );
    }
    setters[filter](value === "all" ? "" : value);
    setSelected([]);
    setPage(1);
  };
  const resetFilters = () => {
    queryClient.cancelQueries({ queryKey: ["customers", "list"] });
    search.reset();
    setStatus("");
    setCompanyId("");
    setFollowUpState("");
    setAssignedTo("");
    setSelectedAssignee(null);
    setSelected([]);
    setPage(1);
  };
  return (
    <div className="space-y-5">
      <PageHeader
        title={t("title")}
        description={t("description")}
        actions={
          canCreate && (
            <Button onClick={() => setForm(null)}>{t("create")}</Button>
          )
        }
      />
      <CustomerFilters
        search={search.value}
        values={{ status, companyId, followUpState, assignedTo }}
        companies={companies}
        assignees={filterAssignees}
        selectedCount={selected.length}
        onSearchChange={(value) => {
          queryClient.cancelQueries({ queryKey: ["customers", "list"] });
          search.setValue(value);
          setSelected([]);
          setPage(1);
        }}
        onFilterChange={handleFilterChange}
        onReset={resetFilters}
        onAssignSelected={() => {
          setTarget("");
          setAssignment({ ids: selected });
        }}
      />
      {query.isLoading || search.isDebouncing ? (
        <LoadingState />
      ) : query.isError ? (
        <ErrorState onRetry={query.refetch} />
      ) : (
        <>
          <CustomerTable
            key={`${page}-${search.search}-${status}-${companyId}-${followUpState}-${assignedTo}-${selectionVersion}`}
            items={query.data?.items || []}
            user={user}
            onEdit={setForm}
            onClaim={(id) => claim.mutate(id)}
            claimPending={claim.isPending}
            onAssign={(ids) => {
              setTarget("");
              setAssignment({ ids });
            }}
            onSelectionChange={setSelected}
            onRowClick={(item) => navigate(`/customers/${item.id || item._id}`)}
          />
          <Pagination
            currentPage={page}
            totalPages={Math.max(query.data?.pagination?.totalPages || 1, 1)}
            totalItems={query.data?.pagination?.total || 0}
            pageSize={query.data?.pagination?.limit || 20}
            onPageChange={(value) => {
              setSelected([]);
              setPage(value);
            }}
          />
        </>
      )}
      <CustomerForm
        key={form?.id || form?._id || "new"}
        customer={form}
        companies={companies}
        open={form !== undefined}
        onClose={() => setForm(undefined)}
      />
      <CustomerAssignmentDialog
        open={Boolean(assignment)}
        onClose={() => setAssignment(null)}
        onSubmit={() => assign.mutate()}
        loading={assign.isPending}
        target={target}
        onTargetChange={setTarget}
        assignees={assignees}
      />
    </div>
  );
}
