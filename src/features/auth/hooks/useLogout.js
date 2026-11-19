import { useMutation, useQueryClient } from "@tanstack/react-query";
import { tokenStorage } from "@/shared/api";
import { authRepository } from "../api/authRepository";
export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authRepository.logout,
    onSettled: () => {
      tokenStorage.clearToken();
      queryClient.clear();
    },
  });
}
