//src/shared/components/toolbar/LanguageTabs.jsx
import { FilterTabs } from "./FilterTabs";

/** Compact segmented switcher for bilingual content forms. */
export function LanguageTabs({ value, onChange, items, ariaLabel }) {
  return (
    <FilterTabs
      value={value}
      onChange={onChange}
      items={items}
      variant="pills"
      listClassName="w-full rounded-xl border border-border bg-muted/50 p-1"
      tabClassName="flex-1 rounded-lg px-3 py-2.5"
      activeTabClassName="border border-border bg-background font-semibold text-foreground shadow-sm"
      inactiveTabClassName="border border-transparent bg-transparent text-muted-foreground hover:bg-accent/60 hover:text-foreground"
      ariaLabel={ariaLabel}
    />
  );
}
