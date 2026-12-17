import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeMode = 'light' | 'dark' | 'cyber';
export type PageId = 'overview' | 'mind-map' | 'projects' | 'journey' | 'ai-lab';

export const APP_PAGES: { id: PageId; label: string; shortDesc: string }[] = [
  { id: 'overview', label: 'Overview', shortDesc: 'Executive profile & highlights' },
  { id: 'mind-map', label: 'Mind Map', shortDesc: 'Interactive graph & infographics' },
  { id: 'projects', label: 'Projects', shortDesc: 'Systems & 3D WebGL showcase' },
  { id: 'journey', label: 'Journey', shortDesc: '15+ year timeline & contact' },
  { id: 'ai-lab', label: 'AI Lab', shortDesc: 'Copilot blueprints & simulator' },
];

interface ThemeRouteContextValue {
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  page: PageId;
  navigate: (nextPage: PageId, anchor?: string) => void;
}

const ThemeRouteContext = createContext<ThemeRouteContextValue | null>(null);

const VALID_PAGES: PageId[] = ['overview', 'mind-map', 'projects', 'journey', 'ai-lab'];

function readInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('mkg-theme');
    if (saved === 'light' || saved === 'dark' || saved === 'cyber') return saved;
  } catch {
    // ignore storage restrictions
  }
  return 'dark';
}

function readPageFromHash(): PageId {
  try {
    const raw = window.location.hash.replace(/^#\/?/, '').split('#')[0] as PageId;
    if (VALID_PAGES.includes(raw)) return raw;
  } catch {
    // ignore
  }
  return 'overview';
}

export const ThemeRouteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(readInitialTheme);
  const [page, setPage] = useState<PageId>(readPageFromHash);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.classList.remove('dark', 'cyber');
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'cyber') {
      root.classList.add('dark', 'cyber');
    }
    try {
      localStorage.setItem('mkg-theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      const next = readPageFromHash();
      setPage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextPage: PageId, anchor?: string) => {
    setPage(nextPage);
    const targetHash = `#/${nextPage}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <ThemeRouteContext.Provider value={{ theme, setTheme: setThemeState, page, navigate }}>
      {children}
    </ThemeRouteContext.Provider>
  );
};

export function useThemeRoute(): ThemeRouteContextValue {
  const ctx = useContext(ThemeRouteContext);
  if (!ctx) {
    throw new Error('useThemeRoute must be used inside ThemeRouteProvider');
  }
  return ctx;
}
