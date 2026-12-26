import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { IslandPicture } from '../art/Island';
import { AskFigure, SortTask } from '../components/Asking';
import { CodeTask, Playground } from '../components/Code';
import { CodeBlock } from '../components/CodeBlock';
import { CodexVideo } from '../components/CodexVideo';
import { EditorFigure } from '../components/EditorFigure';
import { OrderTask, QuizQuestion } from '../components/Exercises';
import { BitsTask, ByteFigure } from '../components/Bits';
import { PhotoFigure, RequestFigure, RobotFigure, TagFigure } from '../components/Figures';
import { GitPlayground, GitTask } from '../components/GitPractice';
import { Icon } from '../components/Icon';
import { usePageTitle } from '../components/Layout';
import { ErrorFigure, MistakeTask } from '../components/Mistakes';
import { InterviewTask } from '../components/Interview';
import { LessonVideo } from '../components/LessonVideo';
import { LessonViewPicker } from '../components/LessonViewPicker';
import { LivePlayground, LiveTask } from '../components/LiveEditor';
import { DomFigure, WaitingFigure } from '../components/LiveFigures';
import { HtmlTask, PagePlayground } from '../components/PageEditor';
import { PathsTask, TreeFigure } from '../components/Paths';
import { RegionsFigure } from '../components/RegionsFigure';
import { SaveNote } from '../components/SaveNote';
import { StylePlayground, StyleTask } from '../components/StyleEditor';
import { BoxFigure, ContrastFigure, FlexFigure, GridFigure, SelectorFigure } from '../components/StyleFigures';
import { TeamFigure } from '../components/TeamFigure';
import { TerminalFigure, TerminalTask } from '../components/Terminal';
import { TypedPlayground, TypedTask } from '../components/Typed';
import { Trace } from '../components/Trace';
import { RichText } from '../components/RichText';
import { findLesson, isWritten, type LessonPlace } from '../data/curriculum';
import { loadLesson } from '../data/lessons';
import { partsOf, savedView, saveView } from '../data/lessonView';
import type { Block, Lesson } from '../data/types';
import { originals } from '../data/videos';
import { useI18n } from '../i18n';
import { useProgress } from '../progress/context';
import { completeLesson, totalXp } from '../progress/model';
import { lessonAfter } from '../progress/study';
import { LessonList } from './CareerPage';
import { NotFound } from './Home';

export function LessonPage() {
  const { id } = useParams();
  const place = findLesson(id);
  if (!place) return <NotFound />;
  return <LessonShell key={place.outline.id} place={place} />;
}

function LessonShell({ place }: { place: LessonPlace }) {
  const { t, l } = useI18n();
  const { progress } = useProgress();
  const { stage, outline } = place;
  const written = isWritten(outline.id);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  usePageTitle(l(outline.title));

  useEffect(() => {
    if (!written) return;
    let current = true;
    setFailed(false);
    loadLesson(outline.id).then(
      (loaded) => current && setLesson(loaded),
      () => current && setFailed(true),
    );
    return () => {
      current = false;
    };
  }, [outline.id, written, attempt]);

  // The foundation belongs to every career, so go back to the student's own map.
  const map = stage.foundation ? (progress.career ?? 'frontend') : 'frontend';

  return (
    <div className="lesson wrap">
      <aside>
        <Link to={`/careers/${map}`} className="with-icon">
          <Icon name="back" size={18} /> {t('backToMap')}
        </Link>
        <details open={window.matchMedia('(min-width: 1000px)').matches}>
          <summary>{l(stage.name)}</summary>
          <nav aria-label={t('lessonsInStage')}>
            <LessonList stage={stage} currentId={outline.id} />
          </nav>
        </details>
      </aside>
      <article>
        <h1>{l(outline.title)}</h1>
        {!written && (
          <>
            <p className="lead">{t('notWrittenTitle')}. {t('notWrittenText')}</p>
            <IslandPicture landmark={stage.landmark} seed={3} className="result-island" />
          </>
        )}
        {written && !lesson && !failed && <p role="status">{t('loading')}…</p>}
        {failed && (
          <div role="alert">
            <p>{t('lessonError')}</p>
            <button type="button" className="button" onClick={() => setAttempt(attempt + 1)}>
              {t('retry')}
            </button>
          </div>
        )}
        {lesson && <LessonBody id={outline.id} title={l(outline.title)} lesson={lesson} />}
      </article>
    </div>
  );
}

function LessonBody({ id, title, lesson }: { id: string; title: string; lesson: Lesson }) {
  const { t, l, count } = useI18n();
  const { progress, update } = useProgress();
  const [view, setView] = useState(savedView);
  // In this lesson only, the student also asked for the hidden text.
  const [textToo, setTextToo] = useState(false);
  const [exerciseDone, setExerciseDone] = useState(false);
  // For each answered question: was it right the first time?
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [finished, setFinished] = useState(false);
  const result = useRef<HTMLHeadingElement>(null);

  const parts = partsOf(view, id in originals);
  const total = lesson.quiz.length;
  const quizDone = Object.keys(answers).length === total;
  const correct = Object.values(answers).filter(Boolean).length;
  const next = lessonAfter(progress, id);
  const nextPlace = next && next !== id ? findLesson(next) : undefined;

  useEffect(() => {
    if (finished) result.current?.focus();
  }, [finished]);

  return (
    <>
      <p className="with-icon">
        <Icon name="clock" size={18} /> {count(lesson.minutes, 'minute')}
        {progress.lessons[id] && (
          <span className="chosen">
            <Icon name="check" size={18} /> {t('lessonDone')}
          </span>
        )}
      </p>
      <p className="lead"><RichText text={l(lesson.intro)} /></p>

      <LessonViewPicker
        view={view}
        onChange={(chosen) => {
          saveView(chosen);
          setView(chosen);
          setTextToo(false);
        }}
      />
      <p role="status" className="view-missing">{parts.missing && t('viewMissing')}</p>

      {parts.codex && <CodexVideo lessonId={id} title={title} />}
      {parts.youtube && <LessonVideo lessonId={id} second={parts.codex} />}

      {parts.text || textToo ? (
        lesson.blocks.map((block, i) => <BlockView key={i} block={block} />)
      ) : (
        <div className="text-hidden">
          <p>{t('viewTextHidden')}</p>
          <button type="button" className="button quiet" onClick={() => setTextToo(true)}>{t('viewShowText')}</button>
        </div>
      )}

      <section className="practice" aria-labelledby="exercise-title">
        <h2 id="exercise-title">{t('exercise')}</h2>
        <p><RichText text={l(lesson.exercise.task)} /></p>
        <ExerciseView exercise={lesson.exercise} onDone={() => setExerciseDone(true)} />
      </section>

      <section aria-labelledby="quiz-title">
        <h2 id="quiz-title">{t('quickQuiz')}</h2>
        {lesson.quiz.map((question, i) => (
          <QuizQuestion
            key={i}
            number={i + 1}
            question={question}
            onAnswered={(firstTry) => setAnswers((current) => ({ ...current, [i]: firstTry }))}
          />
        ))}
      </section>

      {finished ? (
        <section className="finished">
          <h2 ref={result} tabIndex={-1}>{t('lessonFinished')}</h2>
          <p>{t('lessonScore', { correct, total, xp: totalXp(progress) })}</p>
          <SaveNote />
          <div className="actions">
            {nextPlace ? (
              <Link to={`/learn/${nextPlace.outline.id}`} className="button dark">
                {t('nextLesson', { title: l(nextPlace.outline.title) })} <Icon name="forward" />
              </Link>
            ) : (
              <>
                <p>{t('noNextLesson')}</p>
                <Link to="/dashboard" className="button dark">{t('navDashboard')}</Link>
              </>
            )}
          </div>
        </section>
      ) : (
        <section className="finish">
          <button
            type="button"
            className="button"
            disabled={!exerciseDone || !quizDone}
            onClick={() => {
              update((current) => completeLesson(current, id, correct, total));
              setFinished(true);
            }}
          >
            {t('finishLesson')} <Icon name="check" />
          </button>
          {(!exerciseDone || !quizDone) && (
            <p className="small">{t(exerciseDone ? 'leftQuiz' : quizDone ? 'leftExercise' : 'leftBoth')}</p>
          )}
        </section>
      )}

      <section aria-labelledby="reading-title">
        <h2 id="reading-title">{t('readMore')}</h2>
        <ul className="reading">
          {lesson.reading.map((item) => (
            <li key={item.url}>
              <a href={item.url} target="_blank" rel="noreferrer">
                <bdi>{item.title}</bdi> <Icon name="external" size={16} />
              </a>
              <p><bdi>{item.source}</bdi>. {l(item.note)}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function ExerciseView({ exercise, onDone }: { exercise: Lesson['exercise']; onDone: () => void }) {
  switch (exercise.type) {
    case 'order':
      return <OrderTask exercise={exercise} onDone={onDone} />;
    case 'html':
      return <HtmlTask exercise={exercise} onDone={onDone} />;
    case 'bits':
      return <BitsTask exercise={exercise} onDone={onDone} />;
    case 'terminal':
      return <TerminalTask exercise={exercise} onDone={onDone} />;
    case 'git':
      return <GitTask exercise={exercise} onDone={onDone} />;
    case 'paths':
      return <PathsTask exercise={exercise} onDone={onDone} />;
    case 'mistake':
      return <MistakeTask exercise={exercise} onDone={onDone} />;
    case 'code':
      return <CodeTask exercise={exercise} onDone={onDone} />;
    case 'typed':
      return <TypedTask exercise={exercise} onDone={onDone} />;
    case 'style':
      return <StyleTask exercise={exercise} onDone={onDone} />;
    case 'live':
      return <LiveTask exercise={exercise} onDone={onDone} />;
    case 'interview':
      return <InterviewTask exercise={exercise} onDone={onDone} />;
    case 'sort':
      return <SortTask exercise={exercise} onDone={onDone} />;
  }
}

const figures = {
  robot: RobotFigure,
  request: RequestFigure,
  tag: TagFigure,
  photo: PhotoFigure,
  byte: ByteFigure,
  team: TeamFigure,
  editor: EditorFigure,
  tree: TreeFigure,
  terminal: TerminalFigure,
  error: ErrorFigure,
  ask: AskFigure,
  regions: RegionsFigure,
  selectors: SelectorFigure,
  box: BoxFigure,
  contrast: ContrastFigure,
  flex: FlexFigure,
  grid: GridFigure,
  dom: DomFigure,
  waiting: WaitingFigure,
};

function BlockView({ block }: { block: Block }) {
  const { l } = useI18n();
  switch (block.type) {
    case 'heading':
      return <h2>{l(block.text)}</h2>;
    case 'text':
      return <p><RichText text={l(block.text)} /></p>;
    case 'note':
      return <p className="note"><RichText text={l(block.text)} /></p>;
    case 'list':
      return (
        <ul className="points">
          {l(block.items).map((item) => (
            <li key={item}><RichText text={item} /></li>
          ))}
        </ul>
      );
    case 'code':
      return <CodeBlock code={block.code} language={block.language} caption={block.caption && l(block.caption)} />;
    case 'play':
      return <Playground code={block.code} caption={block.caption && l(block.caption)} />;
    case 'typed':
      return <TypedPlayground code={block.code} caption={block.caption && l(block.caption)} />;
    case 'page':
      return <PagePlayground code={l(block.code)} caption={block.caption && l(block.caption)} form={block.form} reader={block.reader} />;
    case 'style':
      return <StylePlayground html={l(block.html)} css={block.css} caption={block.caption && l(block.caption)} sizes={block.sizes} />;
    case 'live': {
      const { type, caption, ...rest } = block;
      return <LivePlayground {...rest} caption={caption && l(caption)} />;
    }
    case 'git': {
      const { type, caption, ...setting } = block;
      return <GitPlayground setting={setting} caption={caption && l(caption)} />;
    }
    case 'trace':
      return <Trace code={block.code} steps={block.steps} />;
    case 'figure': {
      const Figure = figures[block.figure];
      return <Figure />;
    }
  }
}
