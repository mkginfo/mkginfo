import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Box,
  Compass,
  FileText,
  Layers,
  Palette,
  Printer,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  APP_PAGES,
  useThemeRoute,
  type PageId,
  type ThemeMode,
} from '../context/ThemeContext';
import {
  CAREER_TIMELINE,
  FEATURED_CASE_STUDIES,
  TECH_MATRIX,
  VISITOR_LENSES,
  type TechCategory,
} from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCv: (edition?: 'standard' | 'manager' | 'infographic', tab?: 'pdf' | 'infographic' | 'interactive') => void;
  onOpenDossier: () => void;
  onOpen3D: () => void;
  onAskAiTwin: (prompt: string) => void;
  onJumpToSkillCategory: (category: TechCategory) => void;
}

interface PaletteItem {
  id: string;
  group: 'Navigation' | 'Actions & Views' | 'Skills' | 'Case Studies' | 'Career' | 'Themes';
  title: string;
  subtitle: string;
  keywords: string;
  icon: React.ComponentType<{ className?: string }>;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenCv,
  onOpenDossier,
  onOpen3D,
  onAskAiTwin,
  onJumpToSkillCategory,
}) => {
  const { navigate, setTheme, setLens } = useThemeRoute();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const items = useMemo<PaletteItem[]>(() => {
    const list: PaletteItem[] = [];

    APP_PAGES.forEach((p) => {
      list.push({
        id: `page-${p.id}`,
        group: 'Navigation',
        title: `Go to ${p.label}`,
        subtitle: p.shortDesc,
        keywords: `${p.id} ${p.label} ${p.shortDesc}`,
        icon: Compass,
        run: () => navigate(p.id as PageId),
      });
    });

    list.push(
      {
        id: 'act-dossier',
        group: 'Actions & Views',
        title: 'Open Print-Ready Executive Dossier',
        subtitle: 'One-click consolidated summary for hiring managers & print PDF',
        keywords: 'print pdf dossier executive summary recruiter',
        icon: Printer,
        run: () => onOpenDossier(),
      },
      {
        id: 'act-cv-infographic',
        group: 'Actions & Views',
        title: 'Open Infographic Resume',
        subtitle: 'Visual architecture career overview & high-res preview',
        keywords: 'cv resume infographic visual download',
        icon: Sparkles,
        run: () => onOpenCv('infographic', 'infographic'),
      },
      {
        id: 'act-cv-standard',
        group: 'Actions & Views',
        title: 'Download Standard Senior / Lead CV',
        subtitle: 'ATS-friendly PDF CV edition',
        keywords: 'cv resume pdf standard senior lead download',
        icon: FileText,
        run: () => onOpenCv('standard', 'pdf'),
      },
      {
        id: 'act-cv-manager',
        group: 'Actions & Views',
        title: 'Download Engineering Lead / Manager CV',
        subtitle: 'Leadership & governance focused PDF edition',
        keywords: 'cv resume manager engineering lead download',
        icon: FileText,
        run: () => onOpenCv('manager', 'pdf'),
      },
      {
        id: 'act-3d',
        group: 'Actions & Views',
        title: 'Launch 3D Aircraft WebGL Model',
        subtitle: 'Interactive Three.js structural aircraft viewer',
        keywords: '3d webgl threejs aircraft aviation model',
        icon: Box,
        run: () => onOpen3D(),
      },
      {
        id: 'act-ai-twin',
        group: 'Actions & Views',
        title: 'Ask AI Twin & Role-Fit Matcher',
        subtitle: 'Stream verified answers or score a job description with Gemini',
        keywords: 'ai twin chat gemini role fit analyzer interview qa',
        icon: Bot,
        run: () => onAskAiTwin('Summarize Mohit Kumar Gupta’s strongest leadership and frontend architecture outcomes.'),
      },
      {
        id: 'act-mfe',
        group: 'Actions & Views',
        title: 'Jump to Micro-Frontend Architecture Diagram',
        subtitle: 'Interactive Nx Monorepo & Module Federation topology',
        keywords: 'mfe microfrontend nx module federation diagram architecture',
        icon: Layers,
        run: () => navigate('projects', 'mfe-topology'),
      }
    );

    VISITOR_LENSES.forEach((lens) => {
      list.push({
        id: `lens-${lens.id}`,
        group: 'Actions & Views',
        title: `Switch Perspective: ${lens.label}`,
        subtitle: lens.headline,
        keywords: `lens perspective ${lens.label} ${lens.headline}`,
        icon: Sparkles,
        run: () => {
          setLens(lens.id);
          navigate('overview', 'adaptive-brief');
        },
      });
    });

    FEATURED_CASE_STUDIES.forEach((study) => {
      list.push({
        id: `study-${study.id}`,
        group: 'Case Studies',
        title: study.title,
        subtitle: `${study.domain} · ${study.metrics[0] ?? ''}`,
        keywords: `${study.title} ${study.domain} ${study.stack.join(' ')}`,
        icon: Layers,
        run: () => navigate('projects'),
      });
    });

    CAREER_TIMELINE.forEach((role) => {
      list.push({
        id: `career-${role.id}`,
        group: 'Career',
        title: `${role.company} — ${role.role}`,
        subtitle: `${role.period} · ${role.domain}`,
        keywords: `${role.company} ${role.role} ${role.domain} ${role.tags.join(' ')}`,
        icon: FileText,
        run: () => navigate('journey'),
      });
    });

    TECH_MATRIX.forEach((skill) => {
      list.push({
        id: `skill-${skill.name}`,
        group: 'Skills',
        title: skill.name,
        subtitle: `${skill.category} · ${skill.status}`,
        keywords: `${skill.name} ${skill.category} ${skill.domainContext} ${skill.status}`,
        icon: Sparkles,
        run: () => onJumpToSkillCategory(skill.category),
      });
    });

    const themes: { id: ThemeMode; label: string; desc: string }[] = [
      { id: 'dark', label: 'Cyber Dark Theme', desc: 'Deep navy & glowing cyan HUD (Default)' },
      { id: 'light', label: 'Holo Light Theme', desc: 'Clean enterprise ice-blue theme' },
      { id: 'cyber', label: 'Neon Cyber Theme', desc: 'High-contrast obsidian, cyan & magenta' },
    ];
    themes.forEach((t) => {
      list.push({
        id: `theme-${t.id}`,
        group: 'Themes',
        title: t.label,
        subtitle: t.desc,
        keywords: `theme color mode ${t.id} ${t.label}`,
        icon: Palette,
        run: () => setTheme(t.id),
      });
    });

    return list;
  }, [navigate, onAskAiTwin, onJumpToSkillCategory, onOpen3D, onOpenCv, onOpenDossier, setLens, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 18);
  }, [items, query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered, isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global search and quick jump palette"
      onClick={onClose}
      className="print-hide fixed inset-0 z-50 flex items-start justify-center bg-slate-950/75 px-4 pt-20 backdrop-blur-sm sm:pt-28"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="theme-card hud-reticle w-full max-w-2xl overflow-hidden rounded-2xl shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--accent)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search skills, pages, case studies, CV, 3D model, or themes..."
            className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center font-mono text-xs text-[var(--text-muted)]">
              No matching pages, skills, or actions for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="space-y-1" role="listbox">
              {filtered.map((item, idx) => {
                const Icon = item.icon;
                const active = idx === activeIndex;
                return (
                  <li key={item.id} role="option" aria-selected={active}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        item.run();
                        onClose();
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? 'bg-[var(--accent-soft)] text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)]'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                            active
                              ? 'border-[var(--accent)] bg-[var(--bg-surface)] text-[var(--accent)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-muted)]'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate font-display text-sm font-semibold text-[var(--text-primary)]">
                            {item.title}
                          </span>
                          <span className="block truncate font-mono text-[11px] text-[var(--text-muted)]">
                            {item.group} · {item.subtitle}
                          </span>
                        </span>
                      </span>
                      <ArrowRight className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[var(--accent)]' : 'opacity-30'}`} />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-4 py-2 font-mono text-[10px] text-[var(--text-muted)]">
          <span>Use ↑ ↓ arrows and Enter to jump</span>
          <span>Esc to close · Press Ctrl+K / ⌘K anytime</span>
        </div>
      </div>
    </div>
  );
};
