/** Format observed instants for display. Availability days are calculated separately in UTC. */
export function createAccountClock(preferredZone: string) {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric", month: "short", day: "numeric", hour: "2-digit",
    minute: "2-digit", second: "2-digit", hourCycle: "h23", timeZoneName: "shortOffset",
  };
  let timeZone = preferredZone;
  let exact: Intl.DateTimeFormat;
  try {
    exact = new Intl.DateTimeFormat("en-GB", { ...options, timeZone });
  } catch {
    // An older browser can lack a zone supported by the server.
    timeZone = "UTC";
    exact = new Intl.DateTimeFormat("en-GB", { ...options, timeZone });
  }
  return {
    timeZone,
    exact,
    shortTime: new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }),
    shortDay: new Intl.DateTimeFormat("en-GB", { timeZone, day: "numeric", month: "short" }),
  };
}
