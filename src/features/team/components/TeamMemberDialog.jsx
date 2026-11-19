import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { FormModal } from "@/shared/components/ui/formModal";
import { ImageUpload } from "@/shared/components/ui/imageUpload";
import { LanguageTabs } from "@/shared/components/toolbar";
import { Switch } from "@/shared/components/ui/switch";
import { createTeamSchema, teamDefaultValues } from "../schemas/teamSchema";
import { useUploadMemberImage } from "../hooks/useTeam";

const LANGUAGES = ["ar", "en"];
const imageUrl = (member) =>
  member?.image || member?.imageMedia?.url || member?.media?.url || "";
const localizedFields = ["name", "jobTitle", "company", "bio"];
const createReviewState = () =>
  Object.fromEntries(
    localizedFields.map((field) => [field, { ar: false, en: false }]),
  );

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

export function TeamMemberDialog({
  open,
  member,
  nextOrder,
  onClose,
  onSave,
  saving,
}) {
  const { t } = useTranslation(["team", "common"]);
  const [language, setLanguage] = useState("ar");
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadedMedia, setUploadedMedia] = useState(null);
  const [uploadError, setUploadError] = useState("");
  const upload = useUploadMemberImage();
  const [localizedReview] = useState(() => ({
    initialValues: member
      ? {
          name: member.name,
          jobTitle: member.jobTitle,
          company: member.company,
          bio: member.bio,
        }
      : teamDefaultValues,
    reviewed: createReviewState(),
  }));
  const form = useForm({
    resolver: zodResolver(
      createTeamSchema({
        getInitialValues: () => localizedReview.initialValues,
        getReviewed: () => localizedReview.reviewed,
      }),
    ),
    defaultValues: member
      ? {
          name: member.name,
          jobTitle: member.jobTitle,
          company: member.company,
          bio: member.bio,
          order: member.order,
          isActive: member.isActive,
        }
      : { ...teamDefaultValues, order: nextOrder },
  });
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    setValue,
    control,
    formState: { errors },
  } = form;
  const active = useWatch({ control, name: "isActive" });

  const preview = useMemo(
    () =>
      selectedFile
        ? URL.createObjectURL(selectedFile)
        : uploadedMedia?.url || imageUrl(member),
    [selectedFile, uploadedMedia, member],
  );
  useEffect(
    () => () => {
      if (selectedFile && preview?.startsWith("blob:"))
        URL.revokeObjectURL(preview);
    },
    [selectedFile, preview],
  );

  const uploadImage = async (file = selectedFile) => {
    if (!file) return uploadedMedia;
    try {
      const media = await upload.mutateAsync(file);
      setUploadedMedia(media);
      setSelectedFile(null);
      setUploadError("");
      return media;
    } catch {
      setUploadError(t("form.uploadFailed"));
      return null;
    }
  };
  const chooseImage = (file) => {
    clearErrors("image");
    setUploadError("");
    if (!file) {
      setSelectedFile(null);
      setUploadedMedia(null);
      return;
    }
    if (
      !file.type.match(/^image\/(jpeg|png|webp)$/) ||
      file.size > 5 * 1024 * 1024
    ) {
      setUploadError(t("form.invalidImage"));
      return;
    }
    setSelectedFile(file);
    setUploadedMedia(null);
    void uploadImage(file);
  };
  const firstErrorLanguage = (formErrors) =>
    LANGUAGES.find((lang) =>
      localizedFields.some(
        (field) => formErrors?.[field]?.[lang],
      ),
    ) || "ar";
  const registerLocalizedField = (field, lang) => {
    const registration = register(`${field}.${lang}`);
    return {
      ...registration,
      onFocus: (event) => {
        localizedReview.reviewed[field][lang] = true;
        clearErrors(`${field}.${lang}`);
        registration.onFocus?.(event);
      },
      onChange: (event) => {
        localizedReview.reviewed[field][lang] = true;
        registration.onChange(event);
      },
    };
  };
  const submit = async (data) => {
    let image = uploadedMedia;
    if (selectedFile) image = await uploadImage();
    if (selectedFile && !image) return;
    if (!member && !image) {
      setError("image", { message: "team:validation.imageRequired" });
      return;
    }
    const payload = { ...data };
    if (image?.id) payload.mediaId = image.id;
    if (member) {
      const changed = Object.fromEntries(
        Object.entries(payload).filter(
          ([key, value]) =>
            JSON.stringify(value) !== JSON.stringify(member[key]),
        ),
      );
      if (image?.id) changed.mediaId = image.id;
      if (Object.keys(changed).length === 0) {
        onClose();
        return;
      }
      await onSave({ id: member._id || member.id, payload: changed });
    } else await onSave(payload);
  };
  const tabError = (lang) =>
    localizedFields.some(
      (field) => errors?.[field]?.[lang],
    );
  const errorMessage = (error) =>
    error?.message ? t(error.message, { max: error.maximum ?? 200 }) : null;

  return (
    <FormModal
      open={open}
      onClose={onClose}
      onOpenChange={(value) => !value && onClose()}
      title={t(member ? "dialog.editTitle" : "dialog.addTitle")}
      description={t("dialog.description")}
      size="xl"
      formId="team-member-form"
      loading={saving || upload.isPending}
      loadingLabel={t("form.saving")}
      submitLabel={t(member ? "form.saveChanges" : "form.saveMember")}
      onCancel={onClose}
    >
      <form
        id="team-member-form"
        className="space-y-6"
        onSubmit={handleSubmit(submit, (invalid) =>
          setLanguage(firstErrorLanguage(invalid)),
        )}
      >
        <div>
          {!member && <p className="mb-2 text-sm font-semibold">{t("form.selectImage")}<span className="ms-1 text-destructive" aria-hidden="true">*</span></p>}
        <ImageUpload
          value={preview}
          onChange={chooseImage}
          uploading={upload.isPending}
          error={uploadError || errorMessage(errors.image)}
          onRetry={selectedFile ? uploadImage : undefined}
          disabled={saving}
        />
        </div>
        <LanguageTabs
          value={language}
          onChange={setLanguage}
          ariaLabel={t("form.name")}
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
          <div
            key={lang}
            hidden={language !== lang}
            className="grid gap-4 sm:grid-cols-2"
          >
            <Field
              label={t("form.name")}
              required
              error={errorMessage(errors.name?.[lang])}
              {...registerLocalizedField("name", lang)}
            />
            <Field
              label={t("form.jobTitle")}
              required
              error={errorMessage(errors.jobTitle?.[lang])}
              {...registerLocalizedField("jobTitle", lang)}
            />
            <Field
              label={t("form.company")}
              required
              error={errorMessage(errors.company?.[lang])}
              {...registerLocalizedField("company", lang)}
            />
            <Field
              label={t("form.bio")}
              required
              textarea
              error={errorMessage(errors.bio?.[lang])}
              {...registerLocalizedField("bio", lang)}
            />
          </div>
        ))}
        <div className="grid gap-4 rounded-xl bg-muted p-4 sm:grid-cols-2">
          <Field
            label={t("form.order")}
            required
            type="number"
            min="1"
            max="500"
            error={errorMessage(errors.order)}
            {...register("order")}
          />
          <div className="flex items-center justify-between self-end rounded-xl border bg-background px-3 py-2.5">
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
