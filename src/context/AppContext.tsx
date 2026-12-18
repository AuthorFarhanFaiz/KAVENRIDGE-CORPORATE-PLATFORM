import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';
import {INITIAL_INSIGHTS, InsightArticle} from '../data/kavenridgeData';

export type ThemeMode = 'dark' | 'light';

interface AppContextValue {
  path: string;
  navigate: (to: string) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  insights: InsightArticle[];
  insightsLoading: boolean;
  refreshInsights: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [path, setPath] = useState<string>(() => {
    const raw = window.location.pathname || '/';
    return raw.length > 1 && raw.endsWith('/') ? raw.slice(0, -1) : raw;
  });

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

  const [insights, setInsights] = useState<InsightArticle[]>(INITIAL_INSIGHTS);
  const [insightsLoading, setInsightsLoading] = useState<boolean>(false);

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
      const raw = window.location.pathname || '/';
      const normalized = raw.length > 1 && raw.endsWith('/') ? raw.slice(0, -1) : raw;
      setPath(normalized);
      window.scrollTo({top: 0, behavior: 'auto'});
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (to: string) => {
      const normalized = to.length > 1 && to.endsWith('/') ? to.slice(0, -1) : to;
      if (normalized === path) {
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      window.history.pushState({}, '', normalized);
      setPath(normalized);
      window.scrollTo({top: 0, behavior: 'auto'});
    },
    [path]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const refreshInsights = useCallback(async () => {
    setInsightsLoading(true);
    try {
      const res = await fetch('/api/insights', {
        headers: {Accept: 'application/json'},
      });
      if (res.ok) {
        const data = (await res.json()) as {articles?: InsightArticle[]};
        if (Array.isArray(data.articles) && data.articles.length > 0) {
          setInsights(data.articles);
        }
      }
    } catch {
      // Keep bundled articles when offline or in static preview
    } finally {
      setInsightsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshInsights();
  }, [refreshInsights]);

  return (
    <AppContext.Provider
      value={{
        path,
        navigate,
        theme,
        toggleTheme,
        insights,
        insightsLoading,
        refreshInsights,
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
