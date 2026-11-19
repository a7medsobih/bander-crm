import { LoaderCircle, RefreshCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/shared/components/ui/button";
import { Modal } from "@/shared/components/ui/dialog";
import { useCompanyDetail } from "../hooks/useCompanies";

const imageUrl = (company, type) =>
  company?.[type] || company?.[`${type}Media`]?.url;
export function CompanyPreviewDialog({ companyId, onClose }) {
  const { t, i18n } = useTranslation(["companies", "common"]);
  const detail = useCompanyDetail(companyId, Boolean(companyId));
  const lang = i18n.language.startsWith("en") ? "en" : "ar";
  const text = (field) =>
    detail.data?.[field]?.[lang] ||
    detail.data?.[field]?.ar ||
    detail.data?.[field]?.en ||
    "—";
  return (
    <Modal
      open={Boolean(companyId)}
      onOpenChange={(open) => !open && onClose()}
      title={t("previewTitle")}
      size="xl"
      footer={<Button onClick={onClose}>{t("common:close")}</Button>}
    >
      {detail.isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <LoaderCircle className="animate-spin text-primary" />
        </div>
      ) : detail.isError ? (
        <div className="flex min-h-56 flex-col items-center justify-center gap-4 text-center">
          <p className="text-muted-foreground">{t("states.detailError")}</p>
          <Button variant="outline" onClick={() => detail.refetch()}>
            <RefreshCcw />
            {t("retry")}
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {imageUrl(detail.data, "logo") && (
              <img
                src={imageUrl(detail.data, "logo")}
                alt=""
                className="h-28 w-full rounded-xl border object-contain"
              />
            )}
            {imageUrl(detail.data, "image") && (
              <img
                src={imageUrl(detail.data, "image")}
                alt=""
                className="h-28 w-full rounded-xl border object-cover"
              />
            )}
          </div>
          <div>
            <h3 className="text-xl font-bold">{text("title")}</h3>
            <p className="mt-1 text-muted-foreground">{text("subtitle")}</p>
          </div>
          <p className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
            {text("description")}
          </p>
          <div>
            <h4 className="font-semibold">{t("form.services")}</h4>
            {detail.data?.services?.length ? (
              <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-muted-foreground">
                {detail.data.services.map((service, index) => (
                  <li key={index}>
                    {service.title?.[lang] ||
                      service.title?.ar ||
                      service.title?.en}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">
                {t("noServices")}
              </p>
            )}
          </div>
          <div className="grid gap-3 text-sm sm:grid-cols-3">
            <a
              href={detail.data?.contact}
              target="_blank"
              rel="noreferrer"
              className="break-all text-primary underline"
            >
              {detail.data?.contact}
            </a>
            <span>
              {detail.data?.isActive
                ? t("common:active")
                : t("common:inactive")}
            </span>
            <span>{t("previewOrder", { order: detail.data?.order })}</span>
          </div>
        </div>
      )}
    </Modal>
  );
}
