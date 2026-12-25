import { buildProgram, lineInCode, type Probe, type Report } from './program';

const TIME_LIMIT = 2000;
/** Starting a worker can be slow on an old phone. */
const START_LIMIT = 10_000;

export interface CodeRun {
  lines: string[];
  probes: (Probe | null)[];
  problem?: { kind: 'error'; message: string; line: number } | { kind: 'endless' } | { kind: 'blocked' };
}

/** Runs the code in a worker: it can't reach the page, and a loop that never
 *  ends can be stopped without freezing anything. */
export function runCode(code: string, probes: string[] = []): Promise<CodeRun> {
  return new Promise((resolve) => {
    const lines: string[] = [];
    const url = URL.createObjectURL(new Blob([buildProgram(code, probes)], { type: 'text/javascript' }));
    let worker: Worker | undefined;
    let timer = 0;

    const finish = (rest: Pick<CodeRun, 'problem'> & { probes?: CodeRun['probes'] }) => {
      clearTimeout(timer);
      worker?.terminate();
      URL.revokeObjectURL(url);
      resolve({ lines, probes: [], ...rest });
    };

    timer = window.setTimeout(() => finish({ problem: { kind: 'blocked' } }), START_LIMIT);
    try {
      worker = new Worker(url);
    } catch {
      finish({ problem: { kind: 'blocked' } });
      return;
    }
    worker.onmessage = ({ data }: MessageEvent<Report>) => {
      if (data.type === 'line') lines.push(data.text);
      else if (data.type === 'flood') finish({ problem: { kind: 'endless' } });
      else if (data.type === 'done') finish({ probes: data.probes });
      else {
        clearTimeout(timer);
        timer = window.setTimeout(() => finish({ problem: { kind: 'endless' } }), TIME_LIMIT);
      }
    };
    worker.onerror = (event) => {
      event.preventDefault();
      const message = event.message?.replace(/^Uncaught /, '');
      finish({ problem: message ? { kind: 'error', message, line: lineInCode(event.lineno, code) } : { kind: 'blocked' } });
    };
  });
}
