import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { loadAccountService, type Account, type AccountService } from './service';

interface AccountValue {
  /** Null when this copy of the app runs without accounts. */
  service: AccountService | null;
  account: Account | null;
}

const AccountContext = createContext<AccountValue | null>(null);

export function AccountProvider({ children }: { children: ReactNode }) {
  const [value, setValue] = useState<AccountValue | null>(null);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let current = true;
    loadAccountService().then(
      (service) => {
        if (!current) return;
        if (!service) return setValue({ service, account: null });
        stop = service.watch((account) =>
          // Signing in is reported again on every return to the tab. Keep the
          // same object, so the progress isn't loaded again each time.
          setValue((before) =>
            before && JSON.stringify(before.account) === JSON.stringify(account) ? before : { service, account },
          ),
        );
      },
      // The account code could not load. The lessons still work.
      () => current && setValue({ service: null, account: null }),
    );
    return () => {
      current = false;
      stop?.();
    };
  }, []);

  if (!value) return null;
  return <AccountContext value={value}>{children}</AccountContext>;
}

export function useAccount(): AccountValue {
  const value = useContext(AccountContext);
  if (!value) throw new Error('useAccount must be used inside AccountProvider');
  return value;
}

/** For the account pages, which are only reachable when accounts are set up. */
export function useAccountService(): AccountService {
  const { service } = useAccount();
  return useMemo(() => {
    if (!service) throw new Error('Accounts are not set up');
    return service;
  }, [service]);
}
