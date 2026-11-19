import { BriefcaseBusiness, Building2, FileText, LayoutDashboard, Mail, Newspaper, Settings, Users } from "lucide-react";

export const dashboardNavigationItems = [
  {
    key: "dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    key: "team",
    path: "/team",
    icon: Users,
  },
  {
    key: "companies",
    path: "/companies",
    icon: Building2,
  },
  {
    key: "news",
    path: "/news",
    icon: Newspaper,
  },
  { key: "jobs", path: "/jobs", icon: BriefcaseBusiness },
  { key: "applications", path: "/applications", icon: FileText },
  { key: "contactMessages", path: "/contact-messages", icon: Mail },
  {
    key: "settings",
    path: "/settings",
    icon: Settings,
  },
];
