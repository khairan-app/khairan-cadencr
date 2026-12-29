import { CadencrError } from "@cadencr/tab-sdk";
import type { ListenState } from "./types";

export type StenoFailure =
  | { kind: "missing" }
  | { kind: "outdated" }
  | { kind: "failed"; message: string }
  | { kind: "host"; code: string; message: string };

export class StenoError extends Error {
  readonly failure: StenoFailure;
  constructor(failure: StenoFailure) {
    super(failure.kind === "failed" || failure.kind === "host" ? failure.message : failure.kind);
    this.name = "StenoError";
    this.failure = failure;
  }
}

export interface ExecLike {
  exec: {
    run(
      program: string,
      args?: string[],
      o?: { timeoutMs?: number },
    ): Promise<{ exitCode: number | null; success: boolean; stdout: string; stderr: string }>;
  };
}

export interface Steno {
  listenStatus(): Promise<ListenState>;
  listenStart(o: { title?: string; projectId?: number }): Promise<void>;
  listenStop(): Promise<void>;
  call<T>(tool: string, args?: Record<string, unknown>): Promise<T>;
}

// Never Sténo 1.x's `steno`: a Khairan installed from its .dmg leaves that command in place, and it
// no longer finds the user's meetings.
const PROGRAM = "khairan";
const READ_TIMEOUT_MS = 20_000;
const LISTEN_TIMEOUT_MS = 30_000;

export function createSteno(client: ExecLike, opts: { maxConcurrent?: number } = {}): Steno {
  const max = opts.maxConcurrent ?? 3;
  let running = 0;
  const waiting: (() => void)[] = [];

  async function acquire(): Promise<void> {
    if (running < max) {
      running++;
      return;
    }
    // The slot is handed over by release(), which keeps `running` unchanged.
    await new Promise<void>((resolve) => waiting.push(resolve));
  }
  function release(): void {
    const next = waiting.shift();
    if (next) next();
    else running--;
  }

  async function run(args: string[], timeoutMs: number): Promise<string> {
    await acquire();
    try {
      const out = await client.exec.run(PROGRAM, args, { timeoutMs });
      if (out.exitCode !== 0 || !out.success) throw new StenoError(classify(out.exitCode, out.stderr));
      return out.stdout;
    } catch (e) {
      if (!(e instanceof CadencrError)) throw e;
      throw new StenoError(
        e.code === "PLUGIN_EXEC_NOT_FOUND" ? { kind: "missing" } : { kind: "host", code: e.code, message: e.message },
      );
    } finally {
      release();
    }
  }

  function parse<T>(stdout: string): T {
    try {
      return JSON.parse(stdout.trim()) as T;
    } catch {
      throw new StenoError({ kind: "failed", message: `${PROGRAM} did not print JSON` });
    }
  }

  return {
    async listenStatus() {
      return parse<ListenState>(await run(["listen", "status"], READ_TIMEOUT_MS));
    },
    async listenStart({ title, projectId }) {
      const args = ["listen", "start"];
      const trimmed = title?.trim();
      if (trimmed) args.push("--title", trimmed);
      if (projectId !== undefined) args.push("--project", String(projectId));
      await run(args, LISTEN_TIMEOUT_MS);
    },
    async listenStop() {
      await run(["listen", "stop"], LISTEN_TIMEOUT_MS);
    },
    async call<T>(tool: string, args?: Record<string, unknown>) {
      const argv = ["mcp", "call", tool];
      if (args !== undefined) argv.push("--args", JSON.stringify(args));
      return parse<T>(await run(argv, READ_TIMEOUT_MS));
    },
  };
}

function classify(exitCode: number | null, stderr: string): StenoFailure {
  // clap exits with status 2 on a usage error: an older CLI without the subcommand.
  if (exitCode === 2 && /unrecognized subcommand|unexpected argument/.test(stderr)) return { kind: "outdated" };
  const message = stderr.trim().replace(/^(Erreur|Error)\s*:\s*/, "");
  return { kind: "failed", message: message !== "" ? message : `${PROGRAM} ended with status ${exitCode ?? "signal"}` };
}
