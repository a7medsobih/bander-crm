import "@fancyapps/ui/dist/fancybox/fancybox.css";
import { Fancybox } from "@fancyapps/ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Plus, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Link, useBlocker, useNavigate } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/shared/components/ui/breadcrumb";
import { ConfirmDialog } from "@/shared/components/ui/confirmDialog";
import { ImageUpload } from "@/shared/components/ui/imageUpload";
import { LanguageTabs } from "@/shared/components/toolbar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { createNewsSchema, newsDefaultValues } from "../schemas/newsSchema";

const languages = ["ar", "en"];
const fields = ["title", "subtitle", "content", "category"];
const validImage = (file) =>
  file?.type.match(/^image\/(jpeg|png|webp)$/) && file.size <= 5 * 1024 * 1024;
const coverUrl = (news) => news?.coverImage || news?.coverMedia?.url || "";
const mediaId = (galleryItem) =>
  galleryItem?.media?._id || galleryItem?.media?.id || galleryItem?.media || "";
const galleryUrl = (galleryItem) =>
  galleryItem?.url || galleryItem?.media?.url || "";
const inputDate = (value) =>
  value ? new Date(value).toISOString().slice(0, 16) : "";
const initialFormValues = (news) =>
  news
    ? {
        title: news.title || { ar: "", en: "" },
        subtitle: news.subtitle || { ar: "", en: "" },
        content: news.content || { ar: "", en: "" },
        category: news.category || { ar: "", en: "" },
        seo: {
          metaTitle: news.seo?.metaTitle || { ar: "", en: "" },
          metaDescription: news.seo?.metaDescription || { ar: "", en: "" },
        },
        publishedAt: inputDate(news.publishedAt),
        status: news.status || "draft",
      }
    : newsDefaultValues;
function Field({ label, error, required = false, textarea, ...props }) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <label className="block space-y-1.5 text-sm font-semibold">
      <span>{label}{required && <span className="ms-1 text-destructive" aria-hidden="true">*</span>}</span>
      <Tag
        {...props}
        className={`w-full rounded-xl border bg-background px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10 ${textarea ? "min-h-36 resize-y" : "h-11"} ${error ? "border-destructive" : "border-border"}`}
      />
      {error && (
        <span className="block text-xs font-normal text-destructive">
          {error}
        </span>
      )}
    </label>
  );
}

export function NewsForm({
  mode,
  news,
  saving,
  onSave,
  onDelete,
  deleting,
  onStatusChange,
  statusSaving,
}) {
  const isCreate = mode === "create";
  const isEdit = !isCreate;
  const { t } = useTranslation(["news", "common"]);
  const navigate = useNavigate();
  const [language, setLanguage] = useState("ar");
  const [createStatus, setCreateStatus] = useState(news?.status || "draft");
  const [coverFile, setCoverFile] = useState(null);
  const [newGallery, setNewGallery] = useState([]);
  const [removedGallery, setRemovedGallery] = useState([]);
  const [galleryError, setGalleryError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [allowNavigation, setAllowNavigation] = useState(false);
  const [navigationTarget, setNavigationTarget] = useState(null);
  const [review, setReview] = useState(() => {
    const values = initialFormValues(news);
    return {
      initial: JSON.parse(JSON.stringify(values)),
      reviewed: Object.fromEntries(
        fields.map((field) => [field, { ar: false, en: false }]),
      ),
    };
  });
  const form = useForm({
    resolver: zodResolver(
      createNewsSchema({
        getInitialValues: () => review.initial,
        getReviewed: () => review.reviewed,
      }),
    ),
    defaultValues: review.initial,
  });
  const {
    register,
    handleSubmit,
    clearErrors,
    setError,
    reset,
    formState: { errors },
  } = form;
  const hasUnsavedChanges =
    form.formState.isDirty ||
    Boolean(coverFile) ||
    newGallery.length > 0 ||
    removedGallery.length > 0 ||
    (isCreate && createStatus !== "draft");
  const blocker = useBlocker(
    () => hasUnsavedChanges && !allowNavigation,
  );
  useEffect(() => {
    if (!hasUnsavedChanges) return undefined;
    const beforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
  }, [hasUnsavedChanges]);
  useEffect(() => {
    if (allowNavigation && navigationTarget) navigate(navigationTarget, { replace: true });
  }, [allowNavigation, navigate, navigationTarget]);
  const visibleExisting = (news?.gallery || []).filter(
    (item) => !removedGallery.includes(mediaId(item)),
  );
  const totalGallery = visibleExisting.length + newGallery.length;
  const coverPreview = useMemo(
    () => (coverFile ? URL.createObjectURL(coverFile) : coverUrl(news)),
    [coverFile, news],
  );
  useEffect(
    () => () => {
      if (coverPreview?.startsWith("blob:")) URL.revokeObjectURL(coverPreview);
    },
    [coverPreview],
  );
  useEffect(() => {
    Fancybox.bind("[data-fancybox='news-gallery']", {});
    return () => Fancybox.unbind("[data-fancybox='news-gallery']");
  }, [visibleExisting, newGallery]);
  const errorText = (error) =>
    error?.message ? t(error.message, { max: error.maximum ?? 200 }) : null;
  const localizedRegister = (field, lang) => {
    const name = field.startsWith("seo.")
      ? `${field}.${lang}`
      : `${field}.${lang}`;
    const registered = register(name);
    return {
      ...registered,
      onFocus: (event) => {
        if (fields.includes(field)) review.reviewed[field][lang] = true;
        clearErrors(name);
        registered.onFocus?.(event);
      },
      onChange: (event) => {
        if (fields.includes(field)) review.reviewed[field][lang] = true;
        registered.onChange(event);
      },
    };
  };
  const firstErrorLanguage = (invalid) =>
    languages.find(
      (lang) =>
        fields.some((field) => invalid?.[field]?.[lang]) ||
        invalid?.seo?.metaTitle?.[lang] ||
        invalid?.seo?.metaDescription?.[lang],
    ) || "ar";
  const tabError = (lang) =>
    fields.some((field) => errors?.[field]?.[lang]) ||
    errors?.seo?.metaTitle?.[lang] ||
    errors?.seo?.metaDescription?.[lang];
  const chooseCover = (file) => {
    clearErrors("cover");
    if (!validImage(file))
      return setError("cover", { message: "news:validation.image" });
    setCoverFile(file);
  };
  const addGallery = (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    if (files.some((file) => !validImage(file)))
      return setGalleryError(t("validation.image"));
    if (totalGallery + files.length > 10)
      return setGalleryError(t("validation.gallery"));
    setGalleryError("");
    setNewGallery((current) => [...current, ...files]);
  };
  const submit = async (data) => {
    if (isCreate && !coverFile) {
      setError("cover", { message: "news:validation.cover" });
      return;
    }
    const payload = new FormData();
    const values = {
      ...data,
      publishedAt: data.publishedAt
        ? new Date(data.publishedAt).toISOString()
        : "",
    };
    const changed = (key) =>
      isCreate ||
      JSON.stringify(values[key]) !== JSON.stringify(review.initial[key]);
    ["title", "subtitle", "content", "category", "publishedAt"].forEach(
      (key) => {
        if (changed(key) && (key !== "publishedAt" || values[key]))
          payload.append(
            key,
            typeof values[key] === "object"
              ? JSON.stringify(values[key])
              : values[key],
          );
      },
    );
    const hasSeo = Object.values(values.seo).some((localized) =>
      Object.values(localized).some(Boolean),
    );
    if (changed("seo") && (hasSeo || isEdit))
      payload.append("seo", JSON.stringify(values.seo));
    if (isCreate) payload.append("status", createStatus);
    if (coverFile) payload.append("coverImage", coverFile);
    newGallery.forEach((file) => payload.append("gallery", file));
    if (removedGallery.length)
      payload.append("removeGallery", JSON.stringify(removedGallery));
    if (isEdit && [...payload.keys()].length === 0) return;
    try {
      const saved = await onSave(payload);
      const nextValues = initialFormValues(saved || { ...news, ...data });
      setReview((current) => ({
        ...current,
        initial: JSON.parse(JSON.stringify(nextValues)),
      }));
      reset(nextValues);
      setCoverFile(null);
      setNewGallery([]);
      setRemovedGallery([]);
      const savedId = saved?._id || saved?.id;
      if (isCreate && savedId) {
        setAllowNavigation(true);
        setNavigationTarget(`/news/${savedId}`);
      }
    } catch {
      // The mutation displays the localized API error toast; avoid an unhandled promise.
    }
  };
  const leaveWithoutSaving = () => {
    blocker.proceed?.();
  };
  const cancelLeave = () => {
    blocker.reset?.();
  };
  const deleteNews = async () => {
    try {
      await onDelete();
      setAllowNavigation(true);
      setNavigationTarget("/news");
    } catch {
      setAllowNavigation(false);
    }
  };
  const heading = isEdit ? news?.title?.ar || news?.title?.en : t("newNews");
  return (
    <section className="space-y-6">
      <PageHeader
        breadcrumb={<Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/news">{t("title")}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{heading}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>}
        title={heading}
        description={t(news ? "editDescription" : "newDescription")}
        descriptionClassName="mt-2 max-w-none leading-normal"
        actions={<div className="flex gap-2">
              {isEdit && (
              <Button
                variant="destructive"
                onClick={() => setConfirmDelete(true)}
                disabled={deleting}
              >
                {deleting && <LoaderCircle className="animate-spin" />}
                {t("delete.confirm")}
              </Button>
            )}
          </div>}
      />
      <form
        id="news-form"
        onSubmit={handleSubmit(submit, (invalid) =>
          setLanguage(firstErrorLanguage(invalid)),
        )}
        className="space-y-6"
      >
        <div className="rounded-2xl border bg-card p-6 shadow-soft space-y-6">
          <h3 className="text-lg font-bold">{t("sections.content")}</h3>
          <LanguageTabs
            value={language}
            onChange={setLanguage}
            ariaLabel={t("sections.content")}
            items={languages.map((lang) => ({
              id: lang,
              label: t(`languages.${lang}`),
              badge: tabError(lang) ? (
                <span
                  className="size-2 rounded-full bg-destructive"
                  aria-label={t("validation.required")}
                />
              ) : null,
            }))}
          />
          {languages.map((lang) => (
            <div key={lang} hidden={language !== lang} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label={t("form.title")}
                  required
                  error={errorText(errors.title?.[lang])}
                  {...localizedRegister("title", lang)}
                />
                <Field
                  label={t("form.subtitle")}
                  required
                  error={errorText(errors.subtitle?.[lang])}
                  {...localizedRegister("subtitle", lang)}
                />
              </div>
              <Field
                label={t("form.category")}
                required
                error={errorText(errors.category?.[lang])}
                {...localizedRegister("category", lang)}
              />
              <Field
                label={t("form.content")}
                required
                textarea
                error={errorText(errors.content?.[lang])}
                {...localizedRegister("content", lang)}
              />
              <div className="rounded-xl bg-muted p-4 space-y-4">
                <p className="font-semibold">{t("sections.seo")}</p>
                <Field
                  label={t("form.metaTitle")}
                  error={errorText(errors.seo?.metaTitle?.[lang])}
                  {...localizedRegister("seo.metaTitle", lang)}
                />
                <Field
                  label={t("form.metaDescription")}
                  textarea
                  error={errorText(errors.seo?.metaDescription?.[lang])}
                  {...localizedRegister("seo.metaDescription", lang)}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border bg-card p-6 shadow-soft space-y-5">
          <h3 className="text-lg font-bold">{t("sections.images")}</h3>
          <div>
            <p className="mb-2 text-sm font-semibold">{t("form.cover")}{isCreate && <span className="ms-1 text-destructive" aria-hidden="true">*</span>}</p>
            <ImageUpload
              value={coverPreview}
              onChange={chooseCover}
              error={errorText(errors.cover)}
              disabled={saving}
              translationNamespace="news"
            />
          </div>
          <div className="space-y-3">
            <div className="flex flex-wrap items-center  gap-3">
              <p className="text-sm font-semibold">
                {t("form.gallery")}{" "}
                <span className="font-normal text-muted-foreground">
                  ({totalGallery}/10)
                </span>
              </p>
              <label>
                <input
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={addGallery}
                  disabled={saving || totalGallery >= 10}
                />
                <span className="inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium hover:bg-muted">
                  <Plus size={16} />
                  {t("form.addImages")}
                </span>
              </label>
            </div>
            {galleryError && (
              <p className="text-sm text-destructive">{galleryError}</p>
            )}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {visibleExisting.map((item) => (
                <div
                  key={mediaId(item)}
                  className="group relative overflow-hidden rounded-xl border"
                >
                  <a
                    data-fancybox="news-gallery"
                    href={galleryUrl(item)}
                    data-caption={heading}
                  >
                    <img
                      src={galleryUrl(item)}
                      alt=""
                      className="aspect-square w-full object-cover"
                    />
                  </a>
                  <Button
                    type="button"
                    size="icon"
                    variant="destructive"
                    className="absolute end-2 top-2 size-8 opacity-0 group-hover:opacity-100"
                    onClick={() =>
                      setRemovedGallery((ids) => [...ids, mediaId(item)])
                    }
                  >
                    <Trash2 size={15} />
                  </Button>
                </div>
              ))}
              {newGallery.map((file, index) => (
                <NewImage
                  key={`${file.name}-${index}`}
                  file={file}
                  heading={heading}
                  onRemove={() =>
                    setNewGallery((files) =>
                      files.filter((_, itemIndex) => itemIndex !== index),
                    )
                  }
                />
              ))}
            </div>
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-6 shadow-soft">
          <h3 className="mb-5 text-lg font-bold">{t("sections.publishing")}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label={t("form.publishedAt")}
              type="datetime-local"
              error={errorText(errors.publishedAt)}
              {...register("publishedAt")}
            />
            <label className="block space-y-1.5 text-sm font-semibold">
              <span>{t("form.status")}</span>
              <Select
                value={isEdit ? news?.status : createStatus}
                onValueChange={(status) =>
                  isEdit ? onStatusChange?.(status) : setCreateStatus(status)
                }
                disabled={statusSaving}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">{t("draft")}</SelectItem>
                  <SelectItem value="published">{t("published")}</SelectItem>
                </SelectContent>
              </Select>
            </label>
          </div>
        </div>
        <div className="sticky bottom-4 z-20 flex flex-wrap items-center justify-end gap-3 rounded-2xl border bg-card/95 p-4 shadow-soft backdrop-blur">
          <Button variant="outline" type="button" asChild>
            <Link to="/news">{t("back")}</Link>
          </Button>
          <Button type="submit" disabled={saving}>
            {saving && <LoaderCircle className="animate-spin" />}
            {t("save")}
          </Button>
        </div>
      </form>
      <ConfirmDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title={t("delete.title")}
        description={t("delete.description", { name: heading })}
        confirmLabel={t("delete.confirm")}
        onConfirm={deleteNews}
        loading={deleting}
      />
      <ConfirmDialog
        open={blocker.state === "blocked"}
        onOpenChange={(open) => !open && cancelLeave()}
        title={t("leave.title")}
        description={t("leave.description")}
        confirmLabel={t("leave.confirm")}
        onConfirm={leaveWithoutSaving}
        variant="default"
      />
    </section>
  );
}
function NewImage({ file, heading, onRemove }) {
  const url = useMemo(() => URL.createObjectURL(file), [file]);
  useEffect(() => () => URL.revokeObjectURL(url), [url]);
  return (
    <div className="group relative overflow-hidden rounded-xl border">
      <a data-fancybox="news-gallery" href={url} data-caption={heading}>
        <img src={url} alt="" className="aspect-square w-full object-cover" />
      </a>
      <Button
        type="button"
        size="icon"
        variant="destructive"
        className="absolute end-2 top-2 size-8 opacity-0 group-hover:opacity-100"
        onClick={onRemove}
      >
        <Trash2 size={15} />
      </Button>
    </div>
  );
}
