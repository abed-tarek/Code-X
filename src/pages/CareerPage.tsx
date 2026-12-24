import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { IslandPicture } from '../art/Island';
import { Icon } from '../components/Icon';
import { usePageTitle } from '../components/Layout';
import { RoadMap, type MapStop } from '../components/RoadMap';
import { careerIds, careers, isCareerId, type Career } from '../data/careers';
import { isWritten, totalHours, type Stage } from '../data/curriculum';
import { useI18n } from '../i18n';
import { useProgress } from '../progress/context';
import { doneInStage, nextLesson, stagesFor } from '../progress/study';
import { useMediaQuery } from '../useMediaQuery';
import { NotFound } from './Home';

export function CareerPage() {
  const { id } = useParams();
  if (!isCareerId(id)) return <NotFound />;
  return <CareerMap key={id} career={careers[id]} />;
}

function CareerMap({ career }: { career: Career }) {
  const { t, l, count } = useI18n();
  const { progress, update } = useProgress();
  usePageTitle(l(career.name));

  const stages = stagesFor(career.id);
  const next = nextLesson({ ...progress, career: career.id });
  const current = Math.max(0, stages.findIndex((stage) => stage.lessons.some((lesson) => lesson.id === next)));

  const wide = useMediaQuery('(min-width: 1000px)');
  const [selected, setSelected] = useState<string | null>(null);
  const shown = selected ?? (wide ? stages[current].id : null);

  const stops: MapStop[] = stages.map((stage) => {
    const done = doneInStage(progress, stage);
    const total = stage.lessons.length;
    return {
      id: stage.id,
      name: l(stage.name),
      note:
        done === total ? t('stageDone')
        : done > 0 ? t('stageProgress', { done, total })
        : stage.lessons.some((lesson) => isWritten(lesson.id)) ? count(total, 'lesson')
        : t('comingSoon'),
      landmark: stage.landmark,
      done: done === total,
    };
  });
  // A career without its own stages yet still shows where the foundation leads.
  if (!career.open) {
    stops.push({ id: career.id, name: l(career.name), note: t('comingSoon'), landmark: career.landmark, done: false });
  }

  const stage = stages.find((item) => item.id === shown);
  const panel = stage ? <StagePanel stage={stage} /> : shown ? <SoonPanel career={career} /> : null;

  return (
    <>
      <section className="band career-head">
        <div className="wrap split">
          <div>
            <h1>{l(career.name)}</h1>
            <p className="lead">{l(career.work)}</p>
            {career.open && (
              <p>{t('mapSummary', { stages: count(stages.length, 'stage'), hours: count(totalHours(stages), 'hour') })}</p>
            )}
            {!career.open && <p>{t('careerNotReady')}</p>}
            <div className="actions">
              {progress.career === career.id ? (
                <span className="chosen">
                  <Icon name="check" /> {t('myPath')}
                </span>
              ) : (
                <button type="button" className="button" onClick={() => update((now) => ({ ...now, career: career.id }))}>
                  {t('choosePath')}
                </button>
              )}
            </div>
          </div>
          <div>
            <h2>{t('youWillLearn')}</h2>
            <ul className="tags">
              {l(career.learns).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="map-area">
        <RoadMap
          stops={stops}
          regions={[
            { name: t('mapFoundation'), from: 0 },
            { name: l(career.name), from: stages.filter((item) => item.foundation).length },
          ]}
          current={current}
          selected={shown}
          onSelect={setSelected}
        />
        {wide ? (
          <aside className="stage-panel" aria-live="polite">{panel}</aside>
        ) : (
          panel && <Sheet onClose={() => setSelected(null)}>{panel}</Sheet>
        )}
      </section>
    </>
  );
}

function Sheet({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  const { t } = useI18n();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      className="sheet"
      aria-labelledby="stage-name"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === dialog.current && onClose()}
    >
      <div>
        <button type="button" className="tool square" onClick={onClose} aria-label={t('close')}>
          <Icon name="close" />
        </button>
        {children}
      </div>
    </dialog>
  );
}

function StagePanel({ stage }: { stage: Stage }) {
  const { t, l, count } = useI18n();
  const { progress } = useProgress();
  const written = stage.lessons.filter((lesson) => isWritten(lesson.id));
  const done = doneInStage(progress, stage);
  const next = written.find((lesson) => !progress.lessons[lesson.id]) ?? written[0];

  return (
    <>
      <h2 id="stage-name">{l(stage.name)}</h2>
      <p className="with-icon">
        <Icon name="clock" size={18} /> {t('aboutHours', { hours: count(stage.hours, 'hour') })}
      </p>
      <h3>{t('afterStage')}</h3>
      <p>{l(stage.outcome)}</p>
      <LessonList stage={stage} />
      {next ? (
        <Link to={`/learn/${next.id}`} className="button">
          {t(done === 0 ? 'startStage' : done >= written.length ? 'reviewStage' : 'continueStage')} <Icon name="forward" />
        </Link>
      ) : (
        <p className="small">{t('stageNotWritten')}</p>
      )}
    </>
  );
}

export function LessonList({ stage, currentId }: { stage: Stage; currentId?: string }) {
  const { t, l } = useI18n();
  const { progress } = useProgress();
  return (
    <ol className="lesson-list">
      {stage.lessons.map((lesson, i) => {
        const done = Boolean(progress.lessons[lesson.id]);
        const open = isWritten(lesson.id);
        return (
          <li key={lesson.id} className={done ? 'done' : open ? 'open' : undefined}>
            <span className="lesson-mark">{done ? <Icon name="check" size={16} /> : i + 1}</span>
            {open ? (
              <Link to={`/learn/${lesson.id}`} aria-current={lesson.id === currentId ? 'page' : undefined}>
                {l(lesson.title)}
                {done && <span className="sr-only"> ({t('lessonDone')})</span>}
              </Link>
            ) : (
              <span>
                {l(lesson.title)} <small>{t('lessonSoon')}</small>
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function SoonPanel({ career }: { career: Career }) {
  const { t, l } = useI18n();
  return (
    <>
      <IslandPicture landmark={career.landmark} seed={careerIds.indexOf(career.id) + 2} />
      <h2 id="stage-name">{l(career.name)}</h2>
      <p>{t('careerNotReady')}</p>
    </>
  );
}
