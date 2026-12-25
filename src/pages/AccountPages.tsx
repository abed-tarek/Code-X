import { useState, type ReactNode } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router';
import { useAccount, useAccountService } from '../account/context';
import { AccountError, type AccountProblem } from '../account/service';
import { IslandPicture } from '../art/Island';
import { Icon } from '../components/Icon';
import { usePageTitle } from '../components/Layout';
import { useI18n } from '../i18n';
import type { StringKey } from '../i18n/strings';
import { useProgress } from '../progress/context';

const MIN_PASSWORD = 8;

const problemText: Record<AccountProblem, StringKey> = {
  wrongPassword: 'errorWrongPassword',
  notConfirmed: 'errorNotConfirmed',
  weakPassword: 'errorWeakPassword',
  samePassword: 'errorSamePassword',
  tooMany: 'errorTooMany',
  emailNotSent: 'errorEmailNotSent',
  offline: 'errorOffline',
  unknown: 'errorUnknown',
};

/** Runs an account action and keeps track of waiting and of what went wrong. */
function useAction() {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<AccountProblem | null>(null);
  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setProblem(null);
    try {
      await action();
    } catch (error) {
      setProblem(error instanceof AccountError ? error.problem : 'unknown');
    } finally {
      setBusy(false);
    }
  };
  return { busy, problem, run };
}

type Action = ReturnType<typeof useAction>;

function Form({ action, submit, onSubmit, children }: { action: Action; submit: string; onSubmit: (values: FormData) => Promise<void>; children: ReactNode }) {
  const { t } = useI18n();
  return (
    <form
      className="account-form"
      onSubmit={(event) => {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        void action.run(() => onSubmit(values));
      }}
    >
      {children}
      <p role="alert" className="bad">{action.problem && t(problemText[action.problem])}</p>
      <button type="submit" className="button" disabled={action.busy}>{submit}</button>
    </form>
  );
}

function PasswordField({ label, isNew }: { label: string; isNew: boolean }) {
  const { t } = useI18n();
  const [shown, setShown] = useState(false);
  return (
    <div className="field">
      <label htmlFor="password">{label}</label>
      <div className="password">
        <input
          id="password"
          name="password"
          type={shown ? 'text' : 'password'}
          dir="ltr"
          required
          minLength={isNew ? MIN_PASSWORD : undefined}
          autoComplete={isNew ? 'new-password' : 'current-password'}
          aria-describedby={isNew ? 'password-hint' : undefined}
        />
        <button type="button" onClick={() => setShown(!shown)}>{t(shown ? 'hidePassword' : 'showPassword')}</button>
      </div>
      {isNew && <p className="small" id="password-hint">{t('passwordHint', { n: MIN_PASSWORD })}</p>}
    </div>
  );
}

function EmailField() {
  const { t } = useI18n();
  return (
    <div className="field">
      <label htmlFor="email">{t('email')}</label>
      <input id="email" name="email" type="email" dir="ltr" required autoComplete="email" />
    </div>
  );
}

function Frame({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
  const { t } = useI18n();
  usePageTitle(title);
  return (
    <section className="account-page band sea">
      <div className="wrap split">
        <IslandPicture landmark="lighthouse" seed={5} className="result-island" />
        <div className="account-card">
          <h1>{title}</h1>
          {text && <p className="lead">{text}</p>}
          {children}
          {import.meta.env.MODE === 'preview' && <p className="small preview-note">{t('previewAccounts')}</p>}
        </div>
      </div>
    </section>
  );
}

const text = (values: FormData, name: string) => String(values.get(name) ?? '');

export function SignIn({ isNew = false }: { isNew?: boolean }) {
  const { t } = useI18n();
  const service = useAccountService();
  const { account } = useAccount();
  const action = useAction();
  const [confirmEmail, setConfirmEmail] = useState<string | null>(null);

  if (account) return <Navigate to="/dashboard" replace />;
  if (confirmEmail) {
    return (
      <Frame title={t('checkEmail')} text={t('checkEmailText', { email: confirmEmail })}>
        <p>{t('checkEmailExisting')} <Link to="/sign-in">{t('signIn')}</Link></p>
      </Frame>
    );
  }
  return (
    <Frame title={t(isNew ? 'signUp' : 'signIn')} text={isNew ? t('signUpText') : undefined}>
      {service.hasGoogle && (
        <>
          <button type="button" className="button google" disabled={action.busy} onClick={() => void action.run(() => service.signInWithGoogle())}>
            <GoogleMark /> {t('withGoogle')}
          </button>
          <p className="or">{t('orEmail')}</p>
        </>
      )}
      <Form
        action={action}
        submit={t(isNew ? 'signUp' : 'signIn')}
        onSubmit={async (values) => {
          const email = text(values, 'email').trim();
          if (!isNew) return service.signIn(email, text(values, 'password'));
          const next = await service.signUp(text(values, 'name').trim(), email, text(values, 'password'));
          if (next === 'confirm') setConfirmEmail(email);
        }}
      >
        {isNew && (
          <div className="field">
            <label htmlFor="name">{t('yourName')}</label>
            <input id="name" name="name" required maxLength={60} autoComplete="given-name" dir="auto" />
          </div>
        )}
        <EmailField />
        <PasswordField label={t('password')} isNew={isNew} />
      </Form>
      <p className="small agree">
        {t('agreeBefore')} <Link to="/terms">{t('termsLink')}</Link>. {t('agreeData')} <Link to="/privacy">{t('privacyLink')}</Link>.
      </p>
      {!isNew && <p><Link to="/reset-password">{t('forgotPassword')}</Link></p>}
      <p>
        {t(isNew ? 'haveAccount' : 'noAccount')} <Link to={isNew ? '/sign-in' : '/sign-up'}>{t(isNew ? 'signIn' : 'signUp')}</Link>
      </p>
    </Frame>
  );
}

export function ResetPassword() {
  const { t } = useI18n();
  const service = useAccountService();
  const action = useAction();
  const [sentTo, setSentTo] = useState<string | null>(null);

  if (sentTo) {
    return (
      <Frame title={t('checkEmail')} text={t('resetSent', { email: sentTo })}>
        <p><Link to="/sign-in">{t('signIn')}</Link></p>
      </Frame>
    );
  }
  return (
    <Frame title={t('resetTitle')} text={t('resetText')}>
      <Form
        action={action}
        submit={t('sendLink')}
        onSubmit={async (values) => {
          const email = text(values, 'email').trim();
          await service.sendResetLink(email);
          setSentTo(email);
        }}
      >
        <EmailField />
      </Form>
      <p><Link to="/sign-in">{t('signIn')}</Link></p>
    </Frame>
  );
}

/** Where email links and Google bring the student back to. */
export function Welcome() {
  const { t } = useI18n();
  const { account } = useAccount();
  const [params] = useSearchParams();
  if (account) return <Navigate to={params.get('next') === 'password' ? '/account' : '/dashboard'} replace />;
  return (
    <Frame title={t('linkFailed')} text={t('linkFailedText')}>
      <div className="actions">
        <Link to="/sign-in" className="button">{t('signIn')}</Link>
        <Link to="/reset-password" className="button quiet">{t('forgotPassword')}</Link>
      </div>
    </Frame>
  );
}

export function AccountPage() {
  const { t } = useI18n();
  const service = useAccountService();
  const { account } = useAccount();
  const { saved } = useProgress();
  const navigate = useNavigate();
  const password = useAction();
  const leaving = useAction();
  const [changed, setChanged] = useState(false);

  if (!account) return <Navigate to="/sign-in" replace />;
  return (
    <Frame title={t('myAccount')}>
      <p><strong><bdi>{account.name}</bdi></strong><br /><bdi>{account.email}</bdi></p>
      <p className={saved ? 'good' : 'bad'}>{t(saved ? 'savedInAccount' : 'notSavedYet')}</p>
      <h2>{t('newPassword')}</h2>
      {changed ? (
        <p role="status" className="chosen"><Icon name="check" /> {t('passwordChanged')}</p>
      ) : (
        <Form
          action={password}
          submit={t('savePassword')}
          onSubmit={async (values) => {
            await service.changePassword(text(values, 'password'));
            setChanged(true);
          }}
        >
          <PasswordField label={t('newPassword')} isNew />
        </Form>
      )}
      <div className="sign-out">
        <p role="alert" className="bad">{leaving.problem && t(problemText[leaving.problem])}</p>
        <button
          type="button"
          className="button quiet"
          disabled={leaving.busy}
          onClick={() =>
            void leaving.run(async () => {
              await service.signOut();
              void navigate('/');
            })
          }
        >
          {t('signOut')}
        </button>
      </div>
    </Frame>
  );
}

const GoogleMark = () => (
  <svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true">
    <path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.100-.4-4.500H24v8.500h11.800c-.5 2.800-2.100 5.100-4.400 6.700v5.500h7.100c4.200-3.800 6.600-9.500 6.600-16.200Z" />
    <path fill="#34A853" d="M24 46c5.900 0 10.900-2 14.500-5.300l-7.100-5.500c-2 1.300-4.500 2.100-7.400 2.100-5.700 0-10.500-3.800-12.300-9H4.400v5.700C8 41.100 15.400 46 24 46Z" />
    <path fill="#FBBC05" d="M11.700 28.300c-.4-1.300-.7-2.800-.7-4.300s.300-3 .7-4.300V14H4.400C2.900 17 2 20.400 2 24s.9 7 2.400 10l7.300-5.700Z" />
    <path fill="#EA4335" d="M24 10.700c3.200 0 6.100 1.100 8.400 3.300l6.300-6.300C34.900 4.200 29.900 2 24 2 15.400 2 8 6.900 4.400 14l7.300 5.700c1.800-5.200 6.600-9 12.300-9Z" />
  </svg>
);
