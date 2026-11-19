import { cn } from "@/shared/utils/cn";

/**
 * Consistent heading card for dashboard pages.
 *
 * `breadcrumb` and `actions` are optional so the same component can be used
 * by listing, detail, and simple informational pages.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  breadcrumb,
  className,
  titleClassName,
  descriptionClassName,
}) {
  return (
    <header className={cn("bander-card", className)}>
      {breadcrumb}
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-4",
          breadcrumb && "mt-5",
        )}
      >
        <div>
          {eyebrow && (
            <p className="text-sm font-semibold text-primary">{eyebrow}</p>
          )}
          <h2
            className={cn(
              eyebrow ? "mt-2" : "",
              "text-3xl font-bold",
              titleClassName,
            )}
          >
            {title}
          </h2>
          {description && (
            <p
              className={cn(
                "mt-3 max-w-3xl text-sm leading-6 text-muted-foreground",
                descriptionClassName,
              )}
            >
              {description}
            </p>
          )}
        </div>
        {actions}
      </div>
    </header>
  );
}
