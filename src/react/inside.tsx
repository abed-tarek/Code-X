// Runs inside the page of a student, before their code. See bundle.ts.
import * as react from 'react';
import * as jsxRuntime from 'react/jsx-runtime';
import * as reactDom from 'react-dom';
import * as client from 'react-dom/client';
import * as router from 'react-router';

/** Shows where the visitor is, and goes somewhere else on Enter. */
function AddressBar() {
  const { pathname, search } = router.useLocation();
  const navigate = router.useNavigate();
  const here = pathname + search;
  return (
    <form
      className="codex-address"
      dir="ltr"
      onSubmit={(event) => {
        event.preventDefault();
        void navigate(String(new FormData(event.currentTarget).get('address')) || '/');
      }}
    >
      <input key={here} name="address" aria-label="Address" defaultValue={here} />
    </form>
  );
}

/** The practice page has no address of its own, so the router keeps one in memory. */
function BrowserRouter({ children }: { children?: react.ReactNode }) {
  return (
    <router.MemoryRouter>
      <AddressBar />
      {children}
    </router.MemoryRouter>
  );
}

(globalThis as any).codexModules = {
  react,
  'react/jsx-runtime': jsxRuntime,
  'react-dom': reactDom,
  'react-dom/client': client,
  'react-router': { ...router, BrowserRouter },
};
