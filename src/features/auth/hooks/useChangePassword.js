import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { showErrorToast } from "@/shared/lib/showErrorToast";
import { authRepository } from "../api/authRepository";
export function useChangePassword() {
  const { t } = useTranslation();
  return useMutation({
    mutationFn: authRepository.changePassword,
    onSuccess: () => toast.success(t("auth:settings.passwordChanged")),
    onError: (error) => showErrorToast(error, t),
  });
}
