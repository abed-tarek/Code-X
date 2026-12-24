import { Link } from 'react-router';
import { useAccount } from '../account/context';
import { useI18n } from '../i18n';
import { useProgress } from '../progress/context';

/** Says where the student's progress is kept, and offers visitors an account. */
export function SaveNote() {
  const { t } = useI18n();
  const { service, account } = useAccount();
  const { saved } = useProgress();
  if (account) return <p>{t(saved ? 'savedInAccount' : 'notSavedYet')}</p>;
  return (
    <p>
      {t('dashSaved')} {service && <Link to="/sign-up">{t('keepProgress')}</Link>}
    </p>
  );
}
