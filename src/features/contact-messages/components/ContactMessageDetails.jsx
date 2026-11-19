import { CheckCircle2, CircleAlert, LoaderCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Modal } from "@/shared/components/ui/dialog";
import { ContactMessageActions } from "./ContactMessageActions";
import { ContactMessageStatus } from "./ContactMessageStatus";

const formatDate = (value, language) =>
  value
    ? new Intl.DateTimeFormat(language?.startsWith("en") ? "en-GB" : "ar-EG", {
        dateStyle: "full",
        timeStyle: "short",
      }).format(new Date(value))
    : "—";
const Field = ({ label, value }) => (
  <div className="space-y-1">
    <dt className="text-xs font-semibold text-muted-foreground">{label}</dt>
    <dd className="break-words text-sm font-medium">{value || "—"}</dd>
  </div>
);

export function ContactMessageDetails({
  open,
  onClose,
  onDelete,
  deleting,
  query,
}) {
  const { t, i18n } = useTranslation("contactMessages");
  const message = query.data;
  return (
    <Modal
      open={open}
      onOpenChange={(nextOpen) => !nextOpen && onClose()}
      title={t("details.title")}
      description={message?.subject || t("details.description")}
      size="lg"
      footer={
        message && (
          <ContactMessageActions
            compact={false}
            showOpen={false}
            onDelete={onDelete}
            disabled={deleting}
          />
        )
      }
    >
      {query.isLoading ? (
        <div className="flex h-48 items-center justify-center">
          <LoaderCircle className="animate-spin text-primary" size={30} />
        </div>
      ) : query.isError ? (
        <p className="py-8 text-center text-muted-foreground">
          {t("states.detailsError")}
        </p>
      ) : message ? (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted/70 p-4">
            <div>
              <p className="text-xs text-muted-foreground">
                {t("details.status")}
              </p>
              <div className="mt-1">
                <ContactMessageStatus status={message.status} />
              </div>
            </div>
            <Field
              label={t("details.sentAt")}
              value={formatDate(message.createdAt, i18n.resolvedLanguage)}
            />
          </div>
          <section className="space-y-3">
            <h3 className="font-bold">{t("details.sender")}</h3>
            <dl className="grid gap-4 sm:grid-cols-2">
              <Field label={t("table.name")} value={message.fullName} />
              <Field label={t("table.email")} value={message.email} />
              <Field label={t("details.phone")} value={message.phone} />
              <Field label={t("table.company")} value={message.companyName} />
            </dl>
          </section>
          <section className="space-y-3">
            <h3 className="font-bold">{t("details.message")}</h3>
            <dl className="space-y-4">
              <Field label={t("table.subject")} value={message.subject} />
              <div className="space-y-1">
                <dt className="text-xs font-semibold text-muted-foreground">
                  {t("details.content")}
                </dt>
                <dd className="whitespace-pre-wrap rounded-xl border bg-muted/30 p-4 text-sm leading-7">
                  {message.message || "—"}
                </dd>
              </div>
            </dl>
          </section>
          <section className="space-y-3">
            <h3 className="font-bold">{t("details.emailDelivery")}</h3>
            <div
              className={`flex gap-3 rounded-xl border p-4 text-sm ${message.emailSent ? "border-emerald-500/25 bg-emerald-500/5" : "border-amber-500/25 bg-amber-500/5"}`}
            >
              {message.emailSent ? (
                <CheckCircle2 className="shrink-0 text-emerald-600" size={20} />
              ) : (
                <CircleAlert className="shrink-0 text-amber-600" size={20} />
              )}
              <div>
                <p className="font-semibold">
                  {t(
                    message.emailSent
                      ? "details.emailSent"
                      : "details.emailNotSent",
                  )}
                </p>
                {message.emailError && (
                  <p className="mt-1 break-words text-muted-foreground">
                    {message.emailError}
                  </p>
                )}
              </div>
            </div>
          </section>
          {message.updatedAt && (
            <p className="text-xs text-muted-foreground">
              {t("details.updatedAt", {
                date: formatDate(message.updatedAt, i18n.resolvedLanguage),
              })}
            </p>
          )}
        </div>
      ) : null}
    </Modal>
  );
}
