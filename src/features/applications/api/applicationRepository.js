import { apiClient } from "@/shared/api";
import { isApplicationStatus } from "../constants/applicationStatuses";

const requireId = (id) => {
  if (!id || id === "undefined") throw new Error("A valid application ID is required.");
  return id;
};

const requireStatus = (status) => {
  if (!isApplicationStatus(status)) throw new Error("A valid application status is required.");
  return status;
};

export const applicationRepository = {
  list: async ({ page = 1, limit = 20, job, status } = {}) =>
    (await apiClient.get("/admin/jobs/applications", { params: { page, limit, ...(job && { job }), ...(status && { status }) } })).data.data,
  get: async (id) =>
    (await apiClient.get(`/admin/jobs/applications/${requireId(id)}`)).data.data.application,
  updateStatus: async ({ applicationId, status }) =>
    (
      await apiClient.patch(
        `/admin/jobs/applications/${requireId(applicationId)}/status`,
        { status: requireStatus(status) },
      )
    ).data.data.application,
  getResumeUrl: async (id) => {
    const resume =
      (await apiClient.get(`/admin/jobs/applications/${requireId(id)}/resume`)).data
        .data;
    if (!resume?.url) throw new Error("The resume URL is unavailable.");
    return resume;
  },
};
