import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { tokenStorage } from "@/shared/api";
import { showErrorToast } from "@/shared/lib/showErrorToast";
import { authRepository } from "../api/authRepository";
import { authKeys } from "../constants/authKeys";
export function useLogin() {
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  return useMutation({
    mutationFn: authRepository.login,
    onSuccess: async (token) => {
      tokenStorage.setToken(token);
      const admin = await authRepository.getMe();
      queryClient.setQueryData(authKeys.me, admin);
    },
    onError: (error) => showErrorToast(error, t),
  });
}
