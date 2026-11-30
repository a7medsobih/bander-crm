import { useEffect, useState } from "react";

/** Keeps the typed value separate from the value used in server queries. */
export function useDebouncedSearch(delay = 400) {
  const [value, setValue] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(value.trim()), delay);
    return () => window.clearTimeout(timer);
  }, [value, delay]);

  const reset = () => {
    setValue("");
    setSearch("");
  };

  return { value, setValue, search, isDebouncing: value.trim() !== search, reset };
}
