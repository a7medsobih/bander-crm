// 1 =>  React Router(Declarative) هنستخدم الكومبوننت ده لو مستخدمين
// 2 =>   App حوالين ال  Error Boundary Component ساعتها هنحط
// 3 => watch this video => https://www.youtube.com/watch?v=OQQAv8t3bfc

import { RefreshCcw, Home } from "lucide-react";

function ErrorFallback({ error, resetErrorBoundary }) {
  console.log(error);
  const message =
    error?.error?.message ||
    error?.message ||
    error?.statusText ||
    (typeof error === "string" ? error : null) ||
    "Unexpected error occurred";

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-lg w-full rounded-2xl border bg-card p-8 text-center shadow-soft">
        {/* icon */}
        <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-destructive/10">
          <span className="text-destructive text-xl font-bold">!</span>
        </div>

        {/* title */}
        <h2 className="mb-2 text-2xl font-semibold text-card-foreground">
          Something went wrong
        </h2>

        {/* description */}
        <p className="mb-6 text-sm text-muted-foreground">
          An unexpected error occurred. Try refreshing the page or go back home.
        </p>

        {/* error message */}

        <div className="mb-6 wrap-break-word rounded-lg bg-muted p-3 text-center text-xs text-destructive">
          {message}
        </div>

        {/* actions */}
        <div className="flex gap-3 justify-center">
          <button
            onClick={resetErrorBoundary}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-primary-foreground transition hover:bg-primary/90"
          >
            <RefreshCcw size={16} />
            Try again
          </button>

          <button
            onClick={() => (window.location.href = "/")}
            className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-foreground transition hover:bg-muted"
          >
            <Home size={16} />
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default ErrorFallback;
