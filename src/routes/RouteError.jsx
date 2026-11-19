import { useRouteError, isRouteErrorResponse, Link } from "react-router-dom";
import { AlertTriangle, Home, RefreshCcw, Bug } from "lucide-react";

function RouteError() {
  const error = useRouteError();
  console.log(import.meta.env);

  let title = "Something went wrong";
  let message = "An unexpected error occurred.";
  let status = null;

  // 1️⃣ React Router response errors (loader / action / 404)
  if (isRouteErrorResponse(error)) {
    status = error.status;

    if (error.status === 404) {
      title = "Page not found";
      message = "The page you’re looking for doesn’t exist or was moved.";
    } else if (error.status === 401) {
      title = "Unauthorized";
      message = "You don’t have permission to access this page.";
    } else if (error.status === 500) {
      title = "Server error";
      message = "Something went wrong on the server.";
    } else {
      title = error.statusText || title;
      message = error.data || message;
    }
  }

  // 2️⃣ JS runtime/render errors
  else if (error instanceof Error) {
    message = error.message;
  }

  // 3️⃣ Unknown errors
  else if (typeof error === "string") {
    message = error;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-xl rounded-2xl border bg-card p-8 text-center shadow-soft">
        {/* Icon */}
        <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-destructive/10">
          <AlertTriangle className="text-destructive" size={28} />
        </div>

        {/* Status code */}
        {status && (
          <div className="mb-2 text-sm font-medium text-destructive">
            Error {status}
          </div>
        )}

        {/* Title */}
        <h1 className="mb-2 text-2xl font-semibold text-card-foreground">
          {title}
        </h1>

        {/* Message */}
        <p className="mb-6 text-sm text-muted-foreground">
          {message}
        </p>

        {/* Dev error details */}
        {import.meta.env.DEV && error instanceof Error && (
          <div className="mb-6 overflow-auto rounded-xl bg-muted p-4 text-left text-xs text-destructive">
            <div className="flex items-center gap-2 mb-2 font-semibold">
              <Bug size={14} />
              Error details
            </div>
            <pre className="whitespace-pre-wrap wrap-break-word">
              {error.stack}
            </pre>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-primary-foreground transition hover:bg-primary/90"
          >
            <RefreshCcw size={16} />
            Reload page
          </button>

          <Link
            to="/"
            replace
            className="inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-foreground transition hover:bg-muted"
          >
            <Home size={16} />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RouteError;
