import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { VisitorLensId } from '../data/portfolioData';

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
  lens: VisitorLensId;
  setLens: (next: VisitorLensId) => void;
  reducedMotion: boolean;
  setReducedMotion: (next: boolean) => void;
  highContrast: boolean;
  setHighContrast: (next: boolean) => void;
  navigate: (nextPage: PageId, anchor?: string) => void;
  getShareableUrl: () => string;
}

const ThemeRouteContext = createContext<ThemeRouteContextValue | null>(null);

const VALID_PAGES: PageId[] = ['overview', 'mind-map', 'projects', 'journey', 'ai-lab'];
const VALID_THEMES: ThemeMode[] = ['light', 'dark', 'cyber'];
const VALID_LENSES: VisitorLensId[] = ['executive', 'architect', 'domain'];

function parseHashState(): { page?: PageId; theme?: ThemeMode; lens?: VisitorLensId } {
  try {
    const rawHash = window.location.hash.replace(/^#\/?/, '');
    const [pathPart, queryPart] = rawHash.split('?');
    const cleanPage = pathPart.split('#')[0] as PageId;
    const params = new URLSearchParams(queryPart || '');
    const urlTheme = params.get('theme') as ThemeMode | null;
    const urlLens = params.get('lens') as VisitorLensId | null;

    return {
      page: VALID_PAGES.includes(cleanPage) ? cleanPage : undefined,
      theme: urlTheme && VALID_THEMES.includes(urlTheme) ? urlTheme : undefined,
      lens: urlLens && VALID_LENSES.includes(urlLens) ? urlLens : undefined,
    };
  } catch {
    return {};
  }
}

function readInitialTheme(): ThemeMode {
  const fromHash = parseHashState().theme;
  if (fromHash) return fromHash;
  try {
    const saved = localStorage.getItem('mkg-theme');
    if (saved && VALID_THEMES.includes(saved as ThemeMode)) return saved as ThemeMode;
  } catch {
    // ignore storage restrictions
  }
  return 'dark';
}

function readInitialLens(): VisitorLensId {
  const fromHash = parseHashState().lens;
  if (fromHash) return fromHash;
  try {
    const saved = localStorage.getItem('mkg-lens');
    if (saved && VALID_LENSES.includes(saved as VisitorLensId)) return saved as VisitorLensId;
  } catch {
    // ignore storage restrictions
  }
  return 'executive';
}

function readPageFromHash(): PageId {
  return parseHashState().page ?? 'overview';
}

function buildHashUrl(page: PageId, theme: ThemeMode, lens: VisitorLensId): string {
  const params = new URLSearchParams();
  params.set('theme', theme);
  params.set('lens', lens);
  return `#/${page}?${params.toString()}`;
}

function readInitialBool(key: string, fallback = false): boolean {
  try {
    const saved = localStorage.getItem(key);
    if (saved === 'true') return true;
    if (saved === 'false') return false;
  } catch {
    // ignore storage restrictions
  }
  return fallback;
}

export const ThemeRouteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(readInitialTheme);
  const [lens, setLensState] = useState<VisitorLensId>(readInitialLens);
  const [page, setPage] = useState<PageId>(readPageFromHash);
  const [reducedMotion, setReducedMotionState] = useState<boolean>(() => {
    const osPrefers =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return readInitialBool('mkg-reduced-motion', Boolean(osPrefers));
  });
  const [highContrast, setHighContrastState] = useState<boolean>(() =>
    readInitialBool('mkg-high-contrast', false)
  );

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
    document.documentElement.setAttribute('data-reduced-motion', String(reducedMotion));
    try {
      localStorage.setItem('mkg-reduced-motion', String(reducedMotion));
    } catch {
      // ignore
    }
  }, [reducedMotion]);

  useEffect(() => {
    document.documentElement.setAttribute('data-high-contrast', String(highContrast));
    try {
      localStorage.setItem('mkg-high-contrast', String(highContrast));
    } catch {
      // ignore
    }
  }, [highContrast]);

  useEffect(() => {
    try {
      localStorage.setItem('mkg-lens', lens);
    } catch {
      // ignore
    }
  }, [lens]);

  // Keep deep-link URL state synced cleanly
  useEffect(() => {
    const nextHash = buildHashUrl(page, theme, lens);
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, [page, theme, lens]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashState();
      if (parsed.page) setPage(parsed.page);
      if (parsed.theme) setThemeState(parsed.theme);
      if (parsed.lens) setLensState(parsed.lens);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (nextPage: PageId, anchor?: string) => {
      setPage(nextPage);
      const targetHash = buildHashUrl(nextPage, theme, lens);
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
        }, 70);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [theme, lens]
  );

  const getShareableUrl = useCallback(() => {
    return `${window.location.origin}${window.location.pathname}${buildHashUrl(page, theme, lens)}`;
  }, [page, theme, lens]);

  return (
    <ThemeRouteContext.Provider
      value={{
        theme,
        setTheme: setThemeState,
        page,
        lens,
        setLens: setLensState,
        reducedMotion,
        setReducedMotion: setReducedMotionState,
        highContrast,
        setHighContrast: setHighContrastState,
        navigate,
        getShareableUrl,
      }}
    >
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
