import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Bot,
  Boxes,
  Code2,
  Cpu,
  FlaskConical,
  GitBranch,
  Search,
  Server,
  Smartphone,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react';
import { TECH_MATRIX, type TechCategory, type TechSkill } from '../data/portfolioData';

const TECH_CATEGORIES: TechCategory[] = [
  'All',
  'Front-End',
  'Architecture',
  'State Management',
  'Hybrid Apps',
  'Backend & Integration',
  'Testing',
  'Engineering & Delivery',
  'AI-Assisted Engineering',
  'UI, Analytics & Viz',
];

interface TechNeuralMatrixProps {
  activeCategory: TechCategory;
  onCategoryChange: (category: TechCategory) => void;
  onAskAiTwin: (prompt: string) => void;
}

const getCategoryIcon = (category: TechCategory) => {
  switch (category) {
    case 'Front-End':
      return Code2;
    case 'Architecture':
      return Boxes;
    case 'State Management':
      return Workflow;
    case 'Hybrid Apps':
      return Smartphone;
    case 'Backend & Integration':
      return Server;
    case 'Testing':
      return FlaskConical;
    case 'Engineering & Delivery':
      return GitBranch;
    case 'AI-Assisted Engineering':
      return Sparkles;
    case 'UI, Analytics & Viz':
      return BarChart3;
    default:
      return Cpu;
  }
};

export const TechNeuralMatrix: React.FC<TechNeuralMatrixProps> = ({
  activeCategory,
  onCategoryChange,
  onAskAiTwin,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkillName, setSelectedSkillName] = useState<string>(TECH_MATRIX[0].name);

  const filteredSkills = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TECH_MATRIX.filter((skill) => {
      const matchesCat = activeCategory === 'All' || skill.category === activeCategory;
      const matchesQuery =
        !q ||
        skill.name.toLowerCase().includes(q) ||
        skill.category.toLowerCase().includes(q) ||
        skill.domainContext.toLowerCase().includes(q) ||
        skill.impact.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const activeSkill: TechSkill =
    filteredSkills.find((s) => s.name === selectedSkillName) ??
    filteredSkills[0] ??
    TECH_MATRIX[0];

  const ActiveCategoryIcon = getCategoryIcon(activeSkill.category);

  return (
    <div className="mt-8 space-y-6">
      {/* Control Strip */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-1.5">
          {TECH_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            const Icon = getCategoryIcon(category);
            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                  active
                    ? 'hud-pill-active font-semibold'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{category}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full shrink-0 lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter tools, e.g. Angular, WebGL..."
            aria-label="Filter technology universe by keyword"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 pr-9 pl-10 font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear technology filter"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Live Connected Context Console (Zero Fabricated Percentages) */}
      <div className="theme-card cyber-glow-card hud-reticle flex flex-col gap-5 rounded-2xl px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--accent-soft)] text-[var(--accent)]">
            <ActiveCategoryIcon className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--metric-accent)]">
                {activeSkill.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeSkill.status}</span>
              <span aria-hidden="true">·</span>
              <span>{activeSkill.domainContext}</span>
            </div>
            <h3 className="mt-0.5 font-display text-lg font-bold text-[var(--text-primary)]">
              {activeSkill.name}
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">{activeSkill.impact}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            onAskAiTwin(`Tell me how Mohit applies ${activeSkill.name} in enterprise delivery`)
          }
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface-muted)] px-4 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] whitespace-nowrap lg:self-center"
        >
          <Bot className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>Ask AI About {activeSkill.name}</span>
        </button>
      </div>

      {/* Technology Universe Interactive Grid */}
      {filteredSkills.length === 0 ? (
        <div className="theme-card cyber-glow-card hud-reticle rounded-2xl p-8 text-center">
          <p className="font-mono text-sm text-[var(--text-secondary)]">
            No matching technologies for &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              onCategoryChange('All');
            }}
            className="mt-3 rounded-lg border border-[var(--accent)] px-4 py-2 font-mono text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent-soft)]"
          >
            Reset Matrix Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredSkills.map((skill) => {
            const isSelected = activeSkill.name === skill.name;
            const SkillCatIcon = getCategoryIcon(skill.category);
            return (
              <button
                key={skill.name}
                type="button"
                onClick={() => setSelectedSkillName(skill.name)}
                aria-pressed={isSelected}
                className={`holo-sheen cyber-glow-card group flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-150 hover:-translate-y-0.5 ${
                  isSelected
                    ? 'hud-reticle border-[var(--accent)] bg-[var(--bg-surface)] ring-1 ring-[var(--accent)] shadow-[0_0_24px_var(--glow-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex w-full items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {skill.name}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[11px] text-[var(--text-muted)]">
                      {skill.category}
                    </p>
                  </div>
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                      isSelected
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-muted)] group-hover:text-[var(--accent)]'
                    }`}
                  >
                    <SkillCatIcon className="h-4 w-4" />
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5 font-mono text-[11px]">
                  <span
                    className={
                      skill.status === 'Exploring'
                        ? 'font-semibold text-[var(--accent-secondary)]'
                        : 'font-semibold text-[var(--metric-accent)]'
                    }
                  >
                    {skill.status}
                  </span>
                  <span className="truncate text-[var(--text-muted)]">{skill.domainContext}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
