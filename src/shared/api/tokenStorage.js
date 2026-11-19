import Cookies from "js-cookie";

const TOKEN_KEY = "bander_admin_token";
const cookieOptions = {
  expires: 1,
  sameSite: "strict",
  secure: import.meta.env.PROD,
};

export const tokenStorage = {
  getToken: () => Cookies.get(TOKEN_KEY) ?? null,
  setToken: (token) => Cookies.set(TOKEN_KEY, token, cookieOptions),
  clearToken: () =>
    Cookies.remove(TOKEN_KEY, {
      sameSite: "strict",
      secure: import.meta.env.PROD,
    }),
  hasToken: () => Boolean(Cookies.get(TOKEN_KEY)),
};
