import '@fontsource-variable/alexandria/wght.css';
import '@fontsource-variable/readex-pro/wght.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import './styles/base.css';
import './styles/pages.css';
import './styles/lesson.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, createMemoryRouter, Outlet, RouterProvider, type RouteObject } from 'react-router';
import { AccountProvider, useAccount } from './account/context';
import { Layout } from './components/Layout';
import { I18nProvider } from './i18n';
import { AccountPage, ResetPassword, SignIn, Welcome } from './pages/AccountPages';
import { CareerPage } from './pages/CareerPage';
import { Dashboard } from './pages/Dashboard';
import { Careers, Home, NotFound } from './pages/Home';
import { LessonPage } from './pages/LessonPage';
import { PolicyPage } from './pages/PolicyPage';
import { Quiz } from './pages/Quiz';
import { privacy, terms } from './data/policies';
import { ProgressProvider } from './progress/context';

/** Without an account service these addresses don't exist. */
const AccountRoutes = () => (useAccount().service ? <Outlet /> : <NotFound />);

const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'quiz', element: <Quiz /> },
      { path: 'careers', element: <Careers /> },
      { path: 'careers/:id', element: <CareerPage /> },
      { path: 'learn/:id', element: <LessonPage /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'privacy', element: <PolicyPage key="privacy" policy={privacy} other={{ to: '/terms', policy: terms }} /> },
      { path: 'terms', element: <PolicyPage key="terms" policy={terms} other={{ to: '/privacy', policy: privacy }} /> },
      {
        element: <AccountRoutes />,
        children: [
          { path: 'sign-in', element: <SignIn key="in" /> },
          { path: 'sign-up', element: <SignIn key="up" isNew /> },
          { path: 'reset-password', element: <ResetPassword /> },
          { path: 'welcome', element: <Welcome /> },
          { path: 'account', element: <AccountPage /> },
        ],
      },
      { path: '*', element: <NotFound /> },
    ],
  },
];

// The single-file preview has no server behind it, so its addresses stay in memory.
const router = import.meta.env.MODE === 'preview' ? createMemoryRouter(routes) : createBrowserRouter(routes, { basename: import.meta.env.BASE_URL });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <AccountProvider>
        <ProgressProvider>
          <RouterProvider router={router} />
        </ProgressProvider>
      </AccountProvider>
    </I18nProvider>
  </StrictMode>,
);
