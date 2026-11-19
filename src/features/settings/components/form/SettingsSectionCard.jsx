import { createElement } from "react";

export function SettingsSectionCard({ icon, title, description, children }) {
  return (
    <section className="rounded-2xl border bg-card p-5 text-start shadow-soft sm:p-6">
      <div className="mb-5 flex items-start gap-3">
        <div className="rounded-xl bg-primary/10 p-2 text-primary">
          {createElement(icon, { size: 20 })}
        </div>
        <div>
          <h3 className="font-bold">{title}</h3>
          {description && (
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          )}
        </div>
      </div>
      {children}
    </section>
  );
}
