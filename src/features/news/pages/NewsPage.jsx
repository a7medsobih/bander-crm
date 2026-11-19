import { LoaderCircle, Newspaper, Plus, RefreshCcw } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { Pagination } from "@/shared/components/pagination";
import { LabeledSelect } from "@/shared/components/ui/labeledSelect";
import { SelectItem } from "@/shared/components/ui/select";
import { NewsTable } from "../components/NewsTable";
import { useNewsList } from "../hooks/useNews";

export default function NewsPage() {
  const { t } = useTranslation("news");
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const list = useNewsList({
    page,
    limit: 20,
    status: status === "all" ? undefined : status,
    category: category === "all" ? undefined : category,
  });
  const items = list.data?.news || [];
  const categories = [
    ...new Map(
      items
        .flatMap((item) => [item.category?.ar, item.category?.en])
        .filter(Boolean)
        .map((value) => [value, value]),
    ).values(),
  ];
  const changeFilter = (setter) => (value) => {
    setter(value);
    setPage(1);
  };
  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        descriptionClassName="max-w-none"
        actions={<Button onClick={() => navigate("/news/new")}>
            <Plus />
            {t("add")}
          </Button>}
      />
      <div className="flex flex-wrap gap-3">
        <LabeledSelect
          label={t("form.status")}
          placeholder={t("allStatus")}
          className="w-44"
          value={status}
          onValueChange={changeFilter(setStatus)}
        >
          <SelectItem value="all">{t("allStatus")}</SelectItem>
          <SelectItem value="draft">{t("draft")}</SelectItem>
          <SelectItem value="published">{t("published")}</SelectItem>
        </LabeledSelect>
        <LabeledSelect
          label={t("form.category")}
          placeholder={t("allCategories")}
          className="w-52"
          value={category}
          onValueChange={changeFilter(setCategory)}
        >
          <SelectItem value="all">{t("allCategories")}</SelectItem>
          {categories.map((item) => (
            <SelectItem key={item} value={item}>
              {item}
            </SelectItem>
          ))}
        </LabeledSelect>
      </div>
      {list.isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="animate-spin text-primary" size={36} />
        </div>
      ) : list.isError ? (
        <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border bg-card p-6">
          <p className="text-muted-foreground">{t("error")}</p>
          <Button variant="outline" onClick={() => list.refetch()}>
            <RefreshCcw />
            {t("retry")}
          </Button>
        </div>
      ) : items.length === 0 ? (
        <div className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border bg-card p-6 text-center shadow-soft">
          <Newspaper className="text-primary" size={34} />
          <div>
            <h3 className="font-bold">{t("emptyTitle")}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t("empty")}</p>
          </div>
          <Button onClick={() => navigate("/news/new")}>
            <Plus />
            {t("add")}
          </Button>
        </div>
      ) : (
        <div className="space-y-4 rounded-2xl border bg-card p-6 shadow-soft">
          <NewsTable
            items={items}
            onOpen={(item) => navigate(`/news/${item._id || item.id}`)}
          />
          <Pagination
            currentPage={list.data?.page || page}
            totalPages={list.data?.totalPages || 1}
            totalItems={list.data?.total}
            pageSize={list.data?.limit || 20}
            onPageChange={setPage}
          />
        </div>
      )}
    </section>
  );
}
