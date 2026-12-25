import type { Checker } from './checker';

/** More than a slow phone needs to load the compiler and read some code. */
const TIME_LIMIT = 60_000;

interface Waiting {
  resolve: (answer: any) => void;
  reject: (reason: Error) => void;
  timer: number;
}

let worker: Promise<Worker> | undefined;
let count = 0;
const waiting = new Map<number, Waiting>();

/** Gives up on everything that was asked. The next question starts a new worker. */
function stop() {
  void worker?.then((old) => old.terminate(), () => {});
  worker = undefined;
  for (const { reject, timer } of waiting.values()) {
    clearTimeout(timer);
    reject(new Error('The type checker stopped'));
  }
  waiting.clear();
}

async function start(): Promise<Worker> {
  // The preview is one file, so its worker has to be inside.
  const { default: Compiler } = await (import.meta.env.MODE === 'preview' ? import('./worker?worker&inline') : import('./worker?worker'));
  const next = new Compiler();
  next.onmessage = ({ data }: MessageEvent<{ id: number; answer: unknown }>) => {
    const entry = waiting.get(data.id);
    if (!entry) return;
    waiting.delete(data.id);
    clearTimeout(entry.timer);
    entry.resolve(data.answer);
  };
  next.onerror = stop;
  return next;
}

/** Asks the compiler, which works in the background so that typing stays smooth. */
export function ask<M extends keyof Checker>(method: M, ...args: Parameters<Checker[M]>): Promise<ReturnType<Checker[M]>> {
  worker ??= start();
  return new Promise((resolve, reject) => {
    const id = ++count;
    waiting.set(id, { resolve, reject, timer: window.setTimeout(stop, TIME_LIMIT) });
    worker!.then((ready) => ready.postMessage({ id, method, args }), stop);
  });
}
