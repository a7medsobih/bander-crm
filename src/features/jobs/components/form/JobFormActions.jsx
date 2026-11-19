import { LoaderCircle } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/shared/components/ui/button";

export function JobFormActions({ saving, t }) {
  return (
    <div className="sticky bottom-4 z-20 flex justify-end gap-3 rounded-2xl border bg-card/95 p-4 shadow-soft backdrop-blur">
      <Button type="button" variant="outline" asChild>
        <Link to="/jobs">{t("back")}</Link>
      </Button>
      <Button type="submit" disabled={saving}>
        {saving && <LoaderCircle className="animate-spin" />}
        {t("save")}
      </Button>
    </div>
  );
}
