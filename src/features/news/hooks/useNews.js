import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { showErrorToast } from "@/shared/lib/showErrorToast";
import { appToast } from "@/shared/lib/toast";
import { newsRepository } from "../api/newsRepository";
import { newsKeys } from "../constants/newsKeys";

const useNewsMutation = (mutationFn, successKey) => {
  const queryClient = useQueryClient();
  const { t } = useTranslation("news");
  return useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: newsKeys.all });
      appToast.success(t(successKey));
    },
    onError: (error) => {
      const isSlugConflict =
        error?.response?.status === 409 &&
        /slug/i.test(error?.response?.data?.message || "");
      if (isSlugConflict) appToast.error(t("validation.slugConflict"));
      else showErrorToast(error, t);
    },
  });
};

export const useNewsList = (params) =>
  useQuery({
    queryKey: newsKeys.list(params),
    queryFn: () => newsRepository.list(params),
  });
export const useNewsDetail = (id) =>
  useQuery({
    queryKey: newsKeys.detail(id),
    queryFn: () => newsRepository.get(id),
    enabled: Boolean(id),
  });
export const useCreateNews = () =>
  useNewsMutation(newsRepository.create, "messages.created");
export const useUpdateNews = () =>
  useNewsMutation(newsRepository.update, "messages.updated");
export const useUpdateNewsStatus = () =>
  useNewsMutation(newsRepository.updateStatus, "messages.statusUpdated");
export const useDeleteNews = () =>
  useNewsMutation(newsRepository.remove, "messages.deleted");
