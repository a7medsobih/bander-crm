import { useQuery } from "@tanstack/react-query";
import { authRepository } from "../api/authRepository";
import { authKeys } from "../constants/authKeys";
export const useMe = () =>
  useQuery({
    queryKey: authKeys.me,
    queryFn: authRepository.getMe,
    retry: false,
    staleTime: 5 * 60_000,
    refetchOnWindowFocus: false,
  });
