export type SandboxWorkerRequest = { id: number; type: "eval"; expr: string };

export type SandboxWorkerResponse =
  | { id: number; ok: true; value: number }
  | { id: number; ok: false; error: string };
