import { RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";

import { SearchInput } from "@/shared/components/ui/searchInput";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { cn } from "@/shared/utils/cn";

import { ViewToggle } from "./ViewToggle";

/**
 * Reusable list toolbar: a search field, one or more dropdown
 * filters, an optional table/cards view toggle and a slot for custom actions.
 *
 * The parent owns the input and the debounced query value.
 *
 * @param {object} props
 * @param {string} props.searchValue
 * @param {(value: string) => void} props.onSearchChange
 * @param {Array<{
 *   key: string,
 *   value: string,
 *   onChange: (value: string) => void,
 *   options: Array<{ value: string, label: string, disabled?: boolean }>,
 *   placeholder?: string,
 *   ariaLabel?: string,
 *   disabled?: boolean,
 * }>} [props.filters]
 * @param {"table" | "cards"} [props.view]
 * @param {(view: string) => void} [props.onViewChange]
 */
export function SearchFilterToolbar({
  searchValue,
  onSearchChange,
  searchPlaceholder,
  searchAriaLabel,
  searchDisabled = false,
  filters = [],
  view,
  onViewChange,
  views,
  actions,
  onReset,
  showReset = false,
  children,
  className,
}) {
  const { t } = useTranslation("common");
  const showViewToggle = Boolean(view && onViewChange);
  const hasControls =
    filters.length > 0 || showViewToggle || showReset || children || actions;

  return (
    <div
      className={cn(
        "bander-card-glass flex flex-col gap-4 rounded-2xl border border-bander-border p-4 xl:flex-row xl:items-center",
        className,
      )}
    >
      <SearchInput
        className="min-w-0 flex-1"
        value={searchValue ?? ""}
        onChange={onSearchChange}
        placeholder={searchPlaceholder ?? t("search")}
        ariaLabel={searchAriaLabel ?? searchPlaceholder ?? t("search")}
        disabled={searchDisabled}
      />

      {hasControls && (
        <div className="flex flex-wrap items-center gap-3">
          {filters.map((filter) => (
            <Select
              key={filter.key}
              value={filter.value}
              onValueChange={filter.onChange}
              disabled={filter.disabled}
            >
              <SelectTrigger
                className="min-w-44"
                aria-label={filter.ariaLabel ?? filter.placeholder}
              >
                <SelectValue
                  placeholder={filter.placeholder ?? t("toolbar.all")}
                />
              </SelectTrigger>
              <SelectContent>
                {filter.options.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ))}

          {children}

          {showReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex h-11 items-center gap-2 rounded-2xl border border-bander-border bg-bander-card-bg px-4 text-sm font-semibold text-bander-text-secondary transition hover:border-primary/40 hover:text-primary"
            >
              <RotateCcw size={16} />
              <span>{t("toolbar.reset")}</span>
            </button>
          )}

          {actions}

          {showViewToggle && (
            <ViewToggle value={view} onChange={onViewChange} views={views} />
          )}
        </div>
      )}
    </div>
  );
}
