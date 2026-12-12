import { describe, expect, it } from "vitest";
import { initialCalcState, isUnlock, pressKey } from "@/lib/calculator";

const run = (keys: string) =>
  [...keys].reduce((s, k) => pressKey(s, k), initialCalcState).display;

describe("calculator", () => {
  it("adds, subtracts, multiplies and divides", () => {
    expect(run("12+7=")).toBe("19");
    expect(run("9-4=")).toBe("5");
    expect(run("6×7=")).toBe("42");
    expect(run("8÷2=")).toBe("4");
  });
  it("chains operations and handles decimals", () => {
    expect(run("2+3×4=")).toBe("20");
    expect(run("0.1+0.2=")).toBe("0.3");
  });
  it("shows an error when dividing by zero", () => {
    expect(run("5÷0=")).toBe("Error");
  });
  it("unlocks only when 836 is on screen and = is pressed", () => {
    const typed = (keys: string) => [...keys].reduce((s, k) => pressKey(s, k), initialCalcState);
    expect(isUnlock(typed("836"), "=")).toBe(true);
    expect(isUnlock(typed("836"), "+")).toBe(false);
    expect(isUnlock(typed("835"), "=")).toBe(false);
    expect(isUnlock(typed("800+36"), "=")).toBe(false);
  });
});
