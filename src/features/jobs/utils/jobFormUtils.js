import { jobDefaults } from "../schemas/jobSchema";

export function getJobFormValues(job) {
  if (!job)
    return {
      ...structuredClone(jobDefaults),
      publishedAt: new Date().toISOString().slice(0, 16),
    };

  const localized = (value) => ({
    ar: value?.ar || "",
    en: value?.en || "",
  });
  const localizedList = (value) => ({
    ar: value?.ar?.length ? value.ar : [""],
    en: value?.en?.length ? value.en : [""],
  });

  return {
    ...jobDefaults,
    ...job,
    company: typeof job.company === "object" ? job.company?._id || job.company?.id || "" : job.company || "",
    title: localized(job.title),
    summary: localized(job.summary),
    description: localized(job.description),
    location: localized(job.location),
    publishedAt: job.publishedAt
      ? new Date(job.publishedAt).toISOString().slice(0, 16)
      : "",
    skills: job.skills || [],
    responsibilities: localizedList(job.responsibilities),
    requirements: localizedList(job.requirements),
  };
}

export function createLocalizedReview(fields) {
  return Object.fromEntries(
    fields.map((field) => [field, { ar: false, en: false }]),
  );
}

export function prepareJobPayload(data, initialValues, isCreate) {
  const payload = Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      key,
      key === "publishedAt" && value ? new Date(value).toISOString() : value,
    ]),
  );

  // The API has no "clear publishedAt" contract. Omitting an emptied field avoids
  // unintentionally overwriting the existing publication date with an invalid value.
  if (!payload.publishedAt) delete payload.publishedAt;
  if (isCreate) return payload;

  Object.keys(payload).forEach((key) => {
    const initial =
      key === "publishedAt" && initialValues[key]
        ? new Date(initialValues[key]).toISOString()
        : initialValues[key];
    if (JSON.stringify(payload[key]) === JSON.stringify(initial)) {
      delete payload[key];
    }
  });

  return payload;
}
