import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import Logo from "@/shared/components/layout/Logo";
import { loginSchema } from "../schemas/loginSchema";

export function LoginForm({ onSubmit, pending }) {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) });
  const errorText = (error) => (error?.message ? t(error.message) : null);
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-2xl mx-auto space-y-5 rounded-2xl border bg-card p-8 shadow-soft"
    >
      <div className="text-center">
        <Logo alt={t("common:brand")} className="mx-auto mb-4 h-20" />
        <h1 className="text-2xl font-bold text-card-foreground">
          {t("auth:loginTitle")}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {t("auth:loginDescription")}
        </p>
      </div>
      <label className="block text-sm font-semibold text-card-foreground">
        {t("auth:email")}
        <span className="ms-1 text-destructive" aria-hidden="true">
          *
        </span>
        <input
          disabled={pending}
          autoComplete="username"
          type="email"
          {...register("email")}
          className="mt-2 h-12 w-full rounded-xl border bg-background px-4"
        />
        {errorText(errors.email) && (
          <span className="text-sm text-destructive">
            {errorText(errors.email)}
          </span>
        )}
      </label>
      <label className="block text-sm font-semibold text-card-foreground">
        {t("auth:password")}
        <span className="ms-1 text-destructive" aria-hidden="true">
          *
        </span>
        <span className="relative mt-2 block">
          <input
            disabled={pending}
            autoComplete="current-password"
            type={visible ? "text" : "password"}
            {...register("password")}
            className="h-12 w-full rounded-xl border bg-background px-4 pe-12"
          />
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            className="absolute end-3 top-3"
          >
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </span>
        {errorText(errors.password) && (
          <span className="text-sm text-destructive">
            {errorText(errors.password)}
          </span>
        )}
      </label>
      <button
        disabled={pending}
        className="h-12 w-full rounded-xl bg-primary font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
      >
        {pending ? t("auth:signingIn") : t("auth:login")}
      </button>
    </form>
  );
}
