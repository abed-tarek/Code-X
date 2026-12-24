import { Link } from 'react-router';
import { HeroMap } from '../art/HeroMap';
import { IslandPicture } from '../art/Island';
import type { LandmarkName } from '../art/landmarks';
import { CareerGrid } from '../components/CareerGrid';
import { Icon } from '../components/Icon';
import { usePageTitle } from '../components/Layout';
import { TryIt } from '../components/TryIt';
import { openLessonIds } from '../data/curriculum';
import { useI18n } from '../i18n';
import type { StringKey } from '../i18n/strings';

const journey: { landmark: LandmarkName; title: StringKey; text: StringKey }[] = [
  { landmark: 'monitor', title: 'journey1', text: 'journey1Text' },
  { landmark: 'blocks', title: 'journey2', text: 'journey2Text' },
  { landmark: 'observatory', title: 'journey3', text: 'journey3Text' },
  { landmark: 'lighthouse', title: 'journey4', text: 'journey4Text' },
];

export function Home() {
  const { t } = useI18n();
  usePageTitle();
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>{t('heroTitle')}</h1>
            <p>{t('heroText')}</p>
            <div className="actions">
              <Link to="/quiz" className="button">
                {t('heroQuiz')} <Icon name="forward" />
              </Link>
              <Link to="/careers/frontend" className="button quiet">
                {t('heroMap')}
              </Link>
            </div>
          </div>
        </div>
        <HeroMap />
      </section>

      <section className="band">
        <div className="wrap split">
          <div>
            <h2>{t('tryTitle')}</h2>
            <p className="lead">{t('tryText')}</p>
            <Link to={`/learn/${openLessonIds[0]}`} className="button quiet">
              {t('tryLesson')} <Icon name="forward" />
            </Link>
          </div>
          <TryIt />
        </div>
      </section>

      <section className="band sea">
        <div className="wrap">
          <h2>{t('journeyTitle')}</h2>
          <ol className="journey">
            {journey.map((step, i) => (
              <li key={step.title}>
                <IslandPicture landmark={step.landmark} seed={i + 11} />
                <h3>{t(step.title)}</h3>
                <p>{t(step.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>{t('careersTitle')}</h2>
          <p className="lead">{t('careersText')}</p>
          <CareerGrid />
        </div>
      </section>

      <section className="closing">
        <div className="wrap">
          <div>
            <h2>{t('closingTitle')}</h2>
            <p>{t('closingText')}</p>
          </div>
          <Link to="/quiz" className="button dark">
            {t('heroQuiz')} <Icon name="forward" />
          </Link>
        </div>
      </section>
    </>
  );
}

export function Careers() {
  const { t } = useI18n();
  usePageTitle(t('navCareers'));
  return (
    <section className="band">
      <div className="wrap">
        <h1>{t('careersTitle')}</h1>
        <p className="lead">{t('careersText')}</p>
        <CareerGrid heading="h2" />
      </div>
    </section>
  );
}

export function NotFound() {
  const { t } = useI18n();
  usePageTitle(t('notFoundTitle'));
  return (
    <section className="band message-page">
      <div className="wrap">
        <IslandPicture landmark="windmill" seed={4} />
        <h1>{t('notFoundTitle')}</h1>
        <p className="lead">{t('notFoundText')}</p>
        <Link to="/" className="button">
          {t('goHome')}
        </Link>
      </div>
    </section>
  );
}
