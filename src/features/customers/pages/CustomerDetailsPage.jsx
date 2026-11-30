import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { useMe } from "@/features/auth";
import { CustomerStatusBadge } from "@/shared/components/badges/CustomerStatusBadge";
import { EmptyState } from "@/shared/components/feedback/EmptyState";
import { ErrorState } from "@/shared/components/feedback/ErrorState";
import { LoadingState } from "@/shared/components/feedback/LoadingState";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { PageBreadcrumb } from "@/shared/components/layout/PageBreadcrumb";
import { Button } from "@/shared/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared/components/ui/tabs";
import { showErrorToast } from "@/shared/lib/showErrorToast";
import { customerRepository } from "../api/customerRepository";

export default function CustomerDetailsPage() {
  const { id } = useParams();
  const { t, i18n } = useTranslation(["customers", "nav"]);
  const { data: user } = useMe();
  const queryClient = useQueryClient();
  const customer = useQuery({
    queryKey: ["customers", id],
    queryFn: () => customerRepository.get(id),
  });
  const timeline = useQuery({
    queryKey: ["customers", id, "timeline"],
    queryFn: () => customerRepository.timeline(id),
  });
  const claim = useMutation({
    mutationFn: () => customerRepository.claim(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["customers"] }),
    onError: (error) => showErrorToast(error, t),
  });
  if (customer.isLoading) return <LoadingState />;
  if (customer.isError) return <ErrorState onRetry={customer.refetch} />;
  const item = customer.data;
  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={
          <PageBreadcrumb items={[
            { label: t("nav:dashboard"), to: "/" },
            { label: t("nav:customers"), to: "/customers" },
            { label: item.name || item.fullName },
          ]} />
        }
        title={item.name || item.fullName}
        description={item.assignedTo?.fullName || t("unassigned")}
        actions={
          <div className="flex items-center gap-3">
            <CustomerStatusBadge status={item.status} />
            {!item.assignedTo &&
              user?.permissions?.includes("customers:claim") && (
                <Button
                  disabled={claim.isPending}
                  onClick={() => claim.mutate()}
                >
                  {t("claim")}
                </Button>
              )}
          </div>
        }
      />
      <Tabs defaultValue="overview">
        <TabsList className="max-w-full overflow-x-auto">
          {["overview", "opportunities", "followups", "notes", "quotes"].map(
            (tab) => (
              <TabsTrigger key={tab} value={tab}>
                {t(`tabs.${tab}`)}
              </TabsTrigger>
            ),
          )}
        </TabsList>
        <TabsContent value="overview">
          <div className="bander-card space-y-4">
            <p>
              {t("fields.phone")}: {(item.phones || []).join(", ") || "—"}
            </p>
            <p>
              {t("fields.email")}: {item.email || "—"}
            </p>
            <h2 className="font-bold">{t("timeline")}</h2>
            {timeline.isLoading ? (
              <LoadingState />
            ) : timeline.isError ? (
              <ErrorState onRetry={timeline.refetch} />
            ) : !timeline.data?.length ? (
              <EmptyState />
            ) : (
              <ul className="space-y-2">
                {timeline.data.map((event) => (
                  <li key={event._id} className="rounded-xl border p-3 text-sm">
                    <span>
                      {t(`events.${event.type}`, {
                        defaultValue: t("events.unknown"),
                      })}
                    </span>
                    <time className="ms-3 text-muted-foreground">
                      {new Intl.DateTimeFormat(i18n.language, {
                        dateStyle: "medium",
                        timeStyle: "short",
                      }).format(new Date(event.createdAt))}
                    </time>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </TabsContent>
        {["opportunities", "followups", "notes", "quotes"].map((tab) => (
          <TabsContent key={tab} value={tab}>
            <EmptyState />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
