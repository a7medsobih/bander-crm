import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { showErrorToast } from "@/shared/lib/showErrorToast";
import { authRepository } from "../api/authRepository";
import { authKeys } from "../constants/authKeys";
export function useLogin() {
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  return useMutation({
    mutationFn: authRepository.login,
    onSuccess: async () => {
      // Login only returns user data; verify that the httpOnly session cookie
      // was actually stored before allowing a protected route to render.
      const user = await queryClient.fetchQuery({
        queryKey: authKeys.me,
        queryFn: authRepository.getMe,
        staleTime: 0,
      });
      queryClient.setQueryData(authKeys.me, user);
    },
    onError: (error) => showErrorToast(error, t),
  });
}
