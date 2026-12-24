import '@fontsource-variable/alexandria/wght.css';
import '@fontsource-variable/readex-pro/wght.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import './styles/base.css';
import './styles/pages.css';
import './styles/lesson.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, createMemoryRouter, RouterProvider, type RouteObject } from 'react-router';
import { Layout } from './components/Layout';
import { I18nProvider } from './i18n';
import { CareerPage } from './pages/CareerPage';
import { Dashboard } from './pages/Dashboard';
import { Careers, Home, NotFound } from './pages/Home';
import { LessonPage } from './pages/LessonPage';
import { Quiz } from './pages/Quiz';
import { ProgressProvider } from './progress/context';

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
      { path: '*', element: <NotFound /> },
    ],
  },
];

// The single-file preview has no server behind it, so its addresses stay in memory.
const router = import.meta.env.MODE === 'preview' ? createMemoryRouter(routes) : createBrowserRouter(routes);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <ProgressProvider>
        <RouterProvider router={router} />
      </ProgressProvider>
    </I18nProvider>
  </StrictMode>,
);
