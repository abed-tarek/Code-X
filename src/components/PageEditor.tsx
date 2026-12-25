import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { HtmlExercise, PageView } from '../data/types';
import { buildPage, isWhole, parsePage, readAloud, type FormMessage, type Spoken } from '../html/page';
import { useI18n } from '../i18n';
import type { StringKey } from '../i18n/strings';
import { CodeBlock } from './CodeBlock';
import { CodeEditor } from './CodeEditor';
import { Goals } from './Goals';
import { Icon } from './Icon';
import { RichText } from './RichText';

/** The code on one side and the page it makes on the other. */
function PageEditor({ code, onChange, form, reader }: { code: string; onChange: (code: string) => void } & PageView) {
  const { t, lang } = useI18n();
  const [nonce] = useState(() => [...crypto.getRandomValues(new Uint8Array(16))].map((byte) => byte.toString(16).padStart(2, '0')).join(''));
  const doc = useMemo(() => parsePage(code), [code]);
  return (
    <>
      <div className="editor">
        <div>
          <span className="editor-title" aria-hidden="true">{t('yourCode')}</span>
          <CodeEditor value={code} label={t('yourCode')} language="markup" onChange={onChange} />
        </div>
        <div>
          <span className="editor-title">{t('yourPage')}</span>
          <div className="browser">
            {isWhole(code) && <span className="browser-tab"><bdi>{doc.title.trim() || t('pageNoTitle')}</bdi></span>}
            <Frame page={buildPage(code, lang, form && nonce)} form={form} />
          </div>
        </div>
      </div>
      {reader && <Reader said={readAloud(doc)} />}
    </>
  );
}

function Frame({ page, form }: { page: string; form?: true }) {
  const { t } = useI18n();
  const frame = useRef<HTMLIFrameElement>(null);
  const [sent, setSent] = useState<FormMessage['codexForm'] | null>(null);

  useEffect(() => {
    if (!form) return;
    const receive = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow) return;
      const { codexForm } = event.data as FormMessage;
      if (Array.isArray(codexForm)) setSent(codexForm);
    };
    addEventListener('message', receive);
    return () => removeEventListener('message', receive);
  }, [form]);

  return (
    <>
      {/* The sandbox keeps the student's page away from the app. Only a page with a form may run a script, and only ours. */}
      <iframe ref={frame} title={t('yourPage')} sandbox={form ? 'allow-scripts allow-forms' : ''} srcDoc={page} />
      {form && (
        <div className="received" role="status">
          <strong>{t('formReceived')}</strong>
          {!sent && <p className="small">{t('formNotSent')}</p>}
          {sent?.length === 0 && <p>{t('formEmpty')}</p>}
          {sent && sent.length > 0 && (
            <dl dir="ltr">
              {sent.map(([name, value], i) => (
                <div key={i}><dt>{name}</dt> <dd dir="auto">{value || '""'}</dd></div>
              ))}
            </dl>
          )}
        </div>
      )}
    </>
  );
}

const unclear = /Unknown$/;

function Reader({ said }: { said: Spoken[] }) {
  const { t } = useI18n();
  const say = (item: Spoken) => {
    switch (item.kind) {
      case 'text':
        return item.text;
      case 'region':
        return t(`region_${item.region}`);
      default:
        return t(`say_${item.kind}` satisfies StringKey, { ...item });
    }
  };
  return (
    <div className="reader">
      <strong className="with-icon"><Icon name="sound" size={18} /> {t('readerTitle')}</strong>
      <ol tabIndex={0} aria-label={t('readerTitle')}>
        {said.map((item, i) => (
          <li key={i} className={unclear.test(item.kind) ? 'unclear' : item.kind === 'text' ? undefined : 'known'}>{say(item)}</li>
        ))}
      </ol>
    </div>
  );
}

/** An example page that can be changed. */
export function PagePlayground({ code, caption, ...view }: { code: string; caption?: string } & PageView) {
  // Until the student types, the example follows the interface language.
  const [typed, setTyped] = useState<string | null>(null);
  const { t } = useI18n();
  return (
    <figure className="play">
      <PageEditor code={typed ?? code} onChange={setTyped} {...view} />
      {typed !== null && typed !== code && (
        <div className="actions">
          <button type="button" className="button quiet" onClick={() => setTyped(null)}>{t('codeReset')}</button>
        </div>
      )}
      {caption && <figcaption><RichText text={caption} /></figcaption>}
    </figure>
  );
}

function save(code: string) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([code], { type: 'text/html' }));
  link.download = 'index.html';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

export function HtmlTask({ exercise, onDone }: { exercise: HtmlExercise; onDone: () => void }) {
  const { t, l } = useI18n();
  const [typed, setTyped] = useState<string | null>(null);
  const [shown, setShown] = useState(false);
  const solutionId = useId();
  const code = typed ?? l(exercise.starter);

  const run = (html: string) => {
    const doc = parsePage(html);
    return exercise.checks.map((check) => check.test(doc));
  };
  const results = useMemo(() => run(code), [code, exercise]);
  const solved = results.every(Boolean);

  return (
    <>
      <PageEditor
        code={code}
        form={exercise.form}
        reader={exercise.reader}
        onChange={(next) => {
          setTyped(next);
          if (run(next).every(Boolean)) onDone();
        }}
      />
      <Goals goals={exercise.checks.map((check, i) => ({ label: l(check.label), done: results[i] }))} />
      <p role="status" className="good">{solved && t('htmlRight')}</p>
      <div className="actions">
        {exercise.save && solved && <button type="button" className="button" onClick={() => save(code)}>{t('pageSave')}</button>}
        {typed !== null && (
          <>
            <button type="button" className="button quiet" onClick={() => setTyped(null)}>{t('codeReset')}</button>
            {!solved && <button type="button" className="button quiet" aria-expanded={shown} aria-controls={solutionId} onClick={() => setShown(!shown)}>{t('codeShow')}</button>}
          </>
        )}
      </div>
      <div id={solutionId}>{shown && <CodeBlock code={l(exercise.solution)} language="markup" caption={t('codeShown')} />}</div>
    </>
  );
}
