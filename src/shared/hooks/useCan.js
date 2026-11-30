import { useMe } from "@/features/auth";

export function useCan(permission) {
  const { data: user, isLoading } = useMe();
  return { can: Boolean(user?.permissions?.includes(permission)), isLoading };
}
