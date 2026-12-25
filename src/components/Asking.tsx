import { useState } from 'react';
import type { SortExercise } from '../data/types';
import { useI18n, type Localized } from '../i18n';
import { RichText } from './RichText';

const versions: { name: Localized; lines: Localized[]; verdict: Localized }[] = [
  {
    name: { en: 'First try', ar: 'المحاولة الأولى' },
    lines: [{ en: 'Hi, my page doesn’t work!! Can someone help me please? It’s urgent.', ar: 'مرحبًا، صفحتي لا تعمل!! هل يساعدني أحد من فضلكم؟ الأمر عاجل.' }],
    verdict: { en: 'Nobody can answer this. What page? What does "doesn’t work" look like? People will ask, or move on.', ar: 'لا يستطيع أحد الإجابة عن هذا. أي صفحة؟ وماذا يعني «لا تعمل»؟ سيسألك الناس أو يتجاوزون رسالتك.' },
  },
  {
    name: { en: 'Better', ar: 'صياغة أفضل' },
    lines: [
      { en: 'My cake photo doesn’t show on my page.', ar: 'صورة الكعكة لا تظهر في صفحتي.' },
      { en: 'I expected to see the photo under the title. I see a small broken-image icon instead.', ar: 'توقعت أن أرى الصورة تحت العنوان، لكني أرى أيقونة صورة مكسورة.' },
      { en: 'The page is `pages/about.html` and the photo is `images/cake.jpg`. In the page I wrote `images/cake.jpg` as the path.', ar: 'الصفحة هي `pages/about.html` والصورة هي `images/cake.jpg`. وكتبت في الصفحة المسار `images/cake.jpg`.' },
      { en: 'I checked the spelling, and the photo opens when I double-click it.', ar: 'تأكدت من كتابة الاسم، والصورة تُفتح حين أضغط عليها مرتين.' },
    ],
    verdict: { en: 'This can be answered in one line, and after the lesson about paths you can answer it yourself: the path should be `../images/cake.jpg`.', ar: 'يمكن الإجابة عن هذا في سطر واحد، وبعد درس المسارات تستطيع الإجابة بنفسك: المسار الصحيح هو `../images/cake.jpg`.' },
  },
];

/** The same question, asked badly and asked well. */
export function AskFigure() {
  const { t, l } = useI18n();
  const [picked, setPicked] = useState(0);
  return (
    <figure className="figure">
      <div className="roles" role="group" aria-label={t('askVersions')}>
        {versions.map(({ name }, i) => (
          <button key={name.en} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>{l(name)}</button>
        ))}
      </div>
      <div aria-live="polite">
        <blockquote className="question-card">
          {versions[picked].lines.map((line) => <p key={line.en}><RichText text={l(line)} /></p>)}
        </blockquote>
        <p><RichText text={l(versions[picked].verdict)} /></p>
      </div>
    </figure>
  );
}

/** Put every item in the right one of two groups. A wrong pick explains itself. */
export function SortTask({ exercise, onDone }: { exercise: SortExercise; onDone: () => void }) {
  const { t, l } = useI18n();
  const [picked, setPicked] = useState<Record<number, number>>({});
  const { items, groups } = exercise;
  const right = (choices: Record<number, number>) => items.every((item, i) => choices[i] === item.group);
  const solved = right(picked);
  return (
    <>
      <ul className="sort">
        {items.map((item, i) => {
          const good = picked[i] === item.group;
          return (
            <li key={item.text.en} role="group" aria-label={l(item.text)}>
              <p>{l(item.text)}</p>
              <div className="roles">
                {groups.map((group, n) => (
                  <button
                    key={group.en}
                    type="button"
                    className={picked[i] === n ? (good ? 'right' : 'wrong') : undefined}
                    aria-pressed={picked[i] === n}
                    disabled={good}
                    onClick={() => {
                      const next = { ...picked, [i]: n };
                      setPicked(next);
                      if (right(next)) onDone();
                    }}
                  >
                    {l(group)}
                  </button>
                ))}
              </div>
              <p role="status" className={good ? 'good' : 'bad'}>{picked[i] !== undefined && l(item.why)}</p>
            </li>
          );
        })}
      </ul>
      <p role="status" className="good">{solved && t('sortRight')}</p>
    </>
  );
}
