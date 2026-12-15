import { describe, expect, it } from "vitest";
import { createAccountClock } from "./display-time";

describe("account clock", () => {
  it("shows Kolkata's half-hour offset and crosses midnight without shifting the instant", () => {
    const clock = createAccountClock("Asia/Kolkata");
    const instant = new Date("2026-12-01T20:00:00Z");
    expect(clock.exact.format(instant)).toContain("2 Dec 2026");
    expect(clock.exact.format(instant)).toContain("01:30:00 GMT+5:30");
    expect(clock.shortTime.format(instant)).toBe("01:30");
  });

  it("distinguishes the two occurrences of the same local hour when daylight saving ends", () => {
    const clock = createAccountClock("America/New_York");
    const first = new Date("2026-11-01T05:30:00Z");
    const second = new Date("2026-11-01T06:30:00Z");
    expect(clock.exact.format(first)).toContain("01:30:00 GMT-4");
    expect(clock.exact.format(second)).toContain("01:30:00 GMT-5");
  });

  it("falls back to UTC when the environment does not recognize a saved zone", () => {
    const clock = createAccountClock("Unknown/City");
    expect(clock.timeZone).toBe("UTC");
    expect(clock.shortTime.format(new Date("2026-01-01T04:30:00Z"))).toBe("04:30");
  });
});
