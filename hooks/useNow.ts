import { useEffect, useState } from "react";

/** Current time in ms, or null until mounted so server and client markup match. */
export function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => setNow(Date.now()), []);
  return now;
}
