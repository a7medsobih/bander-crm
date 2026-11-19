import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { showErrorToast } from "@/shared/lib/showErrorToast";
import { appToast } from "@/shared/lib/toast";
import { settingsRepository } from "../api/settingsRepository";
import { settingsKeys } from "../constants/settingsKeys";

export function useSettings() {
  return useQuery({
    queryKey: settingsKeys.detail(),
    queryFn: settingsRepository.get,
  });
}

export function useUpdateSettings() {
  const client = useQueryClient();
  const { t } = useTranslation("settings");

  return useMutation({
    mutationFn: settingsRepository.update,
    onSuccess: (settings) => {
      client.setQueryData(settingsKeys.detail(), settings);
      appToast.success(t("messages.updated"));
    },
    onError: (error) => showErrorToast(error, t),
  });
}
