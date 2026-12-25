// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { openLessonIds } from '../data/curriculum';
import { loadLesson } from '../data/lessons';
import { buildPage, parsePage, readAloud } from './page';

const said = (code: string) => readAloud(parsePage(code)).map((item) => Object.values(item).join(' '));

describe('the preview page', () => {
  it('shows pictures of the pretend folder and nothing from the app’s own address', () => {
    const page = parsePage(buildPage('<img src="./images/cat.jpg"><img src="images/dog.jpg"><img src="https://a.example/b.png">', 'en'));
    const [cat, dog, other] = [...page.querySelectorAll('img')].map((image) => image.getAttribute('src'));
    expect(cat).toMatch(/^data:image/);
    expect(dog).toBe('data:,');
    expect(other).toBe('https://a.example/b.png');
  });

  it('gives a piece of a page the language of the app, but leaves a whole page alone', () => {
    expect(parsePage(buildPage('<p>a</p>', 'ar')).documentElement.dir).toBe('rtl');
    expect(parsePage(buildPage('<html lang="ar"><body>a</body></html>', 'ar')).documentElement.dir).toBe('');
  });

  it('only lets our own script run', () => {
    expect(buildPage('<form></form>', 'en')).not.toContain('<script');
    const head = parsePage(buildPage('<script>alert(1)</script>', 'en', 'abc')).head;
    expect(head.firstElementChild?.getAttribute('content')).toBe("script-src 'nonce-abc'");
  });
});

describe('the screen reader', () => {
  it('says what things are', () => {
    expect(said('<main><h1>Tea <em>time</em></h1><p>Hot <strong>and</strong> sweet</p><ul><li>One</li></ul><a href="a.html">More tea</a></main>')).toEqual([
      'region main', 'heading 1 Tea time', 'text Hot and sweet', 'list 1', 'text One', 'link More tea',
    ]);
  });

  it('notices what is missing', () => {
    expect(said('<img src="images/a.jpg"><img src="b.jpg" alt=""><input><button></button><a href="a"></a>')).toEqual(['imageUnknown a.jpg', 'fieldUnknown', 'buttonUnknown', 'linkUnknown']);
  });

  it('reads the label as the name of its field, once', () => {
    expect(said('<label for="a">City</label><input id="a"><label>Size <select><option>S</option></select></label>')).toEqual(['field City', 'field Size']);
  });
});

describe('HTML exercises', () => {
  it.each(openLessonIds)('%s can be solved, and starts unsolved', async (id) => {
    const { exercise } = await loadLesson(id);
    if (exercise.type !== 'html') return;
    for (const lang of ['en', 'ar'] as const) {
      const failed = exercise.checks.filter((check) => !check.test(parsePage(exercise.solution[lang])));
      expect(failed.map((check) => check.label.en)).toEqual([]);
      const done = exercise.checks.filter((check) => check.test(parsePage(exercise.starter[lang])));
      expect(done.map((check) => check.label.en)).toEqual([]);
    }
  });
});
