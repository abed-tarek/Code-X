// Runs inside the hidden page that runs a student's tests, before their code.
// Expectations, spies and Testing Library are the real ones, so that messages
// and rules are the same as at work. Only the part of Vitest that collects and
// runs the tests is written here, because Vitest itself needs a computer.
import './inside';
import * as matchers from '@testing-library/jest-dom/matchers';
import * as testingLibrary from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { addCustomEqualityTesters, chai, JestAsymmetricMatchers, JestChaiExpect, JestExtend } from '@vitest/expect';
import * as spy from '@vitest/spy';
import type { TestResult } from '../live/page';

chai.use(JestExtend);
chai.use(JestChaiExpect);
chai.use(JestAsymmetricMatchers);
const expect = chai.expect as any;
expect.addEqualityTesters = (testers: any[]) => addCustomEqualityTesters(testers);
const { extend } = expect;
expect.extend = (added: object) => extend(expect, added);
expect.extend(matchers);

type Run = () => unknown;

interface Group {
  name: string;
  before: Run[];
  after: Run[];
  parent?: Group;
}

const top: Group = { name: '', before: [], after: [] };
let group = top;
const tests: { name: string; run: Run; group: Group; skipped?: boolean }[] = [];

/** From the outermost group to the one of the test. */
const groupsOf = (inner?: Group): Group[] => (inner ? [...groupsOf(inner.parent), inner] : []);

function describe(name: string, run: Run) {
  group = { name, before: [], after: [], parent: group };
  try {
    run();
  } finally {
    group = group.parent!;
  }
}

function test(name: string, run: Run) {
  tests.push({ name, run, group });
}
test.skip = (name: string, run: Run) => tests.push({ name, run, group, skipped: true });
test.each = (rows: unknown[]) => (name: string, run: (...values: unknown[]) => unknown) => {
  for (const row of rows) {
    const values = Array.isArray(row) ? row : [row];
    let next = 0;
    test(name.replace(/%[sdifjo]/g, () => String(values[next++])), () => run(...values));
  }
};

/** A test that waits longer than this has failed. */
const TIME_LIMIT = 3000;

const inTime = (run: Run) => {
  let timer: ReturnType<typeof setTimeout>;
  const late = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Test timed out in ${TIME_LIMIT}ms.`)), TIME_LIMIT);
  });
  return Promise.race([Promise.resolve().then(run), late]).finally(() => clearTimeout(timer));
};

/** Runs everything that was collected, one test after the other. */
async function run(placeOf: (error: unknown) => { file?: string; line?: number }): Promise<TestResult[]> {
  const results: TestResult[] = [];
  for (const { name, run: body, group: inner, skipped } of tests) {
    if (skipped) continue;
    const groups = groupsOf(inner);
    let error: any;
    try {
      for (const { before } of groups) for (const step of before) await inTime(step);
      await inTime(body);
    } catch (thrown) {
      error = thrown ?? new Error('Failed');
    }
    try {
      for (const { after } of [...groups].reverse()) for (const step of after) await inTime(step);
    } catch (thrown) {
      error ??= thrown;
    }
    testingLibrary.cleanup();
    results.push({
      name: [...groups.map((item) => item.name), name].filter(Boolean).join(' › '),
      passed: error === undefined,
      ...(error !== undefined && { message: String(error?.message ?? error), ...placeOf(error) }),
    });
  }
  return results;
}

const vitest = {
  describe,
  test,
  it: test,
  expect,
  beforeEach: (step: Run) => void group.before.push(step),
  afterEach: (step: Run) => void group.after.unshift(step),
  vi: { fn: spy.fn, spyOn: spy.spyOn, clearAllMocks: spy.clearAllMocks, resetAllMocks: spy.resetAllMocks, restoreAllMocks: spy.restoreAllMocks },
};

const scope = globalThis as any;
Object.assign(scope.codexModules, {
  vitest,
  '@testing-library/react': {
    ...testingLibrary,
    // The library makes its own when it loads, and here that is before the page has a body.
    get screen() {
      return { ...testingLibrary.within(document.body), debug: () => console.log(testingLibrary.prettyDOM(document.body, undefined, { highlight: false })) };
    },
  },
  '@testing-library/user-event': { default: userEvent, userEvent },
  // It adds its expectations when it is imported. They are already there.
  '@testing-library/jest-dom/vitest': {},
});
scope.codexRunTests = run;
