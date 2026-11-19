import {
  Building2,
  CalendarCheck2,
  LayoutDashboard,
  Target,
  UserRoundCog,
  UsersRound,
} from "lucide-react";

export const dashboardNavigationItems = [
  {
    key: "dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    key: "customers",
    path: "/customers",
    icon: UsersRound,
  },
  {
    key: "companies",
    path: "/companies",
    icon: Building2,
  },
  {
    key: "opportunities",
    path: "/opportunities",
    icon: Target,
  },
  {
    key: "activities",
    path: "/activities",
    icon: CalendarCheck2,
  },
  {
    key: "users",
    path: "/users",
    icon: UserRoundCog,
  },
];
