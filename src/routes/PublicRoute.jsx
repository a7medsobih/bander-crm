import { Navigate, Outlet } from "react-router-dom";
import { useMe } from "@/features/auth";

export default function PublicRoute() {
  const me = useMe();

  if (me.isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="size-10 animate-spin rounded-full border-4 border-gray-300 border-t-primary" />
      </div>
    );
  }

  if (me.data?.isActive) return <Navigate to="/" replace />;

  return <Outlet />;
}
