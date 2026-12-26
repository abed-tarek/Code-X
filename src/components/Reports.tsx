import { useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import type { StringKey } from '../i18n/strings';
import { auditPage, type AuditIssue, type LiveSource, type Reply, type Tested } from '../live/page';

/** What became of the student's tests. */
export function TestReport({ tested, stale }: { tested: Tested | null; stale: boolean }) {
  const { t } = useI18n();
  const results = tested?.results ?? [];
  const good = results.filter(({ passed }) => passed).length;
  return (
    <div className="output" role="status">
      <strong>{t('testsTitle')}</strong>
      {stale ? <p className="small">{t('liveTestsOld')}</p> : !tested ? <p className="small">{t('testsRunning')}</p> : results.length === 0 ? <p className="small">{t('testsNone')}</p> : (
        <>
          <p className={good === results.length ? 'good' : undefined}>{t('testsCount', { good, bad: results.length - good })}</p>
          <ul className="results" dir="ltr">
            {results.map(({ name, passed, message, file, line }, i) => (
              <li key={i} className={passed ? 'passed' : 'failed'}>
                <span aria-hidden="true">{passed ? '✓' : '✗'}</span>
                <div>
                  <span className="sr-only">{t(passed ? 'testsPassed' : 'testsFailed')}: </span>
                  {name}
                  {message && <pre tabIndex={0}>{message}</pre>}
                  {file && line && <p className="small" dir="auto">{t('codeErrorFile', { file, n: line })}</p>}
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

/** Our own words for the rules that students meet. Others are shown in the checker's words. */
const words: Record<string, StringKey> = {
  'image-alt': 'audit_alt',
  label: 'audit_label',
  'select-name': 'audit_label',
  'button-name': 'audit_name',
  'link-name': 'audit_name',
  'color-contrast': 'audit_contrast',
  'heading-order': 'audit_heading',
  'landmark-one-main': 'audit_main',
  region: 'audit_region',
  list: 'audit_list',
};

/** What axe finds on the page as it opens. */
export function AuditReport({ source, server, stale }: { source: LiveSource; server?: Reply[]; stale: boolean }) {
  const { t } = useI18n();
  // Undefined while it is looking.
  const [issues, setIssues] = useState<AuditIssue[] | null>();
  const { html, css, files, lang, react } = source;

  useEffect(() => {
    let current = true;
    setIssues(undefined);
    void import('axe-core/axe.min.js?raw')
      .then((axe) => auditPage({ html, css, files, lang, react, axe: axe.default }, server))
      .catch(() => null)
      .then((found) => current && setIssues(found));
    return () => {
      current = false;
    };
  }, [html, css, files, lang, react, server]);

  return (
    <div className="output" role="status">
      <strong>{t('auditTitle')}</strong>
      {stale ? <p className="small">{t('auditStale')}</p> : issues === undefined ? <p className="small">{t('auditRunning')}</p> : issues === null ? <p>{t('auditFailed')}</p> : issues.length === 0 ? <p className="good">{t('auditFine')}</p> : (
        <ul className="complaints">
          {issues.map(({ rule, help, places }) => (
            <li key={rule}>
              <p>{words[rule] ? t(words[rule]) : <span lang="en" dir="ltr">{help}</span>}</p>
              {places.slice(0, 3).map((place, i) => <p key={i} className="output-error" dir="ltr">{place.length > 160 ? `${place.slice(0, 160)}…` : place}</p>)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
