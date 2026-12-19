import { useEffect, useState } from "react";

// Free hosting sleeps when idle; tell the user why the first request is slow
export function useSlowHint(active: boolean, delayMs = 4000) {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    if (!active) return;

    const timer = setTimeout(() => setSlow(true), delayMs);

    return () => {
      clearTimeout(timer);
      setSlow(false);
    };
  }, [active, delayMs]);

  return slow;
}
