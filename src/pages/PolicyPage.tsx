import { Link } from 'react-router';
import { usePageTitle } from '../components/Layout';
import { RichText } from '../components/RichText';
import { contactUrl, policiesUpdated, type Policy } from '../data/policies';
import { useI18n } from '../i18n';

export function PolicyPage({ policy, other }: { policy: Policy; other: { to: string; policy: Policy } }) {
  const { t, l, lang } = useI18n();
  usePageTitle(l(policy.title));
  const updated = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { dateStyle: 'long' }).format(policiesUpdated);
  return (
    <article className="policy wrap">
      <h1>{l(policy.title)}</h1>
      <p className="small">{t('policyUpdated', { date: updated })}</p>
      <p className="lead">{l(policy.intro)}</p>
      {policy.sections.map((section) => (
        <section key={section.title.en}>
          <h2>{l(section.title)}</h2>
          <ul className="points">
            {section.points.map((point) => (
              <li key={point.en}><RichText text={l(point)} /></li>
            ))}
          </ul>
        </section>
      ))}
      <section>
        <h2>{t('policyContact')}</h2>
        <p>
          {t('policyContactText')} <a href={contactUrl}>{t('policyContactLink')}</a>
        </p>
        <p><Link to={other.to}>{l(other.policy.title)}</Link></p>
      </section>
    </article>
  );
}
