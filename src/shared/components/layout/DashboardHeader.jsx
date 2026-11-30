import { Bell, Menu, Search, UserRound } from "lucide-react";
import { useTranslation } from "react-i18next";

import ThemeToggle from "@/shared/components/layout/ThemeToggle";
import CompanySwitcher from "@/shared/components/layout/CompanySwitcher";

export default function DashboardHeader({ onOpenMobileMenu }) {
  const { t, i18n } = useTranslation(["common", "nav"]);
  const currentLanguage = i18n.resolvedLanguage || i18n.language || "ar";
  const nextLanguage = currentLanguage.startsWith("ar") ? "en" : "ar";

  const handleToggleLanguage = () => {
    i18n.changeLanguage(nextLanguage);
  };

  return (
    <header className="sticky top-0 z-(--bander-z-sticky) flex min-h-(--bander-header-height) items-center gap-4 border-b border-bander-border bg-(--bander-gradient-header) px-4 shadow-(--bander-shadow-header) backdrop-blur-md lg:px-6">
      <button
        type="button"
        className="inline-flex size-10 items-center justify-center rounded-xl border border-bander-border bg-bander-card-bg text-bander-text-secondary transition hover:text-primary lg:hidden"
        onClick={onOpenMobileMenu}
        aria-label={t("openMenu")}
      >
        <Menu size={20} />
      </button>

      <div className="min-w-0 flex-1">
        <h1 className="truncate text-lg font-bold text-bander-text-primary lg:text-xl">
          {t("nav:dashboard")}
        </h1>
        <p className="hidden truncate text-sm text-bander-text-secondary sm:block">
          {t("common:brand")}
        </p>
      </div>

      <CompanySwitcher />

      <button
        type="button"
        onClick={handleToggleLanguage}
        className="hidden h-10 items-center rounded-xl border border-bander-border bg-bander-card-bg px-3 text-sm font-semibold text-bander-text-secondary transition hover:text-primary sm:inline-flex"
        aria-label={t("language")}
      >
        {nextLanguage === "ar" ? t("arabic") : t("english")}
      </button>

      <ThemeToggle />

      <button
        type="button"
        className="relative inline-flex size-10 items-center justify-center rounded-xl border border-bander-border bg-bander-card-bg text-bander-text-secondary transition hover:text-primary"
        aria-label={t("notifications")}
      >
        <Bell size={18} />
        <span className="absolute end-2 top-2 size-2 rounded-full bg-bander-error" />
      </button>

      <button
        type="button"
        className="hidden items-center gap-3 rounded-2xl border border-bander-border bg-bander-card-bg px-3 py-2 text-start transition hover:border-primary/40 lg:flex"
        aria-label={t("profile")}
      >
        <span className="flex size-9 items-center justify-center rounded-xl bg-bander-background text-primary">
          <UserRound size={18} />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-bander-text-primary">
            {t("common:brand")}
          </span>
          <span className="block truncate text-xs text-bander-text-secondary">
            {t("nav:dashboard")}
          </span>
        </span>
      </button>
    </header>
  );
}
