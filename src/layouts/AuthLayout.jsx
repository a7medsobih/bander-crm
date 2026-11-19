import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-muted px-4 py-10">
      <div className="absolute -top-24 start-10 size-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -bottom-28 end-8 size-80 rounded-full bg-accent/30 blur-3xl" />

      <div className="relative z-10 w-full max-w-(--bander-width-auth-card)">
        <Outlet />
      </div>
    </main>
  );
}
