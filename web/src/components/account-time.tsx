"use client";

import { createContext, type ReactNode, useContext, useMemo, useSyncExternalStore } from "react";
import { createAccountClock } from "../account/display-time";

const AccountTimeContext = createContext<{ clock: ReturnType<typeof createAccountClock> | null }>({
  clock: null,
});

// Re-read the device zone on return to the tab, including after travel.
function subscribeDeviceZone(notify: () => void) {
  window.addEventListener("focus", notify);
  return () => window.removeEventListener("focus", notify);
}

function deviceZone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
}

export function AccountTimeProvider({ children }: { children: ReactNode }) {
  // Node and browsers can format the same offset differently even in UTC.
  // Use the fixed ISO fallback until the browser can format it locally.
  const detected = useSyncExternalStore(subscribeDeviceZone, deviceZone, () => null);
  const value = useMemo(() => ({
    clock: detected === null ? null : createAccountClock(detected),
  }), [detected]);
  return <AccountTimeContext.Provider value={value}>{children}</AccountTimeContext.Provider>;
}

export function useAccountTime() {
  return useContext(AccountTimeContext);
}

export function AccountTime({ value, children }: { value: number | string | Date; children?: ReactNode }) {
  const { clock } = useAccountTime();
  const date = new Date(value);
  const iso = date.toISOString();
  const exact = clock?.exact.format(date) ?? `${iso.slice(0, 19).replace("T", " ")} UTC`;
  return <time dateTime={iso} title={exact}>{children ?? exact}</time>;
}
