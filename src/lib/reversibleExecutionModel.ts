/**
 * Formal reversible timeline: forward execution appends immutable snapshots;
 * stepping backward is an index move into `frames` (no re-execution).
 */
export interface ExecutionSnapshot<T> {
  readonly id: string;
  readonly line: number;
  readonly payload: T;
  readonly createdAt: number;
}

export function createSnapshot<T>(line: number, payload: T, seq: number): ExecutionSnapshot<T> {
  return {
    id: `snap-${seq}-${Date.now()}`,
    line,
    payload,
    createdAt: Date.now(),
  };
}

export function clampIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return Math.max(0, Math.min(index, length - 1));
}
