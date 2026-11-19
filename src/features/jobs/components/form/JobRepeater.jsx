import { Plus, Trash2 } from "lucide-react";
import { useEffect } from "react";
import { useFieldArray } from "react-hook-form";

import { Button } from "@/shared/components/ui/button";

export function JobRepeater({
  control,
  register,
  name,
  label,
  addLabel,
  errorAt,
  getErrorMessage,
  required = false,
  minItems = 0,
}) {
  const { fields, append, remove } = useFieldArray({ control, name });

  // Required API lists must always retain a visible entry to complete.
  useEffect(() => {
    if (fields.length < minItems)
      append(Array.from({ length: minItems - fields.length }, () => ""));
  }, [append, fields.length, minItems]);

  return (
    <div className="space-y-2 rounded-xl border p-4">
      <div className="flex items-center justify-between gap-3">
        <b>{label}{required && <span className="ms-1 text-destructive" aria-hidden="true">*</span>}</b>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => append("")}
        >
          <Plus size={15} />
          {addLabel}
        </Button>
      </div>
      {fields.map((item, index) => {
        const error = errorAt?.(index);
        return (
          <div className="flex gap-2" key={item.id}>
            <div className="min-w-0 flex-1">
              <input
                {...register(`${name}.${index}`)}
                aria-invalid={Boolean(error)}
                className={`h-10 w-full rounded-xl border bg-background px-3 text-sm ${error ? "border-destructive" : "border-border"}`}
              />
              {error && <p className="mt-1 text-xs text-destructive">{getErrorMessage?.(error)}</p>}
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              disabled={fields.length <= minItems}
              onClick={() => remove(index)}
            >
              <Trash2 size={16} />
            </Button>
          </div>
        );
      })}
      {typeof errorAt?.() === "object" && errorAt()?.message && (
        <p className="text-xs text-destructive">{getErrorMessage?.(errorAt())}</p>
      )}
    </div>
  );
}
