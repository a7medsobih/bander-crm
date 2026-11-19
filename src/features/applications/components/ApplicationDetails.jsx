import { Download, ExternalLink, LoaderCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/shared/components/ui/button";
import { Modal } from "@/shared/components/ui/dialog";
import { LabeledSelect } from "@/shared/components/ui/labeledSelect";
import { SelectItem } from "@/shared/components/ui/select";
import { APPLICATION_STATUSES } from "../constants/applicationStatuses";
import { ApplicationStatus } from "./ApplicationStatus";

const localized = (value, language) =>
  value?.[language] || value?.ar || value?.en || "—";
const formatDate = (value, language) =>
  value
    ? new Intl.DateTimeFormat(language === "en" ? "en-GB" : "ar-EG", {
        dateStyle: "full",
        timeStyle: "short",
      }).format(new Date(value))
    : "—";
const hasValue = (value) =>
  value !== undefined && value !== null && value !== "";

function Field({ label, value, ltr = false }) {
  return (
    <div className="space-y-1">
      <dt className="text-xs font-semibold text-muted-foreground">{label}</dt>
      <dd
        className="break-words text-sm font-medium"
        dir={ltr ? "ltr" : undefined}
      >
        {hasValue(value) ? String(value) : "—"}
      </dd>
    </div>
  );
}
function Section({ title, children }) {
  return (
    <section className="space-y-3">
      <h3 className="font-bold">{title}</h3>
      {children}
    </section>
  );
}

export function ApplicationDetails({
  open,
  onClose,
  query,
  updateStatus,
  resumeDownload,
}) {
  const { t, i18n } = useTranslation("applications");
  const application = query.data;
  const language = i18n.resolvedLanguage?.startsWith("en") ? "en" : "ar";
  const applicationId = application?._id || application?.id;
  const changingStatus = updateStatus.isPending;
  const downloadingResume = resumeDownload.isPending;
  const requestStatusChange = (status) => {
    if (status === application.status || changingStatus) return;
    updateStatus.mutate({ applicationId, status });
  };
  const openResume = async () => {
    if (!applicationId || downloadingResume) return;
    const response = await resumeDownload.mutateAsync(applicationId);
    if (response?.url)
      window.open(response.url, "_blank", "noopener,noreferrer");
  };
  const applicantFields = application
    ? [
        { key: "name", value: application.fullName },
        { key: "email", value: application.email, ltr: true },
        { key: "phone", value: application.phone, ltr: true },
        { key: "residence", value: application.residence },
        { key: "linkedin", value: application.linkedin, ltr: true },
        { key: "portfolio", value: application.portfolio, ltr: true },
      ].filter(({ value }) => hasValue(value))
    : [];

  return (
    <>
      <Modal
        open={open}
        onOpenChange={(nextOpen) => !nextOpen && onClose()}
        title={t("details.title")}
        description={application?.fullName || t("details.description")}
        size="xl"
      >
        {query.isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <LoaderCircle className="animate-spin text-primary" size={30} />
          </div>
        ) : query.isError ? (
          <p className="py-8 text-center text-muted-foreground">
            {t("states.detailsError")}
          </p>
        ) : application ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl bg-muted/70 p-4">
              <div>
                <p className="text-xs font-semibold text-muted-foreground">
                  {t("details.currentStatus")}
                </p>
                <div className="mt-2">
                  <ApplicationStatus status={application.status} />
                </div>
              </div>
              <div className="flex w-full items-center gap-2 sm:w-auto">
                <LabeledSelect
                  label={t("details.changeStatus")}
                  className="flex-1 sm:w-56"
                  value={application.status}
                  onValueChange={requestStatusChange}
                  disabled={changingStatus}
                >
                  {APPLICATION_STATUSES.map((status) => (
                    <SelectItem key={status} value={status}>
                      {t(`status.${status}`)}
                    </SelectItem>
                  ))}
                </LabeledSelect>
                {changingStatus && (
                  <LoaderCircle
                    className="mb-2 shrink-0 animate-spin text-primary"
                    size={20}
                  />
                )}
              </div>
            </div>
            <Section title={t("details.applicantInformation")}>
              <dl className="grid gap-4 sm:grid-cols-2">
                {applicantFields.map((field) => (
                  <Field
                    key={field.key}
                    label={t(`details.fields.${field.key}`)}
                    value={field.value}
                    ltr={field.ltr}
                  />
                ))}
              </dl>
              {hasValue(application.coverLetter) && (
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-muted-foreground">
                    {t("details.fields.coverLetter")}
                  </p>
                  <p className="whitespace-pre-wrap rounded-xl border bg-muted/30 p-4 text-sm leading-7">
                    {application.coverLetter}
                  </p>
                </div>
              )}
            </Section>
            <Section title={t("details.jobInformation")}>
              <dl className="grid gap-4 sm:grid-cols-2">
                <Field
                  label={t("details.fields.job")}
                  value={localized(application.job?.title, language)}
                />
                <Field
                  label={t("details.fields.company")}
                  value={localized(application.job?.company?.title, language)}
                />
                {hasValue(application.job?.type) && (
                  <Field
                    label={t("details.fields.jobType")}
                    value={application.job.type}
                  />
                )}
                {hasValue(application.job?.workplace) && (
                  <Field
                    label={t("details.fields.workplace")}
                    value={application.job.workplace}
                  />
                )}
                {hasValue(application.job?.location) && (
                  <Field
                    label={t("details.fields.location")}
                    value={localized(application.job.location, language)}
                  />
                )}
              </dl>
            </Section>
            <Section title={t("details.applicationInformation")}>
              <dl className="grid gap-4 sm:grid-cols-2">
                <Field
                  label={t("details.fields.submittedAt")}
                  value={formatDate(application.createdAt, language)}
                />
                {hasValue(application.updatedAt) && (
                  <Field
                    label={t("details.fields.updatedAt")}
                    value={formatDate(application.updatedAt, language)}
                  />
                )}
                {typeof application.consent === "boolean" && (
                  <Field
                    label={t("details.fields.consent")}
                    value={
                      application.consent ? t("details.yes") : t("details.no")
                    }
                  />
                )}
                {hasValue(application.consentedAt) && (
                  <Field
                    label={t("details.fields.consentedAt")}
                    value={formatDate(application.consentedAt, language)}
                  />
                )}
              </dl>
            </Section>
            <Section title={t("details.resume")}>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-muted/30 p-4">
                <p className="text-sm text-muted-foreground">
                  {t("details.resumeHelp")}
                </p>
                <Button onClick={openResume} disabled={downloadingResume}>
                  {downloadingResume ? (
                    <LoaderCircle className="animate-spin" />
                  ) : (
                    <Download />
                  )}
                  {t(
                    downloadingResume
                      ? "actions.loadingResume"
                      : "actions.openResume",
                  )}
                  {!downloadingResume && <ExternalLink size={16} />}
                </Button>
              </div>
            </Section>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
