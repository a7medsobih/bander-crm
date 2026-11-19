import {
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  LogOut,
  X,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useLogout } from "@/features/auth";
import { dashboardNavigationItems } from "@/shared/constants/dashboardNavigation";
import Logo from "@/shared/components/layout/Logo";
import { cn } from "@/shared/utils/cn";

export default function DashboardSidebar({
  collapsed,
  mobileOpen,
  onCloseMobile,
  onToggleCollapsed,
}) {
  const { t, i18n } = useTranslation(["common", "nav"]);
  const location = useLocation();
  const navigate = useNavigate();
  const logoutMutation = useLogout();

  const isRTL = i18n.dir() === "rtl";
  const showLeftArrow = collapsed ? isRTL : !isRTL;

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
    } finally {
      onCloseMobile?.();
      navigate("/login", { replace: true });
    }
  };

  const sidebarContent = (
    <div className="relative flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <button
        type="button"
        onClick={onToggleCollapsed}
        className="absolute -end-4 top-5 z-50 hidden size-8 items-center justify-center rounded-full border bg-card text-muted-foreground shadow-soft transition hover:border-primary/40 hover:text-primary lg:inline-flex"
        aria-label={collapsed ? t("expandSidebar") : t("collapseSidebar")}
      >
        {showLeftArrow ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
      </button>

      <div className="flex h-[70px] items-center justify-between border-b border-sidebar-border px-4">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-3"
          onClick={onCloseMobile}
        >
          <Logo alt={t("common:brand")} className="h-8 shrink-0" />
          {!collapsed && (
            <span className="min-w-0">
              <span className="block truncate text-lg font-bold text-sidebar-foreground">
                {t("common:brand")}
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                {t("nav:dashboard")}
              </span>
            </span>
          )}
        </Link>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-xl border border-sidebar-border bg-sidebar text-muted-foreground transition hover:text-primary lg:hidden"
          onClick={onCloseMobile}
          aria-label={t("closeMenu")}
        >
          <X size={18} />
        </button>
      </div>

      <nav className="flex-1 space-y-2 overflow-y-auto px-3 py-5">
        {dashboardNavigationItems.map((item) => {
          const isActive =
            item.path === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(item.path);
          const Icon = item.icon;

          return (
            <Link
              key={item.key}
              to={item.path}
              onClick={onCloseMobile}
              title={collapsed ? t(`nav:${item.key}`) : undefined}
              className={cn(
                "group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold transition-all",
                collapsed && "justify-center",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
            >
              <Icon size={20} className="shrink-0" />
              {!collapsed && (
                <span className="truncate">{t(`nav:${item.key}`)}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <button
          type="button"
          onClick={handleLogout}
          disabled={logoutMutation.isPending}
          className={cn(
            "flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive disabled:cursor-not-allowed disabled:opacity-70",
            collapsed && "justify-center",
          )}
          aria-label={t("auth:logout")}
          title={collapsed ? t("auth:logout") : undefined}
        >
          {logoutMutation.isPending ? (
            <LoaderCircle size={20} className="animate-spin" />
          ) : (
            <LogOut size={20} />
          )}
          {!collapsed && (
            <span>
              {logoutMutation.isPending
                ? t("auth:signingOut")
                : t("auth:logout")}
            </span>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={cn(
          "hidden h-screen shrink-0 border-sidebar-border bg-sidebar shadow-soft transition-[width] duration-300 lg:sticky lg:top-0 lg:z-50 lg:flex lg:flex-col",
          collapsed ? "w-20" : "w-70",
        )}
      >
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-(--bander-z-modal) lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-foreground/50"
            onClick={onCloseMobile}
            aria-label={t("closeMenu")}
          />
          <aside className="absolute inset-y-0 start-0 w-[min(86vw,280px)] overflow-hidden rounded-e-3xl border-e border-sidebar-border bg-sidebar shadow-soft">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
