import { useState } from 'react';
import { Link } from 'react-router';
import { IslandPicture } from '../art/Island';
import { Icon } from '../components/Icon';
import { usePageTitle } from '../components/Layout';
import { LessonViewPicker } from '../components/LessonViewPicker';
import { SaveNote } from '../components/SaveNote';
import { careerIds, careers } from '../data/careers';
import { findLesson, openLessonIds } from '../data/curriculum';
import { savedView, saveView } from '../data/lessonView';
import { useI18n } from '../i18n';
import { useProgress } from '../progress/context';
import { activeDays, completeLesson, dayKey, daysBefore, emptyProgress, streak, totalXp, type Progress } from '../progress/model';
import { doneInStage, nextLesson, stagesFor } from '../progress/study';

export function Dashboard() {
  const { t, l, lang, count } = useI18n();
  const { progress } = useProgress();
  const [view, setView] = useState(savedView);
  usePageTitle(t('dashTitle'));

  const today = new Date();
  const finished = Object.keys(progress.lessons).length;
  const days = streak(progress, today);
  const stages = stagesFor(progress.career ?? 'frontend');
  const career = progress.career && careers[progress.career];
  const next = findLesson(nextLesson(progress));

  return (
    <div className="dashboard band">
      <div className="wrap">
        <h1>{t('dashTitle')}</h1>

        <section className="continue">
          <div>
            {next ? (
              <>
                <p>{t(finished > 0 ? 'dashContinue' : 'dashStart')}</p>
                <h2>{l(next.outline.title)}</h2>
                <p>{l(next.stage.name)}</p>
                <Link to={`/learn/${next.outline.id}`} className="button dark">
                  {t('dashOpenLesson')} <Icon name="forward" />
                </Link>
              </>
            ) : (
              <>
                <h2>{t('dashCaughtUp')}</h2>
                <p>{t('dashCaughtUpText')}</p>
                <Link to={`/careers/${progress.career ?? 'frontend'}`} className="button dark">
                  {t('dashSeeMap')} <Icon name="forward" />
                </Link>
              </>
            )}
          </div>
          <IslandPicture landmark={next?.stage.landmark ?? 'lighthouse'} seed={7} />
        </section>

        <dl className="numbers">
          <div><dt>{t('dashXp')}</dt><dd>{totalXp(progress)}</dd></div>
          <div><dt>{t('dashLessons')}</dt><dd>{finished}</dd></div>
          <div>
            <dt>{t('dashStreak')}</dt>
            <dd>{count(days, 'day')}</dd>
            {days < 2 && <dd className="small">{t('dashStreakHint')}</dd>}
          </div>
          <div>
            <dt>{t('dashWeek')}</dt>
            <dd><Week progress={progress} today={today} lang={lang} /></dd>
          </div>
        </dl>

        <section>
          <div className="section-head">
            <h2>{t('dashStages')}</h2>
            <Link to={`/careers/${progress.career ?? 'frontend'}`} className="with-icon">
              {t('dashSeeMap')} <Icon name="forward" size={18} />
            </Link>
          </div>
          <ol className="stage-strip">
            {stages.map((stage, i) => {
              const done = doneInStage(progress, stage);
              const total = stage.lessons.length;
              return (
                <li key={stage.id} className={done > 0 || stage === next?.stage ? 'lit' : undefined}>
                  <IslandPicture landmark={stage.landmark} seed={i * 3 + 1} />
                  <strong>{l(stage.name)}</strong>
                  <div className="meter" aria-hidden="true"><i style={{ width: `${(done / total) * 100}%` }} /></div>
                  <span className="small">{t('stageProgress', { done, total })}</span>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="path-card">
          {career && <IslandPicture landmark={career.landmark} seed={careerIds.indexOf(career.id) + 2} />}
          <div>
            <h2>{t('dashPath')}</h2>
            <p>{career ? <><strong>{l(career.name)}</strong>. {l(career.work)}</> : t('dashNoPath')}</p>
            <Link to="/quiz" className="button quiet">{t('navQuiz')}</Link>
          </div>
        </section>

        <section className="lesson-setting">
          <h2>{t('viewSettingTitle')}</h2>
          <p>{t('viewSettingText')}</p>
          <LessonViewPicker
            view={view}
            onChange={(chosen) => {
              saveView(chosen);
              setView(chosen);
            }}
          />
        </section>

        <SaveNote />
        {import.meta.env.MODE === 'preview' && <PreviewTools />}
      </div>
    </div>
  );
}

function Week({ progress, today, lang }: { progress: Progress; today: Date; lang: string }) {
  const { t, count } = useI18n();
  const done = activeDays(progress);
  const name = (date: Date, weekday: 'narrow' | 'long') => new Intl.DateTimeFormat(lang, { weekday }).format(date);
  return (
    <ol className="week">
      {[6, 5, 4, 3, 2, 1, 0].map((back) => {
        const date = daysBefore(today, back);
        const lessons = done.get(dayKey(date)) ?? 0;
        return (
          <li key={back} className={lessons > 0 ? 'done' : undefined}>
            <span className="lesson-mark" aria-hidden="true">{lessons > 0 && <Icon name="check" size={16} />}</span>
            <small aria-hidden="true">{name(date, 'narrow')}</small>
            <span className="sr-only">{t('dashDay', { day: name(date, 'long'), lessons: count(lessons, 'lesson') })}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** Lets a reviewer see the page as a new student and as an active one. */
function PreviewTools() {
  const { t } = useI18n();
  const { update } = useProgress();
  const now = new Date();
  const sample = (): Progress =>
    openLessonIds.slice(0, 2).reduce<Progress>(
      (progress, id, i) => completeLesson(progress, id, 3 - i, 3, daysBefore(now, 1 - i)),
      { ...emptyProgress, career: 'frontend' },
    );
  return (
    <div className="preview-tools">
      <button type="button" className="button quiet" onClick={() => update(sample)}>{t('dashSample')}</button>
      <button type="button" className="button quiet" onClick={() => update(() => emptyProgress)}>{t('dashClear')}</button>
      <p className="small">{t('dashSampleNote')}</p>
    </div>
  );
}
