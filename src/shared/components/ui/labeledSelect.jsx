import { useId } from "react";

import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { cn } from "@/shared/utils/cn";

/**
 * A labelled Radix Select with an accessible label-to-trigger association.
 * Pass SelectItem elements as children.
 */
export function LabeledSelect({
  label,
  placeholder,
  children,
  className,
  triggerClassName,
  triggerRef,
  error,
  required = false,
  onBlur,
  id: providedId,
  ...selectProps
}) {
  const generatedId = useId();
  const id = providedId ?? generatedId;

  return (
    <div className={cn("space-y-1.5", className)}>
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
        {required && <span className="ms-1 text-destructive" aria-hidden="true">*</span>}
      </label>
      <Select {...selectProps}>
        <SelectTrigger
          ref={triggerRef}
          id={id}
          aria-invalid={Boolean(error)}
          onBlur={onBlur}
          className={cn("w-full", error && "border-destructive", triggerClassName)}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>{children}</SelectContent>
      </Select>
      {error && <p className="text-xs font-normal text-destructive">{error}</p>}
    </div>
  );
}
