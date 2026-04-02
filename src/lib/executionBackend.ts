import type { ExecutionState } from "@/types/debugger";
import { executeCode, type ExecuteCodeOptions } from "@/lib/executionEngine";

export type { ExecuteCodeOptions };

export interface ExecutionBackend {
  execute(
    code: string,
    onStateChange: (state: ExecutionState) => void,
    options?: ExecuteCodeOptions
  ): Promise<ExecutionState[]>;
}

export const lineScanExecutionBackend: ExecutionBackend = {
  execute: executeCode,
};
