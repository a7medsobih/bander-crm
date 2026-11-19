import { RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/components/ui/button";
import { LabeledSelect } from "@/shared/components/ui/labeledSelect";
import { SelectItem } from "@/shared/components/ui/select";
import { APPLICATION_STATUSES } from "../constants/applicationStatuses";

const jobTitle = (job, language) => job.title?.[language] || job.title?.ar || job.title?.en || "—";

export function ApplicationsFilters({ job, status, jobs, jobsLoading, language, onJobChange, onStatusChange, onReset }) {
  const { t } = useTranslation("applications"); const hasFilters = job !== "all" || status !== "all";
  return <div className="flex flex-wrap items-end gap-4 rounded-2xl border bg-card p-4 shadow-soft">
    <LabeledSelect label={t("filters.job")} placeholder={t("filters.allJobs")} className="w-full sm:w-60" value={job} onValueChange={onJobChange} disabled={jobsLoading}>
      <SelectItem value="all">{t("filters.allJobs")}</SelectItem>
      {jobs.map((item) => <SelectItem key={item._id || item.id} value={item._id || item.id}>{jobTitle(item, language)}</SelectItem>)}
    </LabeledSelect>
    <LabeledSelect label={t("filters.status")} placeholder={t("filters.allStatuses")} className="w-full sm:w-52" value={status} onValueChange={onStatusChange}>
      <SelectItem value="all">{t("filters.allStatuses")}</SelectItem>
      {APPLICATION_STATUSES.map((item) => <SelectItem key={item} value={item}>{t(`status.${item}`)}</SelectItem>)}
    </LabeledSelect>
    {hasFilters && <Button variant="outline" onClick={onReset}><RotateCcw />{t("filters.reset")}</Button>}
  </div>;
}
