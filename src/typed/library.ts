import type { Library } from './checker';

const texts = import.meta.glob<string>(
  ['/node_modules/typescript/lib/lib.{es5,es2015,es2016,es2017,es2018,es2019,es2020,es2021,es2022,decorators}*.d.ts', '/node_modules/typescript/lib/lib.dom.d.ts', '!/**/*.full.d.ts'],
  { query: '?raw', import: 'default', eager: true },
);

/** What TypeScript knows about JavaScript and the browser before it reads any code. */
export const library: Library = Object.fromEntries(Object.entries(texts).map(([path, text]) => [path.split('/').pop()!, text]));
