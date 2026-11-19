import { LoaderCircle, RefreshCcw } from "lucide-react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/shared/components/ui/button";
import { useCompaniesList } from "@/features/companies/hooks/useCompanies";
import { JobForm } from "../components/JobForm";
import {
  useCreateJob,
  useDeleteJob,
  useJobDetail,
  useUpdateJob,
} from "../hooks/useJobs";
export default function JobEditorPage({ mode }) {
  const { id } = useParams();
  const create = mode === "create";
  const { t } = useTranslation("jobs");
  const detail = useJobDetail(create ? null : id);
  const companies = useCompaniesList({ page: 1, limit: 100 });
  const add = useCreateJob();
  const update = useUpdateJob();
  const remove = useDeleteJob();
  if (!create && detail.isLoading)
    return (
      <div className="flex h-64 items-center justify-center">
        <LoaderCircle className="animate-spin text-primary" size={36} />
      </div>
    );
  if (!create && detail.isError)
    return (
      <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border bg-card">
        <p>{t("detailError")}</p>
        <Button variant="outline" onClick={() => detail.refetch()}>
          <RefreshCcw />
          {t("retry")}
        </Button>
      </div>
    );
  return (
    <JobForm
      mode={mode}
      job={create ? null : detail.data}
      companies={companies.data?.companies || []}
      saving={add.isPending || update.isPending}
      onSave={(payload) =>
        create ? add.mutateAsync(payload) : update.mutateAsync({ id, payload })
      }
      onDelete={() => remove.mutateAsync(id)}
      deleting={remove.isPending}
    />
  );
}
