import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';

export type ThemeMode = 'dark' | 'light';

interface AppContextValue {
  path: string;
  navigate: (to: string) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function normalizeRoute(rawUrl: string): string {
  const clean = rawUrl.split('?')[0].split('#')[0] || '/';
  return clean.length > 1 && clean.endsWith('/') ? clean.slice(0, -1) : clean;
}

export const AppProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [path, setPath] = useState<string>(() =>
    normalizeRoute(window.location.pathname || '/')
  );

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const stored = localStorage.getItem('kavenridge-theme');
      if (stored === 'light' || stored === 'dark') {
        return stored;
      }
    } catch {
      // Ignore storage access restrictions
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('kavenridge-theme', theme);
    } catch {
      // Ignore storage access restrictions
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#071321' : '#FFFFFF');
    }
  }, [theme]);

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizeRoute(window.location.pathname || '/'));
      window.scrollTo({top: 0, behavior: 'auto'});
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (to: string) => {
      const normalized = normalizeRoute(to);
      if (normalized === path && to === path) {
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      window.history.pushState({}, '', to);
      setPath(normalized);
      window.scrollTo({top: 0, behavior: 'auto'});
    },
    [path]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <AppContext.Provider
      value={{
        path,
        navigate,
        theme,
        toggleTheme,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
