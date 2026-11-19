// src\routes\ProtectedRoute.jsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { tokenStorage } from "@/shared/api";
import { useMe } from "@/features/auth";
export default function ProtectedRoute() {
  const location = useLocation();
  const me = useMe();
  if (!tokenStorage.hasToken())
    return <Navigate to="/login" state={{ from: location }} replace />;
  if (me.isLoading)
    return (
      <div className="flex items-center justify-center h-[50vh] py-10">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  if (me.isError || !me.data?.isActive) {
    tokenStorage.clearToken();
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
