import { useCan } from "@/shared/hooks/useCan";

export function Can({ permission, children, fallback = null }) {
  const { can } = useCan(permission);
  return can ? children : fallback;
}
