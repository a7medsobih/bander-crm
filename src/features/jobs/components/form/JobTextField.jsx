import { cn } from "@/shared/utils/cn";

export function JobTextField({ label, error, required = false, textarea = false, ...props }) {
  const Input = textarea ? "textarea" : "input";

  return (
    <label className="block space-y-1.5 text-sm font-semibold">
      <span>{label}{required && <span className="ms-1 text-destructive" aria-hidden="true">*</span>}</span>
      <Input
        {...props}
        className={cn(
          "w-full rounded-xl border bg-background px-3 py-2.5 text-sm",
          textarea ? "min-h-32 resize-y" : "h-11",
          error ? "border-destructive" : "border-border",
        )}
      />
      {error && (
        <span className="block text-xs font-normal text-destructive">
          {error}
        </span>
      )}
    </label>
  );
}
