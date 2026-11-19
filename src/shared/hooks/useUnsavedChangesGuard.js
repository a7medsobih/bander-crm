import { useEffect, useState } from "react";
import { useBlocker, useNavigate } from "react-router-dom";

/** Blocks in-app navigation and browser unloads while a form has unsaved work. */
export function useUnsavedChangesGuard(isDirty) {
  const navigate = useNavigate();
  const [allowNavigation, setAllowNavigation] = useState(false);
  const [navigationTarget, setNavigationTarget] = useState(null);
  const blocker = useBlocker(() => isDirty && !allowNavigation);

  useEffect(() => {
    if (!isDirty || allowNavigation) return undefined;

    const preventUnload = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", preventUnload);
    return () => window.removeEventListener("beforeunload", preventUnload);
  }, [allowNavigation, isDirty]);

  useEffect(() => {
    if (allowNavigation && navigationTarget) {
      navigate(navigationTarget, { replace: true });
    }
  }, [allowNavigation, navigate, navigationTarget]);

  const navigateSafely = (target) => {
    setAllowNavigation(true);
    setNavigationTarget(target);
  };

  return { blocker, navigateSafely };
}
