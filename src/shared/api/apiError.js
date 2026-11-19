export function normalizeApiError(error) {
  const status = error?.response?.status ?? null;
  const data = error?.response?.data;
  const fieldErrors = Array.isArray(data?.errors)
    ? Object.fromEntries(
        data.errors
          .filter((item) => item?.path)
          .map((item) => [item.path, item.message]),
      )
    : undefined;
  return {
    status,
    message: data?.message,
    code: data?.code,
    fieldErrors,
    isNetworkError: !error?.response,
    raw: error,
  };
}

export function getErrorMessage(error, t) {
  const normalized = normalizeApiError(error);
  if (normalized.isNetworkError) return t("common:errors.network");
  if (normalized.status === 429) return t("auth:errors.tooManyAttempts");
  if (normalized.status === 401) return t("auth:errors.invalidCredentials");
  if (normalized.status === 400)
    return normalized.message || t("common:errors.badRequest");
  const keys = { 403: "forbidden", 404: "notFound", 409: "conflict" };
  if (keys[normalized.status])
    return t(`common:errors.${keys[normalized.status]}`);
  if (normalized.status >= 500) return t("common:errors.server");
  return normalized.message || t("common:errors.unknown");
}
