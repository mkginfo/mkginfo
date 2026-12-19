import React, { useEffect, useState } from 'react';
import { Bot, CheckCircle2, ChevronDown, ChevronUp, ClipboardList, MessageSquareQuote } from 'lucide-react';
import { INTERVIEW_QA_BANK, type InterviewQaItem } from '../data/portfolioData';

interface InterviewQaDeckProps {
  onAskAiTwin: (prompt: string) => void;
}

const QA_STORAGE_KEY = 'mkg-reviewed-qa-ids';

export const InterviewQaDeck: React.FC<InterviewQaDeckProps> = ({ onAskAiTwin }) => {
  const [category, setCategory] = useState<'All' | InterviewQaItem['category']>('All');
  const [expandedId, setExpandedId] = useState<string>(INTERVIEW_QA_BANK[0]?.id ?? '');
  const [reviewedIds, setReviewedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(QA_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(QA_STORAGE_KEY, JSON.stringify(reviewedIds));
    } catch {
      // ignore storage errors
    }
  }, [reviewedIds]);

  const categories: Array<'All' | InterviewQaItem['category']> = [
    'All',
    'Architecture',
    'Leadership',
    'AI Workflow',
    'Quality & 3D',
  ];

  const items =
    category === 'All'
      ? INTERVIEW_QA_BANK
      : INTERVIEW_QA_BANK.filter((item) => item.category === category);

  const toggleReviewed = (id: string) => {
    setReviewedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="interview-qa"
      aria-label="Interactive Recruiter Interview Q and A Deck"
      className="theme-card cyber-glow-card hud-reticle scroll-mt-24 rounded-3xl p-5 sm:p-8"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent)]">
            <ClipboardList className="h-3.5 w-3.5" />
            <span>Recruiter &amp; Hiring Manager Prep</span>
          </p>
          <h2 className="mt-1 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
            Interactive Interview Q&amp;A Deck
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
            Verified answers across architecture, leadership, AI workflows, and quality—strictly
            grounded with anonymized domain outcomes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-1 self-start font-mono text-[11px]">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`rounded-lg px-2.5 py-1.5 transition-all whitespace-nowrap ${
                category === cat
                  ? 'hud-pill-active font-semibold'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
        <span>Click any question to reveal executive brief &amp; proof metric</span>
        <span className="font-semibold text-[var(--metric-accent)] tabular-nums">
          Reviewed: {reviewedIds.length} / {INTERVIEW_QA_BANK.length}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {items.map((item) => {
          const isOpen = expandedId === item.id;
          const isReviewed = reviewedIds.includes(item.id);
          return (
            <div
              key={item.id}
              className={`rounded-2xl border transition-all ${
                isOpen
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] shadow-[0_0_18px_var(--glow-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] hover:border-[var(--border-strong)]'
              }`}
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? '' : item.id)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-3 p-4 text-left"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                    {item.category}
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-[var(--text-primary)]">
                    {item.question}
                  </p>
                </div>
                {isOpen ? (
                  <ChevronUp className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" />
                ) : (
                  <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                )}
              </button>

              {isOpen && (
                <div className="space-y-3 border-t border-[var(--border-subtle)] px-4 pb-4 pt-3">
                  <p className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    <MessageSquareQuote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                    <span>{item.executiveBrief}</span>
                  </p>
                  <p className="font-mono text-[11px] font-semibold text-[var(--metric-accent)]">
                    Proof: {item.proofMetric}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => toggleReviewed(item.id)}
                      className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 font-mono text-[10px] font-semibold transition-colors ${
                        isReviewed
                          ? 'border-[var(--metric-accent)] bg-[var(--metric-soft)] text-[var(--metric-accent)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--metric-accent)]'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{isReviewed ? 'Reviewed' : 'Mark Reviewed'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onAskAiTwin(item.question)}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 font-mono text-[10px] font-semibold text-[var(--accent)] hover:border-[var(--accent)]"
                    >
                      <Bot className="h-3.5 w-3.5" />
                      <span>Go Deeper</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
