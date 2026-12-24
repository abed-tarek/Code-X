import { beforeEach, describe, expect, it } from 'vitest';
import { createAccountStore, type AccountTables, type LessonRow, type ProfileRow } from './accountStore';
import { completeLesson, emptyProgress, mergeProgress } from './model';
import { browserStore } from './store';

const memory = new Map<string, string>();
globalThis.localStorage = {
  getItem: (key: string) => memory.get(key) ?? null,
  setItem: (key: string, value: string) => void memory.set(key, value),
  removeItem: (key: string) => void memory.delete(key),
} as Storage;

function fakeTables() {
  const lessons = new Map<string, LessonRow>();
  const state = { online: true, profile: null as ProfileRow | null, writes: [] as string[][] };
  const online = () => {
    if (!state.online) throw new Error('offline');
  };
  const tables: AccountTables = {
    async read() {
      online();
      return { profile: state.profile, lessons: [...lessons.values()] };
    },
    async writeProfile(profile) {
      online();
      state.profile = profile;
    },
    async writeLessons(rows) {
      online();
      state.writes.push(rows.map((row) => row.lesson_id));
      rows.forEach((row) => lessons.set(row.lesson_id, row));
    },
  };
  return { state, lessons, tables };
}

const day = (n: number) => new Date(Date.UTC(2026, 0, n));
beforeEach(() => memory.clear());

describe('mergeProgress', () => {
  it('keeps every lesson, the first date and the best score', () => {
    const phone = completeLesson(completeLesson(emptyProgress, 'a', 1, 3, day(1)), 'b', 2, 3, day(2));
    const laptop = completeLesson(emptyProgress, 'a', 3, 3, day(5));
    const merged = mergeProgress(phone, laptop);
    expect(merged.lessons.a).toEqual({ completedAt: day(1).toISOString(), correct: 3, questions: 3 });
    expect(Object.keys(merged.lessons)).toEqual(['a', 'b']);
  });
});

describe('account store', () => {
  it('moves a visitor’s progress into the account, and out of the shared browser', async () => {
    const { tables, lessons } = fakeTables();
    await browserStore.save(completeLesson(emptyProgress, 'a', 3, 3, day(1)));
    const store = createAccountStore('u1', tables);
    await store.save(await store.load());
    expect([...lessons.keys()]).toEqual(['a']);
    expect(await browserStore.load()).toEqual(emptyProgress);
    expect(memory.size).toBe(0);
  });

  it('sends only what changed, so another device’s lessons survive', async () => {
    const { tables, state, lessons } = fakeTables();
    const phone = createAccountStore('u1', tables);
    const laptop = createAccountStore('u1', tables);
    const onPhone = await phone.load();
    const onLaptop = await laptop.load();
    await phone.save(completeLesson(onPhone, 'a', 3, 3, day(1)));
    await laptop.save(completeLesson(onLaptop, 'b', 3, 3, day(1)));
    expect([...lessons.keys()].sort()).toEqual(['a', 'b']);
    expect(state.writes).toEqual([['a'], ['b']]);
  });

  it('keeps unsent progress in the browser and sends it on the next visit', async () => {
    const { tables, state, lessons } = fakeTables();
    const store = createAccountStore('u1', tables);
    const start = await store.load();
    state.online = false;
    await expect(store.save({ ...completeLesson(start, 'a', 3, 3, day(1)), career: 'games' })).rejects.toThrow();
    state.online = true;
    const nextVisit = createAccountStore('u1', tables);
    await nextVisit.save(await nextVisit.load());
    expect([...lessons.keys()]).toEqual(['a']);
    expect(state.profile?.career).toBe('games');
    expect(memory.size).toBe(0);
  });

  it('never gives one student’s unsent progress to another', async () => {
    const { tables, state } = fakeTables();
    const first = createAccountStore('u1', tables);
    await first.load();
    state.online = false;
    await first.save(completeLesson(emptyProgress, 'a', 3, 3, day(1))).catch(() => {});
    state.online = true;
    expect(await createAccountStore('u2', fakeTables().tables).load()).toEqual(emptyProgress);
  });
});
