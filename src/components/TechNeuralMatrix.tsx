import React, { useMemo, useState } from 'react';
import { Bot, Cpu, Search, X } from 'lucide-react';
import { TECH_MATRIX, type TechCategory, type TechSkill } from '../data/portfolioData';

const TECH_CATEGORIES: TechCategory[] = [
  'All',
  'Frontend & State',
  'Architecture',
  'Testing & CI/CD',
  'AI & Data Viz',
];

interface TechNeuralMatrixProps {
  activeCategory: TechCategory;
  onCategoryChange: (category: TechCategory) => void;
  onAskAiTwin: (prompt: string) => void;
}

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
        skill.appliedAt.toLowerCase().includes(q) ||
        skill.impact.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const activeSkill: TechSkill =
    filteredSkills.find((s) => s.name === selectedSkillName) ??
    filteredSkills[0] ??
    TECH_MATRIX[0];

  return (
    <div className="mt-8 space-y-6">
      {/* Control Strip: Category Tabs + Neural Search */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {TECH_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#00F0FF] bg-[#00F0FF] font-bold text-[#05050A] shadow-[0_0_18px_rgba(0,240,255,0.4)]'
                    : 'border-cyan-500/30 bg-[#0a1022]/80 text-slate-300 hover:border-cyan-400/70 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-cyan-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter skills, e.g. Angular, WebGL..."
            aria-label="Filter technologies by keyword"
            className="w-full rounded-xl border border-cyan-500/35 bg-[#080d1d]/90 py-2 pr-9 pl-10 font-mono text-xs text-white placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear skill filter"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Live Neural Proof Telemetry Console for Selected Skill */}
      <div className="neon-border-flow rounded-2xl bg-gradient-to-r from-[#00F0FF]/80 via-[#B026FF]/75 to-[#00FF9D]/80 p-[1.5px] shadow-[0_0_32px_rgba(0,240,255,0.2)]">
        <div className="hud-chamfer-bar flex flex-col gap-5 bg-[#070d20]/95 px-5 py-4 backdrop-blur-md lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/15 text-[#00F0FF]">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
                <span className="text-[#00FF9D]">{activeSkill.category}</span>
                <span aria-hidden="true">·</span>
                <span>Applied at {activeSkill.appliedAt}</span>
              </div>
              <h3 className="mt-0.5 font-display text-lg font-bold text-white">
                {activeSkill.name}{' '}
                <span className="ml-2 font-mono text-xs font-semibold text-[#00F0FF] tabular-nums">
                  {activeSkill.proficiency}% Mastery
                </span>
              </h3>
              <p className="mt-1 text-sm text-slate-300">{activeSkill.impact}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onAskAiTwin(`Tell me how Mohit applies ${activeSkill.name} in production`)
            }
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-purple-400/50 bg-purple-500/15 px-4 py-2 font-mono text-xs font-semibold text-purple-200 transition-colors hover:border-[#B026FF] hover:bg-purple-500/25 hover:text-white whitespace-nowrap lg:self-center"
          >
            <Bot className="h-3.5 w-3.5 text-[#B026FF]" />
            <span>Ask AI About {activeSkill.name}</span>
          </button>
        </div>
      </div>

      {/* Cybertronic Capability Grid */}
      {filteredSkills.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0a1022]/75 p-8 text-center">
          <p className="font-mono text-sm text-slate-300">
            No matching capabilities for &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              onCategoryChange('All');
            }}
            className="mt-3 rounded-lg border border-cyan-400/50 px-4 py-2 font-mono text-xs text-[#00F0FF] hover:bg-cyan-500/10"
          >
            Reset Matrix Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredSkills.map((skill) => {
            const isSelected = activeSkill.name === skill.name;
            return (
              <button
                key={skill.name}
                type="button"
                onClick={() => setSelectedSkillName(skill.name)}
                aria-pressed={isSelected}
                className={`group flex flex-col justify-between rounded-xl border p-4 text-left backdrop-blur-md transition-all duration-200 hover:-translate-y-1 ${
                  isSelected
                    ? 'border-[#00F0FF] bg-[#0b152b]/95 shadow-[0_0_28px_rgba(0,240,255,0.3)]'
                    : 'border-cyan-500/35 bg-[#070d20]/85 hover:border-[#00F0FF]/75 hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]'
                }`}
              >
                <div className="flex w-full items-start justify-between gap-2">
                  <div>
                    <p className="font-display text-sm font-bold text-white">{skill.name}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                      {skill.category} · {skill.level}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#00F0FF] tabular-nums">
                    {skill.proficiency}%
                  </span>
                </div>

                {/* Calibrated Neon Proficiency Bar */}
                <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#00F0FF] via-[#B026FF] to-[#00FF9D]'
                        : 'bg-gradient-to-r from-cyan-500/80 to-purple-500/80 group-hover:from-[#00F0FF] group-hover:to-[#00FF9D]'
                    }`}
                    style={{ width: `${skill.proficiency}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
