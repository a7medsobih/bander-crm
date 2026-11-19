import {
  BriefcaseBusiness,
  LoaderCircle,
  Plus,
  RefreshCcw,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { Pagination } from "@/shared/components/pagination";
import { LabeledSelect } from "@/shared/components/ui/labeledSelect";
import { SelectItem } from "@/shared/components/ui/select";
import { useCompaniesList } from "@/features/companies/hooks/useCompanies";
import { JobsTable } from "../components/JobsTable";
import { useJobsList } from "../hooks/useJobs";
export default function JobsPage() {
  const { t, i18n } = useTranslation("jobs");
  const nav = useNavigate();
  const [page, setPage] = useState(1);
  const [company, setCompany] = useState("all");
  const [open, setOpen] = useState("all");
  const [visible, setVisible] = useState("all");
  const jobs = useJobsList({
    page,
    limit: 20,
    company: company === "all" ? undefined : company,
    isOpen: open === "all" ? undefined : open === "open",
    isVisible: visible === "all" ? undefined : visible === "visible",
  });
  const companies = useCompaniesList({ page: 1, limit: 100 });
  const lang = i18n.resolvedLanguage?.startsWith("en") ? "en" : "ar";
  const reset = (setter) => (value) => {
    setter(value);
    setPage(1);
  };
  const items = jobs.data?.jobs || [];
  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        descriptionClassName="max-w-none leading-normal"
        actions={
          <Button onClick={() => nav("/jobs/new")}>
            <Plus />
            {t("add")}
          </Button>
        }
      />
      <div className="flex flex-wrap gap-8">
        <LabeledSelect
          label={t("filters.company")}
          placeholder={t("filters.company")}
          className="w-48 "
          value={company}
          onValueChange={reset(setCompany)}
        >
          <SelectItem value="all">{t("filters.allCompanies")}</SelectItem>
          {(companies.data?.companies || []).map((item) => (
            <SelectItem key={item._id} value={item._id}>
              {item.title?.[lang] || item.title?.ar}
            </SelectItem>
          ))}
        </LabeledSelect>
        <LabeledSelect
          label={t("form.isOpen")}
          className="w-48"
          value={open}
          onValueChange={reset(setOpen)}
        >
          <SelectItem value="all">{t("filters.all")}</SelectItem>
          <SelectItem value="open">{t("open")}</SelectItem>
          <SelectItem value="closed">{t("closed")}</SelectItem>
        </LabeledSelect>
        <LabeledSelect
          label={t("form.isVisible")}
          className="w-48"
          value={visible}
          onValueChange={reset(setVisible)}
        >
          <SelectItem value="all">{t("filters.all")}</SelectItem>
          <SelectItem value="visible">{t("visible")}</SelectItem>
          <SelectItem value="hidden">{t("hidden")}</SelectItem>
        </LabeledSelect>
      </div>
      {jobs.isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="animate-spin text-primary" size={36} />
        </div>
      ) : jobs.isError ? (
        <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border bg-card">
          <p>{t("error")}</p>
          <Button variant="outline" onClick={() => jobs.refetch()}>
            <RefreshCcw />
            {t("retry")}
          </Button>
        </div>
      ) : items.length === 0 ? (
        <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border bg-card">
          <BriefcaseBusiness className="text-primary" size={34} />
          <p>{t("empty")}</p>
          <Button onClick={() => nav("/jobs/new")}>
            <Plus />
            {t("add")}
          </Button>
        </div>
      ) : (
        <div className="space-y-4 rounded-2xl border bg-card p-6 shadow-soft">
          <JobsTable jobs={items} onOpen={(job) => nav(`/jobs/${job._id}`)} />
          <Pagination
            currentPage={jobs.data?.page || page}
            totalPages={jobs.data?.totalPages || 1}
            totalItems={jobs.data?.total}
            pageSize={jobs.data?.limit || 20}
            onPageChange={setPage}
          />
        </div>
      )}
    </section>
  );
}
