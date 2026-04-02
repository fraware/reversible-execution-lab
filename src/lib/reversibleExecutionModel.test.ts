import { describe, expect, it } from "vitest";
import { clampIndex, createSnapshot } from "./reversibleExecutionModel";

describe("reversibleExecutionModel", () => {
  it("createSnapshot is immutable-shaped", () => {
    const s = createSnapshot(3, { a: 1 }, 0);
    expect(s.line).toBe(3);
    expect(s.payload).toEqual({ a: 1 });
    expect(s.id).toContain("snap-");
  });

  it("clampIndex bounds", () => {
    expect(clampIndex(5, 0)).toBe(0);
    expect(clampIndex(1, 3)).toBe(1);
    expect(clampIndex(10, 3)).toBe(2);
  });
});
