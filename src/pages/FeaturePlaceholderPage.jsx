import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";

import { dashboardNavigationItems } from "@/shared/constants/dashboardNavigation";
import { PageHeader } from "@/shared/components/layout/PageHeader";

export default function FeaturePlaceholderPage() {
  const { pathname } = useLocation();
  const { t } = useTranslation(["common", "nav"]);
  const currentFeature = dashboardNavigationItems.find(
    (item) => item.path === pathname,
  );
  const pageKey = currentFeature?.key || "dashboard";
  const Icon = currentFeature?.icon;

  return (
    <section className="space-y-6">
      <PageHeader
        className="bg-(--bander-gradient-card)"
        eyebrow={t("common:brand")}
        title={t(`nav:${pageKey}`)}
        description={t("common:comingSoon")}
        titleClassName="text-bander-text-primary"
        descriptionClassName="text-bander-text-secondary"
        actions={Icon && (
            <span className="flex size-14 items-center justify-center rounded-3xl bg-bander-background text-primary">
              <Icon size={24} />
            </span>
          )}
      />
    </section>
  );
}
