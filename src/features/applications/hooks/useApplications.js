import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { showErrorToast } from "@/shared/lib/showErrorToast";
import { appToast } from "@/shared/lib/toast";
import { applicationRepository } from "../api/applicationRepository";
import { applicationKeys } from "../constants/applicationKeys";

export const useApplicationsList = (params) =>
  useQuery({ queryKey: applicationKeys.list(params), queryFn: () => applicationRepository.list(params) });

export const useApplicationDetail = (id) =>
  useQuery({ queryKey: applicationKeys.detail(id), queryFn: () => applicationRepository.get(id), enabled: Boolean(id) });

const applicationId = (application) => application?._id || application?.id;

const mergeApplication = (current, updatedApplication) => ({
  ...current,
  ...updatedApplication,
  // The status endpoint is only required to return the updated application.
  // Retain populated relations if the response omits them.
  job: updatedApplication.job ?? current?.job,
});

export const useUpdateApplicationStatus = () => {
  const queryClient = useQueryClient(); const { t } = useTranslation("applications");
  return useMutation({
    mutationFn: applicationRepository.updateStatus,
    onSuccess: (updatedApplication, { applicationId: updatedApplicationId }) => {
      queryClient.setQueryData(applicationKeys.detail(updatedApplicationId), (current) =>
        mergeApplication(current, updatedApplication),
      );
      queryClient
        .getQueriesData({ queryKey: applicationKeys.lists() })
        .forEach(([queryKey, current]) => {
          if (!current) return;

          const [, , params] = queryKey;
          const currentApplications = current.applications ?? [];
          const hasUpdatedApplication = currentApplications.some(
            (item) => applicationId(item) === updatedApplicationId,
          );

          if (!hasUpdatedApplication) return;

          const matchesStatusFilter =
            !params?.status || updatedApplication.status === params.status;
          const applications = matchesStatusFilter
            ? currentApplications.map((item) =>
                applicationId(item) === updatedApplicationId
                  ? mergeApplication(item, updatedApplication)
                  : item,
              )
            : currentApplications.filter(
                (item) => applicationId(item) !== updatedApplicationId,
              );

          queryClient.setQueryData(queryKey, {
            ...current,
            applications,
            total: matchesStatusFilter
              ? current.total
              : Math.max(0, (current.total ?? applications.length + 1) - 1),
          });
        });
      // Reconcile every cached filter/pagination variant in the background.
      // The direct cache writes above keep the open dialog and visible row current.
      queryClient.invalidateQueries({ queryKey: applicationKeys.lists() });
      appToast.success(t("messages.statusUpdated"));
    },
    onError: (error) => showErrorToast(error, t),
  });
};

export const useResumeDownload = () => {
  const { t } = useTranslation("applications");
  return useMutation({ mutationFn: applicationRepository.getResumeUrl, onError: (error) => showErrorToast(error, t) });
};
