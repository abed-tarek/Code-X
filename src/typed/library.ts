import router from '../react/router.d.txt?raw';
import testingLibrary from '../react/testing-library.d.txt?raw';
import userEvent from '../react/user-event.d.txt?raw';
import vitest from '../react/vitest.d.txt?raw';
import { LIB, type Library } from './checker';

const texts = import.meta.glob<string>(
  ['/node_modules/typescript/lib/lib.{es5,es2015,es2016,es2017,es2018,es2019,es2020,es2021,es2022,decorators}*.d.ts', '/node_modules/typescript/lib/lib.dom.d.ts', '!/**/*.full.d.ts'],
  { query: '?raw', import: 'default', eager: true },
);

const react = import.meta.glob<string>(['/node_modules/@types/react/{index,global,jsx-runtime}.d.ts', '/node_modules/csstype/index.d.ts'], { query: '?raw', import: 'default', eager: true });

/** What TypeScript knows about JavaScript, the browser and React before it reads any code. */
export const library: Library = {
  ...Object.fromEntries(Object.entries(texts).map(([path, text]) => [`${LIB}${path.split('/').pop()}`, text])),
  ...Object.fromEntries(Object.entries(react).map(([path, text]) => [path.replace('@types/', ''), text])),
  '/node_modules/react-router/index.d.ts': router,
  '/node_modules/vitest/index.d.ts': vitest,
  '/node_modules/@testing-library/react/index.d.ts': testingLibrary,
  '/node_modules/@testing-library/user-event/index.d.ts': userEvent,
  '/node_modules/@testing-library/jest-dom/vitest.d.ts': 'export {};',
};
