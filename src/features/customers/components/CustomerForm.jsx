import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";

import { Button } from "@/shared/components/ui/button";
import { FormModal } from "@/shared/components/ui/formModal";
import { LabeledSelect } from "@/shared/components/ui/labeledSelect";
import { SelectItem } from "@/shared/components/ui/select";
import { showErrorToast } from "@/shared/lib/showErrorToast";
import { customerRepository } from "../api/customerRepository";

const formSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "validation.name")
      .max(150, "validation.nameMax"),
    phone: z
      .string()
      .trim()
      .max(40, "validation.phone")
      .refine(
        (value) =>
          !value ||
          (value.replace(/\D/g, "").length >= 7 &&
            value.replace(/\D/g, "").length <= 15),
        "validation.phone",
      ),
    email: z
      .string()
      .trim()
      .refine(
        (value) => !value || z.email().safeParse(value).success,
        "validation.email",
      ),
    companies: z.array(z.string()).min(1, "validation.company"),
    status: z.enum(["lead", "customer", "inactive"]),
  })
  .refine((data) => data.phone || data.email, {
    path: ["phone"],
    message: "validation.contact",
  });

export function CustomerForm({ customer, companies, open, onClose }) {
  const { t } = useTranslation("customers");
  const queryClient = useQueryClient();
  const [duplicates, setDuplicates] = useState(null);
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      companies: [],
      status: "lead",
    },
  });
  useEffect(() => {
    if (open)
      reset({
        name: customer?.name || customer?.fullName || "",
        phone: customer?.phones?.[0] || customer?.phone || "",
        email: customer?.email || "",
        companies: customer?.companies?.length
          ? customer.companies.map((item) => item?._id || item?.id || item)
          : customer?.companyId
            ? [customer.companyId]
            : [],
        status: customer?.status || "lead",
      });
  }, [open, customer, reset]);
  const mutation = useMutation({
    mutationFn: (body) =>
      customer
        ? customerRepository.update({ id: customer.id || customer._id, body })
        : customerRepository.create(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
      setDuplicates(null);
      onClose();
    },
    onError: (error) => {
      if (error.response?.data?.code === "DUPLICATE_CUSTOMER")
        setDuplicates(error.response.data.errors || []);
      else showErrorToast(error, t);
    },
  });
  const submit = (values, allowDuplicate = false) => {
    const phones = values.phone
      ? [values.phone, ...(customer?.phones?.slice(1) || [])]
      : customer?.phones?.slice(1) || [];
    mutation.mutate({
      name: values.name,
      phones,
      email: values.email || "",
      ...(customer ? {} : { companies: values.companies }),
      status: values.status,
      allowDuplicate,
    });
  };
  return (
    <FormModal
      open={open}
      onClose={() => {
        if (!mutation.isPending) onClose();
      }}
      title={t(customer ? "edit" : "create")}
      formId="customer-form"
      loading={mutation.isPending}
    >
      <form
        id="customer-form"
        onSubmit={handleSubmit((values) => submit(values))}
        className="grid gap-4 sm:grid-cols-2"
      >
        {["name", "phone", "email"].map((field) => (
          <label
            key={field}
            className={`block text-sm font-semibold ${field === "name" ? "sm:col-span-2" : ""}`}
          >
            {t(`fields.${field}`)}
            <input
              {...register(field)}
              type={
                field === "email" ? "email" : field === "phone" ? "tel" : "text"
              }
              disabled={mutation.isPending}
              aria-invalid={Boolean(errors[field])}
              className="mt-1 h-11 w-full rounded-xl border bg-background px-3"
            />
            {errors[field] && (
              <span className="text-destructive">
                {t(errors[field].message)}
              </span>
            )}
          </label>
        ))}
        {!customer && (
          <fieldset
            className="space-y-2 sm:col-span-2"
            disabled={mutation.isPending}
          >
            <legend className="text-sm font-semibold">
              {t("fields.company")}
            </legend>
            <p className="text-xs text-muted-foreground">
              {t("selectCompaniesHint")}
            </p>
            <div className="grid max-h-32 gap-2 overflow-y-auto rounded-xl border p-3 sm:grid-cols-2">
              {companies.map((item) => (
                <label
                  key={item.id || item._id}
                  className="flex items-center gap-2 text-sm"
                >
                  <input
                    type="checkbox"
                    value={item.id || item._id}
                    {...register("companies")}
                  />
                  <span>{item.name}</span>
                </label>
              ))}
              {!companies.length && (
                <p className="text-sm text-muted-foreground">
                  {t("noCompanies")}
                </p>
              )}
            </div>
            {errors.companies && (
              <span className="text-destructive">
                {t(errors.companies.message)}
              </span>
            )}
          </fieldset>
        )}
        {customer && (
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <LabeledSelect
                label={t("fields.status")}
                value={field.value}
                onValueChange={field.onChange}
                onBlur={field.onBlur}
                disabled={mutation.isPending}
              >
                {["lead", "customer", "inactive"].map((status) => (
                  <SelectItem key={status} value={status}>
                    {t(`status.${status}`)}
                  </SelectItem>
                ))}
              </LabeledSelect>
            )}
          />
        )}
        {duplicates && (
          <div className="space-y-2 rounded-xl border border-amber-500 p-3 text-sm sm:col-span-2">
            <p>{t("duplicateWarning")}</p>
            {duplicates.map((item) => (
              <p key={item._id}>{item.name || item.fullName}</p>
            ))}
            <Button
              type="button"
              variant="outline"
              disabled={mutation.isPending}
              onClick={handleSubmit((values) => submit(values, true))}
            >
              {t("continueDuplicate")}
            </Button>
          </div>
        )}
      </form>
    </FormModal>
  );
}
