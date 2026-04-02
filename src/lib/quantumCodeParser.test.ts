import { describe, expect, it } from "vitest";
import { parseQuantumCode } from "./quantumCodeParser";

describe("parseQuantumCode", () => {
  it("parses qubits and gates", () => {
    const src = `
qubits 2
name "Test"
H(0)
CNOT(0, 1)
`;
    const c = parseQuantumCode(src);
    expect(c).not.toBeNull();
    expect(c!.qubits).toBe(2);
    expect(c!.gates.length).toBe(2);
    expect(c!.gates[0].type).toBe("H");
  });
});
