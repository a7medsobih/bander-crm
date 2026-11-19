import { Navigate, Outlet } from "react-router-dom";
import { tokenStorage } from "@/shared/api";
import { useMe } from "@/features/auth";
export default function PublicRoute() { const me = useMe(); if (tokenStorage.hasToken() && me.data?.isActive) return <Navigate to="/" replace />; return <Outlet />; }
