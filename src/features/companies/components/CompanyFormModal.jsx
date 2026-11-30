import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { FormModal } from "@/shared/components/ui/formModal";
import { companySchema } from "../schemas/companySchema";

const formId = "company-form";

export function CompanyFormModal({
  open,
  company,
  onClose,
  onSubmit,
  loading,
}) {
  const { t } = useTranslation("companies");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(companySchema),
    defaultValues: { name: "", code: "", description: "" },
  });

  useEffect(() => {
    if (open) {
      reset({
        name: company?.name ?? "",
        code: company?.code ?? "",
        description: company?.description ?? "",
      });
    }
  }, [company, open, reset]);

  const submit = (values) => {
    onSubmit({
      name: values.name.trim(),
      code: values.code.trim().toUpperCase(),
      description: values.description.trim() || undefined,
    });
  };

  return (
    <FormModal
      open={open}
      onClose={onClose}
      title={t(company ? "form.editTitle" : "form.createTitle")}
      description={t(
        company ? "form.editDescription" : "form.createDescription",
      )}
      size="md"
      formId={formId}
      onCancel={onClose}
      submitLabel={t(company ? "actions.saveChanges" : "actions.create")}
      loading={loading}
    >
      <form id={formId} onSubmit={handleSubmit(submit)} className="space-y-5">
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-bander-text-primary">
            {t("fields.name")}
          </span>
          <input
            {...register("name")}
            maxLength={120}
            className="h-11 w-full rounded-xl border border-bander-border bg-bander-card-bg px-3 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && (
            <span className="text-sm text-destructive">
              {t(errors.name.message)}
            </span>
          )}
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-bander-text-primary">{t("fields.code")}</span>
          <input {...register("code")} maxLength={24} className="h-11 w-full rounded-xl border border-bander-border bg-bander-card-bg px-3 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10" aria-invalid={Boolean(errors.code)} />
          {errors.code && <span className="text-sm text-destructive">{t(errors.code.message)}</span>}
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-bander-text-primary">
            {t("fields.description")}
          </span>
          <textarea
            {...register("description")}
            maxLength={1000}
            rows={5}
            className="w-full rounded-xl border border-bander-border bg-bander-card-bg px-3 py-2 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
          />
          {errors.description && (
            <span className="text-sm text-destructive">
              {t(errors.description.message)}
            </span>
          )}
        </label>
      </form>
    </FormModal>
  );
}
