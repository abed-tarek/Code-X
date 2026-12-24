import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { useI18n } from '../i18n';
import { useTheme } from '../theme';
import { Icon } from './Icon';

export const Logo = () => (
  <span className="logo" dir="ltr">
    Code
    <svg viewBox="0 0 34 30" width="30" height="27" aria-hidden="true">
      <path d="M6 24C12 22 14 18 17 15S23 7 28 6" fill="none" stroke="var(--accent)" strokeWidth={5} strokeLinecap="round" />
      <path d="M6 6C12 8 14 12 17 15S23 23 28 24" fill="none" stroke="var(--aqua)" strokeWidth={5} strokeLinecap="round" />
    </svg>
    <span className="sr-only">-X</span>
  </span>
);

function Header() {
  const { t, lang, setLang } = useI18n();
  const [theme, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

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
