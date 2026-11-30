import { useTranslation } from "react-i18next";

export function FollowUpStateBadge({ state }) {
  const { t } = useTranslation("activities");
  return <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">{t(`followUpState.${state}`)}</span>;
}
