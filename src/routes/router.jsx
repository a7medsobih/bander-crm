import { createBrowserRouter } from "react-router-dom";

import AuthLayout from "@/layouts/AuthLayout";
import DashboardLayout from "@/layouts/DashboardLayout";
import HomePage from "../pages/HomePage";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import RouteError from "./RouteError";
import { LoginPage } from "@/features/auth";
import { CompaniesPage } from "@/features/companies";
import { UsersPage } from "@/features/users";
import { CustomersPage } from "@/features/customers";
import { OpportunitiesPage } from "@/features/opportunities";
import { ActivitiesPage } from "@/features/activities";

const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    errorElement: <RouteError />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: "/login",
            element: <LoginPage />,
          },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    errorElement: <RouteError />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            path: "/",
            element: <HomePage />,
          },
          { path: "/companies", element: <CompaniesPage /> },
          { path: "/users", element: <UsersPage /> },
          { path: "/customers", element: <CustomersPage /> },
          { path: "/opportunities", element: <OpportunitiesPage /> },
          { path: "/activities", element: <ActivitiesPage /> },
        ],
      },
    ],
  },
]);

export default router;
