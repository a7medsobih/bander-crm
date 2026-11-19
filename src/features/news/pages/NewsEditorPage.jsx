import { LoaderCircle, RefreshCcw } from "lucide-react";
import { useParams } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import { NewsForm } from "../components/NewsForm";
import {
  useCreateNews,
  useDeleteNews,
  useNewsDetail,
  useUpdateNews,
  useUpdateNewsStatus,
} from "../hooks/useNews";
import { useTranslation } from "react-i18next";

export default function NewsEditorPage({ mode }) {
  const { id } = useParams();
  const { t } = useTranslation("news");
  const isCreate = mode === "create";
  const detail = useNewsDetail(isCreate ? null : id);
  const create = useCreateNews();
  const update = useUpdateNews();
  const remove = useDeleteNews();
  const updateStatus = useUpdateNewsStatus();
  const save = async (payload) => {
    if (isCreate) return create.mutateAsync(payload);
    if (!id) throw new Error("A news ID is required to update this item.");
    return update.mutateAsync({ id, payload });
  };
  const deleteNews = async () => {
    return remove.mutateAsync(id);
  };
  if (!isCreate && detail.isLoading)
    return (
      <div className="flex h-64 items-center justify-center">
        <LoaderCircle className="animate-spin text-primary" size={36} />
      </div>
    );
  if (!isCreate && detail.isError)
    return (
      <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border bg-card p-6">
        <p className="text-muted-foreground">{t("detailError")}</p>
        <Button variant="outline" onClick={() => detail.refetch()}>
          <RefreshCcw />
          {t("retry")}
        </Button>
      </div>
    );
  return (
    <NewsForm
      key={isCreate ? "new" : id}
      mode={mode}
      news={isCreate ? null : detail.data}
      saving={create.isPending || update.isPending}
      onSave={save}
      onDelete={deleteNews}
      deleting={remove.isPending}
      statusSaving={updateStatus.isPending}
      onStatusChange={isCreate ? undefined : (status) => updateStatus.mutate({ id, status })}
    />
  );
}
