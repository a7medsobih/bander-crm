import { FileText, LoaderCircle, RefreshCcw } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { useJobsList } from "@/features/jobs/hooks/useJobs";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { Pagination } from "@/shared/components/pagination";
import { Button } from "@/shared/components/ui/button";
import { ApplicationDetails } from "../components/ApplicationDetails";
import { ApplicationsFilters } from "../components/ApplicationsFilters";
import { ApplicationsTable } from "../components/ApplicationsTable";
import { useApplicationDetail, useApplicationsList, useResumeDownload, useUpdateApplicationStatus } from "../hooks/useApplications";

const applicationId = (application) => application?._id || application?.id;

export default function ApplicationsPage() {
  const { t, i18n } = useTranslation("applications");
  const [page, setPage] = useState(1); const [job, setJob] = useState("all"); const [status, setStatus] = useState("all"); const [selectedId, setSelectedId] = useState(null);
  const language = i18n.resolvedLanguage?.startsWith("en") ? "en" : "ar";
  const params = { page, limit: 20, job: job === "all" ? undefined : job, status: status === "all" ? undefined : status };
  const list = useApplicationsList(params); const jobs = useJobsList({ page: 1, limit: 100 }); const detail = useApplicationDetail(selectedId); const updateStatus = useUpdateApplicationStatus(); const resumeDownload = useResumeDownload();
  const applications = list.data?.applications ?? [];
  const resetPage = (setter) => (value) => { setter(value); setPage(1); };
  const resetFilters = () => { setJob("all"); setStatus("all"); setPage(1); };

  return <section className="space-y-6"><PageHeader eyebrow={t("eyebrow")} title={t("title")} description={t("description")} actions={list.data?.total !== undefined ? <span className="rounded-xl border bg-card px-4 py-3 text-sm font-semibold">{t("total", { count: list.data.total })}</span> : null} /><ApplicationsFilters job={job} status={status} jobs={jobs.data?.jobs ?? []} jobsLoading={jobs.isLoading} language={language} onJobChange={resetPage(setJob)} onStatusChange={resetPage(setStatus)} onReset={resetFilters} />
    {list.isLoading ? <div className="flex h-64 items-center justify-center"><LoaderCircle className="animate-spin text-primary" size={36} /></div> : list.isError ? <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border bg-card p-6 text-center shadow-soft"><p className="text-muted-foreground">{t("states.error")}</p><Button variant="outline" onClick={() => list.refetch()}><RefreshCcw />{t("retry")}</Button></div> : applications.length === 0 ? <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border bg-card p-6 text-center shadow-soft"><FileText className="text-primary" size={34} /><div><h3 className="font-bold">{t("states.emptyTitle")}</h3><p className="mt-1 text-sm text-muted-foreground">{t("states.emptyDescription")}</p></div></div> : <div className="space-y-4 rounded-2xl border bg-card p-6 shadow-soft"><ApplicationsTable applications={applications} onOpen={(application) => setSelectedId(applicationId(application))} /><Pagination currentPage={list.data?.page ?? page} totalPages={list.data?.totalPages ?? 1} totalItems={list.data?.total} pageSize={list.data?.limit ?? 20} onPageChange={setPage} /></div>}
    <ApplicationDetails open={Boolean(selectedId)} onClose={() => setSelectedId(null)} query={detail} updateStatus={updateStatus} resumeDownload={resumeDownload} />
  </section>;
}
