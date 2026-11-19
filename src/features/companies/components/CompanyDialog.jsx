import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/components/ui/button";
import { FormModal } from "@/shared/components/ui/formModal";
import { ImageUpload } from "@/shared/components/ui/imageUpload";
import { LanguageTabs } from "@/shared/components/toolbar";
import { Switch } from "@/shared/components/ui/switch";
import {
  companyDefaultValues,
  createCompanySchema,
} from "../schemas/companySchema";

const LANGUAGES = ["ar", "en"];
const localizedFields = ["title", "subtitle", "description"];
const imageUrl = (company, type) =>
  company?.[type] || company?.[`${type}Media`]?.url || "";
const reviewState = (values) => ({
  title: { ar: false, en: false },
  subtitle: { ar: false, en: false },
  description: { ar: false, en: false },
  services: (values.services || []).map(() => ({
    title: { ar: false, en: false },
  })),
});
const defaultService = { title: { ar: "", en: "" } };

function useImagePreview(file, fallback) {
  const preview = useMemo(
    () => (file ? URL.createObjectURL(file) : fallback),
    [file, fallback],
  );
  useEffect(
    () => () => {
      if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);
    },
    [preview],
  );
  return preview;
}

function Field({ label, error, required = false, textarea = false, ...props }) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <label className="block space-y-1.5 text-sm font-semibold text-foreground">
      <span>{label}{required && <span className="ms-1 text-destructive" aria-hidden="true">*</span>}</span>
      <Tag
        {...props}
        className={`w-full rounded-xl border bg-background px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10 ${textarea ? "min-h-28 resize-y" : "h-11"} ${error ? "border-destructive" : "border-border"}`}
      />
      {error && (
        <span className="block text-xs font-normal text-destructive">
          {error}
        </span>
      )}
    </label>
  );
}

export function CompanyDialog({
  open,
  company,
  nextOrder,
  onClose,
  onSave,
  saving,
}) {
  const { t } = useTranslation(["companies", "common"]);
  const [language, setLanguage] = useState("ar");
  const [logoFile, setLogoFile] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [localizedReview] = useState(() => {
    const initialValues = company
      ? {
          title: company.title,
          subtitle: company.subtitle,
          description: company.description,
          services: company.services || [],
          contact: company.contact || "",
          order: company.order,
          isActive: company.isActive,
        }
      : { ...companyDefaultValues, order: nextOrder };
    return {
      initialValues,
      reviewValues: JSON.parse(JSON.stringify(initialValues)),
      reviewed: reviewState(initialValues),
    };
  });
  const initialValues = localizedReview.initialValues;
  const form = useForm({
    resolver: zodResolver(
      createCompanySchema({
        getInitialValues: () => localizedReview.reviewValues,
        getReviewed: () => localizedReview.reviewed,
      }),
    ),
    defaultValues: initialValues,
  });
  const {
    register,
    handleSubmit,
    control,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = form;
  const { fields, append, remove } = useFieldArray({
    control,
    name: "services",
  });
  const active = useWatch({ control, name: "isActive" });
  const logoPreview = useImagePreview(logoFile, imageUrl(company, "logo"));
  const companyImagePreview = useImagePreview(
    imageFile,
    imageUrl(company, "image"),
  );
  const errorMessage = (error) =>
    error?.message ? t(error.message, { max: error.maximum ?? 200 }) : null;
  const markReviewed = (field, lang, serviceIndex) => {
    if (serviceIndex === undefined)
      localizedReview.reviewed[field][lang] = true;
    else {
      localizedReview.reviewed.services[serviceIndex] ??= {
        title: { ar: false, en: false },
      };
      localizedReview.reviewed.services[serviceIndex].title[lang] = true;
    }
  };
  const localizedRegister = (field, lang, serviceIndex) => {
    const name =
      serviceIndex === undefined
        ? `${field}.${lang}`
        : `services.${serviceIndex}.title.${lang}`;
    const registration = register(name);
    return {
      ...registration,
      onFocus: (event) => {
        markReviewed(field, lang, serviceIndex);
        clearErrors(name);
        registration.onFocus?.(event);
      },
      onChange: (event) => {
        markReviewed(field, lang, serviceIndex);
        registration.onChange(event);
      },
    };
  };
  const firstErrorLanguage = (invalid) =>
    LANGUAGES.find(
      (lang) =>
        localizedFields.some((field) => invalid?.[field]?.[lang]) ||
        invalid?.services?.some((service) => service?.title?.[lang]),
    ) || "ar";
  const tabError = (lang) =>
    localizedFields.some((field) => errors?.[field]?.[lang]) ||
    errors.services?.some((service) => service?.title?.[lang]);
  const chooseImage = (type, file) => {
    clearErrors(type);
    if (!file) return;
    if (
      !file.type.match(/^image\/(jpeg|png|webp)$/) ||
      file.size > 5 * 1024 * 1024
    ) {
      setError(type, { message: "companies:validation.invalidImage" });
      return;
    }
    if (type === "logo") setLogoFile(file);
    else setImageFile(file);
  };
  const submit = async (data) => {
    if (!company && !logoFile)
      setError("logo", { message: "companies:validation.logoRequired" });
    if (!company && !imageFile)
      setError("image", { message: "companies:validation.imageRequired" });
    if (!company && (!logoFile || !imageFile)) return;
    const payload = new FormData();
    const fieldsToSend = [
      "title",
      "subtitle",
      "description",
      "services",
      "contact",
      "order",
      "isActive",
    ];
    fieldsToSend.forEach((field) => {
      if (
        !company ||
        JSON.stringify(data[field]) !== JSON.stringify(initialValues[field])
      )
        payload.append(
          field,
          typeof data[field] === "object"
            ? JSON.stringify(data[field])
            : String(data[field]),
        );
    });
    if (logoFile) payload.append("logo", logoFile);
    if (imageFile) payload.append("image", imageFile);
    if (company && [...payload.keys()].length === 0) {
      onClose();
      return;
    }
    await onSave(
      company ? { id: company._id || company.id, payload } : payload,
    );
  };
  return (
    <FormModal
      open={open}
      onClose={onClose}
      onOpenChange={(value) => !value && onClose()}
      title={t(company ? "dialog.editTitle" : "dialog.addTitle")}
      description={t("dialog.description")}
      size="xl"
      formId="company-form"
      loading={saving}
      loadingLabel={t("form.saving")}
      submitLabel={t(company ? "form.saveChanges" : "form.saveCompany")}
      onCancel={onClose}
    >
      <form
        id="company-form"
        className="space-y-6"
        onSubmit={handleSubmit(submit, (invalid) =>
          setLanguage(firstErrorLanguage(invalid)),
        )}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-semibold">{t("form.logo")}{!company && <span className="ms-1 text-destructive" aria-hidden="true">*</span>}</p>
            <ImageUpload
              value={logoPreview}
              onChange={(file) => chooseImage("logo", file)}
              error={errorMessage(errors.logo)}
              disabled={saving}
              translationNamespace="companies"
            />
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold">{t("form.image")}{!company && <span className="ms-1 text-destructive" aria-hidden="true">*</span>}</p>
            <ImageUpload
              value={companyImagePreview}
              onChange={(file) => chooseImage("image", file)}
              error={errorMessage(errors.image)}
              disabled={saving}
              translationNamespace="companies"
            />
          </div>
        </div>
        <LanguageTabs
          value={language}
          onChange={setLanguage}
          ariaLabel={t("form.title")}
          items={LANGUAGES.map((lang) => ({
            id: lang,
            label: t(`languages.${lang === "ar" ? "arabic" : "english"}`),
            badge: tabError(lang) ? (
              <span
                className="size-2 rounded-full bg-destructive"
                aria-label={t("validation.required")}
              />
            ) : null,
          }))}
        />
        {LANGUAGES.map((lang) => (
          <div key={lang} hidden={language !== lang} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label={t("form.title")}
                required
                error={errorMessage(errors.title?.[lang])}
                {...localizedRegister("title", lang)}
              />
              <Field
                label={t("form.subtitle")}
                required
                error={errorMessage(errors.subtitle?.[lang])}
                {...localizedRegister("subtitle", lang)}
              />
            </div>
            <Field
              label={t("form.description")}
              required
              textarea
              error={errorMessage(errors.description?.[lang])}
              {...localizedRegister("description", lang)}
            />
            <div className="space-y-3 rounded-xl border p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">
                  {t("form.services")}
                </span>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    append(defaultService);
                    localizedReview.reviewed.services.push({
                      title: { ar: false, en: false },
                    });
                    localizedReview.reviewValues.services.push(defaultService);
                  }}
                >
                  <Plus />
                  {t("form.addService")}
                </Button>
              </div>
              {fields.map((item, index) => (
                <div key={item.id} className="flex gap-2">
                  <div className="min-w-0 flex-1">
                    <Field
                      label={`${t("form.serviceTitle")} ${index + 1}`}
                      required
                      error={errorMessage(
                        errors.services?.[index]?.title?.[lang],
                      )}
                      {...localizedRegister("services", lang, index)}
                    />
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="mt-7 text-destructive"
                    onClick={() => {
                      remove(index);
                      localizedReview.reviewed.services.splice(index, 1);
                      localizedReview.reviewValues.services.splice(index, 1);
                    }}
                    aria-label={t("form.removeService")}
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="grid gap-4 rounded-xl bg-muted p-4 sm:grid-cols-2">
          <Field
            label={t("form.contact")}
            required
            type="url"
            dir="ltr"
            error={errorMessage(errors.contact)}
            {...register("contact")}
          />
          <Field
            label={t("form.order")}
            required
            type="number"
            min="1"
            max="500"
            error={errorMessage(errors.order)}
            {...register("order")}
          />
          <div className="flex items-center justify-between self-end rounded-xl border bg-background px-3 py-2.5 sm:col-span-2">
            <span className="text-sm font-semibold">{t("form.active")}</span>
            <Switch
              checked={active}
              onCheckedChange={(checked) =>
                setValue("isActive", checked, { shouldDirty: true })
              }
            />
          </div>
        </div>
      </form>
    </FormModal>
  );
}
