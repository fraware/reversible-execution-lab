import { evaluateSafeNumericExpression } from "@/lib/safeExpression";
import type { SandboxWorkerRequest, SandboxWorkerResponse } from "@/types/sandbox";

self.onmessage = (e: MessageEvent<SandboxWorkerRequest>) => {
  const msg = e.data;
  if (msg.type !== "eval") return;
  try {
    const value = evaluateSafeNumericExpression(msg.expr);
    const out: SandboxWorkerResponse = { id: msg.id, ok: true, value };
    self.postMessage(out);
  } catch (err) {
    const out: SandboxWorkerResponse = {
      id: msg.id,
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    };
    self.postMessage(out);
  }
};
