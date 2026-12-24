import type { Lesson } from '../types';

// Every other file in this folder is one lesson, named after its id in
// curriculum.ts. Adding the file is all it takes to open that lesson. Each one
// loads only when a student opens it, so the library can grow freely.
const files = import.meta.glob<{ default: Lesson }>(['./*.ts', '!./index.ts']);

const loaders = new Map(
  Object.entries(files).map(([path, load]) => [path.replace(/^\.\/|\.ts$/g, ''), load] as const),
);

export const writtenLessonIds: ReadonlySet<string> = new Set(loaders.keys());

export async function loadLesson(id: string): Promise<Lesson> {
  const load = loaders.get(id);
  if (!load) throw new Error(`Lesson "${id}" has not been written yet`);
  return (await load()).default;
}
