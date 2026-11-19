import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useEffect } from "react";
import router from "@/routes/router";
import { setUnauthorizedHandler } from "@/shared/api";
import { queryClient } from "../queryClient";
import { ThemeProvider } from "./ThemeProvider";
import ToastProvider from "./ToastProvider";
function UnauthorizedBridge() { useEffect(() => { setUnauthorizedHandler(() => { queryClient.clear(); return router.navigate("/login", { replace: true }); }); return () => setUnauthorizedHandler(null); }, []); return null; }
export function AppProviders({ children }) { return <QueryClientProvider client={queryClient}><ThemeProvider><UnauthorizedBridge />{children}</ThemeProvider><ReactQueryDevtools /><ToastProvider /></QueryClientProvider>; }
