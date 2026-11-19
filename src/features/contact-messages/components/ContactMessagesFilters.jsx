import { useTranslation } from "react-i18next";
import { SearchFilterToolbar } from "@/shared/components/toolbar/SearchFilterToolbar";

export function ContactMessagesFilters({ search, status, onSearchChange, onStatusChange }) {
  const { t } = useTranslation("contactMessages");
  return <SearchFilterToolbar searchValue={search} onSearchChange={onSearchChange} searchPlaceholder={t("filters.searchPlaceholder")} filters={[{ key: "status", value: status, onChange: onStatusChange, placeholder: t("filters.all"), options: [{ value: "all", label: t("filters.all") }, { value: "new", label: t("status.new") }, { value: "read", label: t("status.read") }] }]} showReset={Boolean(search || status !== "all")} onReset={() => { onSearchChange(""); onStatusChange("all"); }} />;
}
