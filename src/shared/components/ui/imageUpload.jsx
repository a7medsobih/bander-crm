import { ImagePlus, LoaderCircle, RefreshCcw } from "lucide-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "./button";

/** Presentational image picker with preview. Uploading is intentionally owned by the feature. */
export function ImageUpload({ value, onChange, uploading, error, onRetry, disabled = false, translationNamespace = "team", selectLabel, hint }) {
  const { t } = useTranslation(translationNamespace);
  const inputRef = useRef(null);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        <div className="relative flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-dashed border-bander-border bg-bander-background-secondary">
          {value ? <img src={value} alt="" className="size-full object-cover" /> : <ImagePlus className="text-bander-text-tertiary" />}
          {uploading && <span className="absolute inset-0 flex items-center justify-center bg-background/80"><LoaderCircle className="animate-spin text-primary" /></span>}
        </div>
        <div className="space-y-2">
          <Button type="button" variant="outline" size="sm" disabled={disabled || uploading} onClick={() => inputRef.current?.click()}>
            <ImagePlus /> {selectLabel ?? t("form.selectImage")}
          </Button>
          <p className="text-xs text-bander-text-tertiary">{hint ?? t("form.imageHint")}</p>
        </div>
      </div>
      <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(event) => { const file = event.target.files?.[0]; if (file) onChange(file); event.target.value = ""; }} />
      {error && <div className="flex items-center gap-2 text-sm text-destructive"><span>{error}</span>{onRetry && <Button type="button" variant="ghost" size="sm" onClick={onRetry}><RefreshCcw /> {t("retry")}</Button>}</div>}
    </div>
  );
}
