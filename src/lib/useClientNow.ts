// A client hook that returns the current Date from the browser's clock,
// or null while rendering on the server (and during hydration).
// It re-renders once a minute, which keeps the "now" marker on the
// schedule grid accurate without any setState-in-effect bookkeeping.

import { useSyncExternalStore } from "react";

function subscribeToClock(onStoreChange: () => void): () => void {
  const interval = setInterval(onStoreChange, 60_000);
  return () => clearInterval(interval);
}

export function useClientNow(): Date | null {
  // The snapshot only changes when the minute flips, which is what
  // triggers the re-render. 0 is the "server" placeholder.
  const minuteTick = useSyncExternalStore(
    subscribeToClock,
    () => Math.floor(Date.now() / 60_000),
    () => 0,
  );
  return minuteTick === 0 ? null : new Date();
}
