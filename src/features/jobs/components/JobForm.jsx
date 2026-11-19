import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { LoaderCircle } from "lucide-react";

import { PageHeader } from "@/shared/components/layout/PageHeader";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/shared/components/ui/breadcrumb";
import { Button } from "@/shared/components/ui/button";
import { ConfirmDialog } from "@/shared/components/ui/confirmDialog";

import { JOB_LANGUAGES, JOB_LOCALIZED_FIELDS } from "../constants/jobForm";
import { useJobForm } from "../hooks/useJobForm";
import { useUnsavedChangesGuard } from "../hooks/useUnsavedChangesGuard";
import { JobBasicInfo } from "./form/JobBasicInfo";
import { JobDetails } from "./form/JobDetails";
import { JobFormActions } from "./form/JobFormActions";
import { JobPublishing } from "./form/JobPublishing";

const localizedFields = JOB_LOCALIZED_FIELDS.map(({ name }) => name);

export function JobForm({
  mode,
  job,
  companies = [],
  saving,
  onSave,
  onDelete,
  deleting,
}) {
  const isCreate = mode === "create";
  const { t, i18n } = useTranslation(["jobs", "common"]);
  const [activeLanguage, setActiveLanguage] = useState("ar");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const { form, registerLocalizedField, submit } = useJobForm({
    job,
    isCreate,
    onSave,
    onCreated: (target) => navigation.navigateSafely(target),
  });
  const { handleSubmit, setFocus, formState: { isDirty } } = form;
  const navigation = useUnsavedChangesGuard(isDirty);
  const [invalidField, setInvalidField] = useState(null);
  const getErrorMessage = (error) =>
    error?.message ? t(error.message, { max: error.maximum ?? 200 }) : null;
  const heading = isCreate
    ? t("newJob")
    : job?.title?.[i18n.resolvedLanguage?.startsWith("en") ? "en" : "ar"] ||
      job?.title?.ar;
  const findFirstError = (errors, path = []) => {
    if (!errors || typeof errors !== "object") return null;
    if (errors.message) return path.join(".");
    for (const [key, value] of Object.entries(errors)) {
      const result = findFirstError(value, [...path, key]);
      if (result) return result;
    }
    return null;
  };
  const selectErrorLanguage = (errors) => {
    const language = JOB_LANGUAGES.find((candidate) =>
      localizedFields.some((field) => errors?.[field]?.[candidate]) ||
      errors?.responsibilities?.[candidate] ||
      errors?.requirements?.[candidate],
    );
    if (language) setActiveLanguage(language);
    setInvalidField(findFirstError(errors));
  };
  useEffect(() => {
    if (!invalidField) return undefined;
    const frame = requestAnimationFrame(() => {
      setFocus(invalidField, { shouldSelect: false });
    });
    return () => cancelAnimationFrame(frame);
  }, [activeLanguage, invalidField, setFocus]);
  const deleteJob = async () => {
    try {
      await onDelete();
      navigation.navigateSafely("/jobs");
    } catch {
      // The mutation presents the localized API error; keep the dialog/form intact.
    }
  };

  return (
    <section className="space-y-6">
      <PageHeader
        breadcrumb={
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/jobs">{t("title")}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{heading}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        title={heading}
        description={t(isCreate ? "newDescription" : "editDescription")}
        descriptionClassName="mt-2 max-w-none leading-normal"
        actions={
          !isCreate && (
            <Button
              variant="destructive"
              onClick={() => setConfirmDelete(true)}
              disabled={deleting}
            >
              {deleting && <LoaderCircle className="animate-spin" />}
              {t("delete.confirm")}
            </Button>
          )
        }
      />
      <form
        noValidate
        onSubmit={handleSubmit(submit, selectErrorLanguage)}
        className="space-y-6"
      >
        <JobBasicInfo
          companies={companies}
          form={form}
          activeLanguage={activeLanguage}
          onLanguageChange={setActiveLanguage}
          registerLocalizedField={registerLocalizedField}
          getErrorMessage={getErrorMessage}
          t={t}
        />
        <JobDetails form={form} t={t} />
        <JobPublishing form={form} t={t} />
        <JobFormActions saving={saving} t={t} />
      </form>
      <ConfirmDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title={t("delete.title")}
        description={t("delete.description", { name: heading })}
        confirmLabel={t("delete.confirm")}
        onConfirm={deleteJob}
        loading={deleting}
      />
      <ConfirmDialog
        open={navigation.blocker.state === "blocked"}
        onOpenChange={(open) => !open && navigation.blocker.reset?.()}
        title={t("leave.title")}
        description={t("leave.description")}
        confirmLabel={t("leave.confirm")}
        onConfirm={() => navigation.blocker.proceed?.()}
        variant="default"
      />
    </section>
  );
}
