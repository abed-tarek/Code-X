import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { useAccount } from '../account/context';
import { useI18n } from '../i18n';
import { useTheme } from '../theme';
import { Icon } from './Icon';

export const Logo = () => (
  <span className="logo" dir="ltr">
    Code
    <svg viewBox="0 0 27 24" aria-hidden="true">
      <path fill="currentColor" d="M0 0H8L27 24H19Z" />
      <path fill="var(--logo-accent)" d="M19 0H27L17.4 12.1 13.4 7.05ZM9.6 11.9 13.6 16.95 8 24H0Z" />
    </svg>
    <span className="sr-only">-X</span>
  </span>
);

function Header() {
  const { t, lang, setLang } = useI18n();
  const [theme, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { service, account } = useAccount();

  useEffect(() => setOpen(false), [pathname]);

  const themeLabel = t(theme === 'dark' ? 'useLight' : 'useDark');
  const other = lang === 'en' ? 'ar' : 'en';
  return (
    <header className="site-header">
      <div className="wrap">
        <Link to="/" className="logo-link" aria-label="Code-X">
          <Logo />
        </Link>
        <nav id="main-nav" className={open ? 'open' : undefined} aria-label={t('mainMenu')}>
          <NavLink to="/careers">{t('navCareers')}</NavLink>
          <NavLink to="/quiz">{t('navQuiz')}</NavLink>
          <NavLink to="/dashboard">{t('navDashboard')}</NavLink>
          {service && (
            <NavLink to={account ? '/account' : '/sign-in'} className="account-link">
              {t(account ? 'myAccount' : 'signIn')}
            </NavLink>
          )}
        </nav>
        <div className="header-tools">
          <button type="button" className="tool" lang={other} onClick={() => setLang(other)}>
            {t('switchLanguage')}
          </button>
          <button type="button" className="tool square" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <button
            type="button"
            className="tool square menu-button"
            aria-label={t('mainMenu')}
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const { t } = useI18n();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Logo />
        <p>{t('footerLine')}</p>
        <nav aria-label={t('mainMenu')}>
          <Link to="/careers">{t('navCareers')}</Link>
          <Link to="/quiz">{t('navQuiz')}</Link>
          <Link to="/dashboard">{t('navDashboard')}</Link>
          <Link to="/privacy">{t('footerPrivacy')}</Link>
          <Link to="/terms">{t('footerTerms')}</Link>
        </nav>
      </div>
    </footer>
  );
}

export function Layout() {
  const { t } = useI18n();
  const { pathname } = useLocation();

  // Braces matter: newer browsers return a promise from scrollTo, and an
  // effect may only return a clean-up function.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#content" onClick={(event) => {
        event.preventDefault();
        document.getElementById('content')?.focus();
      }}>
        {t('skipToContent')}
      </a>
      <Header />
      <main id="content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

/** Sets the browser tab title while a page is open. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Code-X` : 'Code-X';
  }, [title]);
}
