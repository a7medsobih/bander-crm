// src\routes\ProtectedRoute.jsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useMe } from "@/features/auth";
export default function ProtectedRoute() {
  const location = useLocation();
  const me = useMe();
  if (me.isLoading)
    return (
      <div className="flex items-center justify-center h-[50vh] py-10">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  if (me.isError || !me.data?.isActive) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <Outlet />;
}
