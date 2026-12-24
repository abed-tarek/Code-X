import { Link } from 'react-router';
import { IslandPicture } from '../art/Island';
import { careerList } from '../data/careers';
import { useI18n } from '../i18n';

export function CareerGrid({ heading: Heading = 'h3' }: { heading?: 'h2' | 'h3' }) {
  const { t, l } = useI18n();
  return (
    <ul className="careers">
      {careerList.map((career, i) => (
        <li key={career.id} className={career.open ? 'career is-open' : 'career'}>
          <IslandPicture landmark={career.landmark} seed={i + 2} />
          <div>
            <span className={career.open ? 'status open' : 'status'}>{t(career.open ? 'open' : 'comingSoon')}</span>
            <Heading>
              <Link to={`/careers/${career.id}`}>{l(career.name)}</Link>
            </Heading>
            <p>{l(career.work)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
