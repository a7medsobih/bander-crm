import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authRepository } from "../api/authRepository";
export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authRepository.logout,
    onSettled: () => {
      queryClient.clear();
    },
  });
}
