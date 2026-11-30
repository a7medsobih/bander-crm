import { Building2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useMe } from "@/features/auth";

const STORAGE_KEY = "bander-active-company";

export default function CompanySwitcher() {
  const { t } = useTranslation("common");
  const { data: user } = useMe();
  const companies = user?.companies || (user?.company ? [user.company] : []);
  const selected = localStorage.getItem(STORAGE_KEY) || companies[0]?.id || companies[0]?._id || "";

  if (!companies.length) {
    return <span className="hidden items-center gap-2 rounded-xl border border-dashed border-bander-border px-3 py-2 text-xs text-bander-text-secondary md:inline-flex"><Building2 size={15} />{t("companySwitcher.noCompanies")}</span>;
  }

  return <label className="hidden items-center gap-2 rounded-xl border border-bander-border bg-bander-card-bg px-2 py-1 md:flex">
    <Building2 size={16} className="text-primary" />
    <span className="sr-only">{t("companySwitcher.label")}</span>
    <select
      value={selected}
      onChange={(event) => {
        localStorage.setItem(STORAGE_KEY, event.target.value);
        window.dispatchEvent(new Event("bander-company-changed"));
      }}
      className="max-w-40 bg-transparent py-1 text-sm font-medium outline-none"
      aria-label={t("companySwitcher.label")}
    >
      {companies.map((company) => <option key={company.id || company._id} value={company.id || company._id}>{company.name}</option>)}
    </select>
  </label>;
}
