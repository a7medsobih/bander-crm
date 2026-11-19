import { useState } from "react";

import { cn } from "@/shared/utils/cn";

/**
 * Tab bar used to switch between sections of a page (e.g. main / regional /
 * city listings). Works either controlled (`value` + `onChange`) or
 * uncontrolled (`defaultTab`). When items provide `content`, the active
 * panel is rendered below the bar; otherwise it acts as a pure selector.
 *
 * @param {object} props
 * @param {Array<{
 *   id: string,
 *   label: string,
 *   icon?: React.ReactNode,
 *   badge?: React.ReactNode,
 *   content?: React.ReactNode,
 *   disabled?: boolean,
 * }>} props.items
 * @param {string} [props.value] - Controlled active tab id.
 * @param {string} [props.defaultTab] - Initial tab id when uncontrolled.
 * @param {(tabId: string) => void} [props.onChange]
 * @param {"line" | "pills"} [props.variant]
 * @param {string} [props.tabClassName] - Additional classes for every tab.
 * @param {string} [props.activeTabClassName] - Active-tab style override.
 * @param {string} [props.inactiveTabClassName] - Inactive-tab style override.
 */
export function FilterTabs({
  items = [],
  value,
  defaultTab,
  onChange,
  variant = "line",
  className,
  listClassName,
  ariaLabel,
  tabClassName,
  activeTabClassName,
  inactiveTabClassName,
}) {
  const isControlled = value !== undefined;
  const [internalTab, setInternalTab] = useState(defaultTab ?? items[0]?.id);

  const activeTab = isControlled ? value : internalTab;

  const handleTabChange = (tabId) => {
    if (!isControlled) {
      setInternalTab(tabId);
    }
    onChange?.(tabId);
  };

  const activeItem = items.find((item) => item.id === activeTab);

  const handleKeyDown = (event) => {
    const keyboardKeys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keyboardKeys.includes(event.key)) return;

    const tabs = Array.from(
      event.currentTarget.parentElement?.querySelectorAll(
        '[role="tab"]:not(:disabled)',
      ) ?? [],
    );
    const currentIndex = tabs.indexOf(event.currentTarget);
    if (currentIndex < 0) return;

    event.preventDefault();
    const isRtl = document.documentElement.dir === "rtl";
    const direction =
      event.key === "ArrowRight"
        ? isRtl
          ? -1
          : 1
        : event.key === "ArrowLeft"
          ? isRtl
            ? 1
            : -1
          : 0;
    const nextIndex =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? tabs.length - 1
          : (currentIndex + direction + tabs.length) % tabs.length;

    tabs[nextIndex]?.focus();
    const nextId = tabs[nextIndex]?.dataset.tabId;
    if (nextId) handleTabChange(nextId);
  };

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={cn(
          "flex overflow-x-auto w-fit",
          variant === "pills" ? "gap-2" : "border-b border-bander-border",
          listClassName,
        )}
      >
        {items.map((item) => {
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              data-tab-id={item.id}
              aria-selected={isActive}
              disabled={item.disabled}
              onClick={() => !item.disabled && handleTabChange(item.id)}
              onKeyDown={handleKeyDown}
              className={cn(
                "inline-flex cursor-pointer min-h-10 shrink-0 items-center justify-center gap-2 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                variant === "pills"
                  ? "rounded-2xl px-4 py-2"
                  : "border-b-2 px-5 py-3",
                variant === "pills" &&
                  (isActive
                    ? "bg-primary font-semibold text-white"
                    : "text-bander-text-secondary hover:bg-bander-background-secondary hover:text-white"),
                variant === "line" &&
                  (isActive
                    ? "border-primary font-semibold text-primary"
                    : "border-transparent text-bander-text-secondary hover:text-primary"),
                tabClassName,
                isActive ? activeTabClassName : inactiveTabClassName,
              )}
            >
              {item.icon && (
                <span className="inline-flex items-center">{item.icon}</span>
              )}
              {item.label}
              {item.badge && (
                <span className="inline-flex items-center">{item.badge}</span>
              )}
            </button>
          );
        })}
      </div>

      {activeItem?.content !== undefined && (
        <div role="tabpanel" className="mt-6">
          {activeItem.content}
        </div>
      )}
    </div>
  );
}
