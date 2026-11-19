import { useLocation, useNavigate } from "react-router-dom";
import { LoginForm } from "../components/LoginForm";
import { useLogin } from "../hooks/useLogin";
export default function LoginPage() {
  const login = useLogin();
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <LoginForm
      pending={login.isPending}
      onSubmit={async (values) => {
        try {
          await login.mutateAsync(values);
          navigate(location.state?.from?.pathname || "/", { replace: true });
        } catch {
          return undefined;
        }
      }}
    />
  );
}
