import { Building2 } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useMe } from "@/features/auth";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/components/ui/select";

const STORAGE_KEY = "bander-active-company";

export default function CompanySwitcher() {
  const { t } = useTranslation("common");
  const { data: user } = useMe();
  const companies = user?.companies?.length ? user.companies : user?.company ? [user.company] : [];
  const [storedCompany, setStoredCompany] = useState(() => localStorage.getItem(STORAGE_KEY));
  const selected = companies.some((company) => (company.id || company._id) === storedCompany)
    ? storedCompany : companies[0]?.id || companies[0]?._id || "";

  if (!companies.length) {
    return <span className="hidden items-center gap-2 rounded-xl border border-dashed border-bander-border px-3 py-2 text-xs text-bander-text-secondary md:inline-flex"><Building2 size={15} />{t("companySwitcher.noCompanies")}</span>;
  }

  return <div className="hidden items-center gap-2 rounded-xl border border-bander-border bg-bander-card-bg px-2 py-1 md:flex">
    <Building2 size={16} className="text-primary" />
    <Select
      value={selected}
      onValueChange={(value) => {
        setStoredCompany(value);
        localStorage.setItem(STORAGE_KEY, value);
        window.dispatchEvent(new Event("bander-company-changed"));
      }}
    >
      <SelectTrigger className="max-w-40 border-0 bg-transparent shadow-none" aria-label={t("companySwitcher.label")}><SelectValue /></SelectTrigger>
      <SelectContent>{companies.map((company) => <SelectItem key={company.id || company._id} value={company.id || company._id}>{company.name}</SelectItem>)}</SelectContent>
    </Select>
  </div>;
}
