import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { IslandPicture } from '../art/Island';
import { Icon } from '../components/Icon';
import { usePageTitle } from '../components/Layout';
import { careerIds, careers, type CareerId } from '../data/careers';
import { quizQuestions, scoreQuiz, type QuizAnswers } from '../data/quiz';
import { useI18n } from '../i18n';
import { useProgress } from '../progress/context';
import { pace } from '../progress/study';

const isComplete = (answers: QuizAnswers | null): answers is QuizAnswers =>
  answers !== null && quizQuestions.every((question) => question.options.some((option) => option.id === answers[question.id]));

export function Quiz() {
  const { t } = useI18n();
  const { progress, update } = useProgress();
  const [retaking, setRetaking] = useState(false);
  usePageTitle(t('quizTitle'));

  if (isComplete(progress.answers) && !retaking) {
    return <Result answers={progress.answers} onRetake={() => setRetaking(true)} />;
  }
  return (
    <Questions
      onDone={(answers) => {
        update((current) => ({ ...current, answers }));
        setRetaking(false);
        window.scrollTo(0, 0);
      }}
    />
  );
}

function Questions({ onDone }: { onDone: (answers: QuizAnswers) => void }) {
  const { t, l } = useI18n();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const heading = useRef<HTMLHeadingElement>(null);

  const question = quizQuestions[index];
  const total = quizQuestions.length;
  const isLast = index === total - 1;
  const picked = answers[question.id];

  const goTo = (next: number) => {
    setIndex(next);
    // Move keyboard and screen reader users to the new question.
    requestAnimationFrame(() => heading.current?.focus());
  };

  return (
    <section className="quiz band sea">
      <form
        className="wrap narrow"
        onSubmit={(event) => {
          event.preventDefault();
          if (!picked) return;
          if (isLast) onDone(answers);
          else goTo(index + 1);
        }}
      >
        <p className="quiz-count">{t('quizProgress', { current: index + 1, total })}</p>
        <div className="quiz-route" aria-hidden="true">
          {quizQuestions.map((item, i) => (
            <i key={item.id} className={i < index ? 'done' : i === index ? 'now' : undefined} />
          ))}
        </div>
        <h1 ref={heading} tabIndex={-1} id="quiz-question">
          {l(question.text)}
        </h1>
        {question.hint && <p className="lead">{l(question.hint)}</p>}
        <div role="radiogroup" aria-labelledby="quiz-question" className="choices" key={question.id}>
          {question.options.map((option) => (
            <label key={option.id} className="choice">
              <input
                type="radio"
                name={question.id}
                value={option.id}
                checked={picked === option.id}
                onChange={() => setAnswers({ ...answers, [question.id]: option.id })}
              />
              <span>{l(option.label)}</span>
            </label>
          ))}
        </div>
        <div className="actions between">
          <button type="button" className="button quiet" onClick={() => goTo(index - 1)} disabled={index === 0}>
            <Icon name="back" /> {t('back')}
          </button>
          <button type="submit" className="button" disabled={!picked}>
            {t(isLast ? 'seeResult' : 'next')} <Icon name="forward" />
          </button>
        </div>
      </form>
    </section>
  );
}

function Result({ answers, onRetake }: { answers: QuizAnswers; onRetake: () => void }) {
  const { t, l, count } = useI18n();
  const { update } = useProgress();
  const navigate = useNavigate();
  const [best, ...rest] = scoreQuiz(answers);
  const career = careers[best.career];
  const speed = pace(best.career, answers);
  const knowsBasics = answers.start === 'basics';

  const choose = (id: CareerId) => {
    update((current) => ({ ...current, career: id }));
    void navigate(`/careers/${id}`);
  };

  return (
    <section className="result">
      <div className="band sea">
        <div className="wrap split">
          <div>
            <h1>{t('resultTitle', { career: l(career.name) })}</h1>
            <p className="match">{t('matchPercent', { n: best.percent })}</p>
            <p className="lead">{l(career.fit)}</p>
            {!career.open && <p className="lead">{t('resultSoon')}</p>}
            <div className="actions">
              <button type="button" className="button" onClick={() => choose(best.career)}>
                {t('choosePath')} <Icon name="forward" />
              </button>
              <button type="button" className="button quiet" onClick={onRetake}>
                {t('retake')}
              </button>
            </div>
          </div>
          <IslandPicture landmark={career.landmark} seed={careerIds.indexOf(best.career) + 2} className="result-island" />
        </div>
      </div>
      <div className="band">
        <div className="wrap">
          <dl className="facts">
            <div>
              <dt>{t('resultStart')}</dt>
              <dd>{t(!knowsBasics ? 'resultStartZero' : career.open ? 'resultStartBasics' : 'resultStartBasicsSoon')}</dd>
            </div>
            {speed && (
              <div>
                <dt>{t('resultPace')}</dt>
                <dd>
                  {career.open
                    ? t('resultPaceText', { hours: count(speed.hoursPerWeek, 'hour'), months: count(speed.months, 'month') })
                    : t('resultPaceFoundation', { hours: count(speed.hoursPerWeek, 'hour'), weeks: count(speed.weeks, 'week') })}
                </dd>
              </div>
            )}
          </dl>
          <h2>{t('resultOthers')}</h2>
          <ul className="matches">
            {rest.slice(0, 3).map((match) => (
              <li key={match.career}>
                <IslandPicture landmark={careers[match.career].landmark} seed={careerIds.indexOf(match.career) + 2} />
                <div>
                  <h3>
                    <Link to={`/careers/${match.career}`}>{l(careers[match.career].name)}</Link>
                  </h3>
                  <p>{l(careers[match.career].work)}</p>
                  <div className="meter" aria-hidden="true">
                    <i style={{ width: `${match.percent}%` }} />
                  </div>
                  <p className="small">{t('matchPercent', { n: match.percent })}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="small">{t('resultGuide')}</p>
        </div>
      </div>
    </section>
  );
}
