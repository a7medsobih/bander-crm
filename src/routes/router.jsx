import { createBrowserRouter } from "react-router-dom";

import AuthLayout from "@/layouts/AuthLayout";
import DashboardLayout from "@/layouts/DashboardLayout";
import HomePage from "../pages/HomePage";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import RouteError from "./RouteError";
import { LoginPage } from "@/features/auth";
import { TeamPage } from "@/features/team";
import { CompaniesPage } from "@/features/companies";
import { NewsEditorPage, NewsPage } from "@/features/news";
import { JobEditorPage, JobsPage } from "@/features/jobs";
import { ApplicationsPage } from "@/features/applications";
import { SettingsPage } from "@/features/settings";
import { ContactMessagesPage } from "@/features/contact-messages";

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
          { path: "/team", element: <TeamPage /> },
          { path: "/companies", element: <CompaniesPage /> },
          { path: "/news", element: <NewsPage /> },
          { path: "/news/new", element: <NewsEditorPage mode="create" /> },
          { path: "/news/:id", element: <NewsEditorPage mode="edit" /> },
          { path: "/jobs", element: <JobsPage /> },
          { path: "/jobs/new", element: <JobEditorPage mode="create" /> },
          { path: "/jobs/:id", element: <JobEditorPage mode="edit" /> },
          { path: "/applications", element: <ApplicationsPage /> },
          { path: "/settings", element: <SettingsPage /> },
          { path: "/contact-messages", element: <ContactMessagesPage /> },
        ],
      },
    ],
  },
]);

export default router;
