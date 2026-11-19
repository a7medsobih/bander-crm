import { useTranslation } from "react-i18next";
import { PageHeader } from "@/shared/components/layout/PageHeader";

function HomePage() {
  const { t } = useTranslation("common");

  return (
    <section className="space-y-6">
      <PageHeader
        className="bg-(--bander-gradient-card)"
        eyebrow={t("brand")}
        title={t("dashboard.title")}
        description={t("dashboard.description")}
        titleClassName="text-bander-text-primary"
        descriptionClassName="text-bander-text-secondary"
      />
      <div className="bander-card">
        <h3 className="text-xl font-bold text-bander-text-primary">
          {t("dashboard.comingSoon")}
        </h3>
        <div className="mt-6 rounded-2xl border border-dashed border-bander-border bg-bander-background-light px-6 py-12 text-center text-sm text-bander-text-secondary">
          {t("dashboard.empty")}
        </div>
      </div>
    </section>
  );
}

export default HomePage;
