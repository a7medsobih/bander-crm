import toast from "react-hot-toast";
import { getErrorMessage } from "@/shared/api";

let lastMessage = null;
export function showErrorToast(error, t) {
  // Prefer the API's own message, which can name the invalid multipart field.
  const message =
    error?.response?.data?.message ||
    error?.message ||
    getErrorMessage(error, t);
  if (message !== lastMessage) toast.error(message);
  lastMessage = message;
  window.setTimeout(() => {
    lastMessage = null;
  }, 1500);
  return message;
}
