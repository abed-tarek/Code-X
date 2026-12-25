import { createChecker, type Checker } from './checker';
import { library } from './library';

const checker = createChecker(library);

onmessage = ({ data: { id, method, args } }: MessageEvent<{ id: number; method: keyof Checker; args: unknown[] }>) => {
  postMessage({ id, answer: (checker[method] as (...args: unknown[]) => unknown)(...args) });
};
