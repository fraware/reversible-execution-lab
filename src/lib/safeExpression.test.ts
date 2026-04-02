import { describe, expect, it } from "vitest";
import { evaluateSafeNumericExpression } from "./safeExpression";

describe("evaluateSafeNumericExpression", () => {
  it("evaluates arithmetic", () => {
    expect(evaluateSafeNumericExpression("2 + 3 * 4")).toBe(14);
    expect(evaluateSafeNumericExpression("(2 + 3) * 4")).toBe(20);
    expect(evaluateSafeNumericExpression("10 / 4")).toBe(2.5);
  });

  it("handles unary minus", () => {
    expect(evaluateSafeNumericExpression("-5 + 2")).toBe(-3);
    expect(evaluateSafeNumericExpression("(-3) * 2")).toBe(-6);
  });

  it("rejects invalid input", () => {
    expect(() => evaluateSafeNumericExpression("foo")).toThrow();
    expect(() => evaluateSafeNumericExpression("1 + alert(1)")).toThrow();
  });
});
