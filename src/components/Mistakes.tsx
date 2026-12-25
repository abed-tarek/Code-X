import { useState } from 'react';
import type { MistakeExercise } from '../data/types';
import { useI18n, type Localized } from '../i18n';
import { RichText } from './RichText';

const parts: { text: string; name: Localized; meaning: Localized }[] = [
  {
    text: 'Uncaught',
    name: { en: 'Nobody handled it', ar: 'لم يعالجه أحد' },
    meaning: { en: 'The program had no plan for this problem, so this piece of code stopped here. You will see this word often, and you can skip it.', ar: 'لم تكن لدى البرنامج خطة لهذه المشكلة، فتوقف هذا الجزء من الشيفرة هنا. سترى هذه الكلمة كثيرًا ويمكنك تجاوزها.' },
  },
  {
    text: 'ReferenceError:',
    name: { en: 'The kind of error', ar: 'نوع الخطأ' },
    meaning: { en: 'This kind means the code used a name the computer doesn’t know. After a few weeks, the kind alone will often tell you what to look for.', ar: 'هذا النوع يعني أن الشيفرة استخدمت اسمًا لا يعرفه الحاسوب. بعد بضعة أسابيع سيكفيك النوع وحده غالبًا لتعرف عمّ تبحث.' },
  },
  {
    text: 'totl is not defined',
    name: { en: 'The message', ar: 'الرسالة' },
    meaning: { en: 'What went wrong, in a few words. Here it names the unknown word: `totl`. Someone probably meant `total`.', ar: 'ما الذي حدث في كلمات قليلة. وهي هنا تذكر الكلمة المجهولة: `totl`. والأرجح أن المقصود `total`.' },
  },
  {
    text: 'cart.js',
    name: { en: 'The file', ar: 'الملف' },
    meaning: { en: 'Which file to open. If the name is not one of yours, look further down for one that is.', ar: 'الملف الذي عليك فتحه. إذا لم يكن من ملفاتك فابحث في الأسفل عن ملف يخصك.' },
  },
  {
    text: ':12',
    name: { en: 'The line', ar: 'السطر' },
    meaning: { en: 'Go to line 12. This is where the computer noticed the problem. The cause is there, or somewhere before it.', ar: 'اذهب إلى السطر 12. هنا لاحظ الحاسوب المشكلة، والسبب موجود فيه أو قبله.' },
  },
  {
    text: ':13',
    name: { en: 'The position in the line', ar: 'الموضع في السطر' },
    meaning: { en: 'Count 13 characters from the start of the line, and you arrive at `totl`. It helps when the line is long.', ar: 'عُدّ 13 رمزًا من بداية السطر فتصل إلى `totl`. يفيدك هذا حين يكون السطر طويلًا.' },
  },
];

/** One error message, taken apart. */
export function ErrorFigure() {
  const { t, l } = useI18n();
  const [picked, setPicked] = useState(2);
  return (
    <figure className="figure">
      <div className="message" dir="ltr" role="group" aria-label={t('errorParts')}>
        {parts.map((part, i) => (
          <button key={part.text} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>{part.text}</button>
        ))}
      </div>
      <div className="explained" aria-live="polite">
        <h3>{l(parts[picked].name)}</h3>
        <p><RichText text={l(parts[picked].meaning)} /></p>
      </div>
    </figure>
  );
}

/** Find the line that has to change. */
export function MistakeTask({ exercise, onDone }: { exercise: MistakeExercise; onDone: () => void }) {
  const { t, l } = useI18n();
  const { rounds } = exercise;
  const [round, setRound] = useState(0);
  const [tried, setTried] = useState<number[]>([]);
  const { error, code, line, why, hint } = rounds[round];
  const found = tried.includes(line);
  return (
    <>
      <p className="small">{t('mistakeRound', { n: round + 1, total: rounds.length })}</p>
      <div className="mistake" dir="ltr">
        <p className="mistake-error">{error}</p>
        {code.map((text, i) => {
          const wasTried = tried.includes(i + 1);
          return (
            <button
              key={i}
              type="button"
              className={wasTried ? (i + 1 === line ? 'right' : 'wrong') : undefined}
              aria-pressed={wasTried}
              disabled={found || wasTried}
              onClick={() => {
                setTried([...tried, i + 1]);
                if (i + 1 === line && round === rounds.length - 1) onDone();
              }}
            >
              <span>{i + 1}</span>
              <code>{text}</code>
            </button>
          );
        })}
      </div>
      <p role="status" className={found ? 'good' : 'bad'}>
        {tried.length > 0 && <RichText text={l(found ? why : hint)} />}
      </p>
      {found && round < rounds.length - 1 && (
        <button
          type="button"
          className="button"
          onClick={() => {
            setRound(round + 1);
            setTried([]);
          }}
        >
          {t('mistakeNext')}
        </button>
      )}
    </>
  );
}
