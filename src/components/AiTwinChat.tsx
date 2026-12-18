import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  CheckCircle2,
  FileText,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import {
  AI_TWIN_PROMPTS,
  ROLE_FIT_PRESETS,
  analyzeRoleFit,
  getAiTwinReply,
  type AiTwinAction,
  type RoleFitAnalysis,
} from '../data/portfolioData';
import { useThemeRoute } from '../context/ThemeContext';

interface ChatMessage {
  id: string;
  sender: 'twin' | 'user';
  text: string;
  actions?: AiTwinAction[];
}

interface AiTwinChatProps {
  isOpen: boolean;
  onToggle: () => void;
  queuedPrompt?: string | null;
  onPromptConsumed?: () => void;
  onOpenCv: (
    edition?: 'standard' | 'manager' | 'infographic',
    tab?: 'pdf' | 'infographic' | 'interactive'
  ) => void;
  onLaunch3D: () => void;
}

export const AiTwinChat: React.FC<AiTwinChatProps> = ({
  isOpen,
  onToggle,
  queuedPrompt,
  onPromptConsumed,
  onOpenCv,
  onLaunch3D,
}) => {
  const { navigate } = useThemeRoute();
  const [activeTab, setActiveTab] = useState<'chat' | 'matcher'>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'twin',
      text: 'Welcome. Ask about Mohit’s Angular & Nx architecture, leadership & PR governance, 3D WebGL aviation engineering, or switch to Role Match to score a job description.',
    },
  ]);
  const [input, setInput] = useState('');
  const [roleText, setRoleText] = useState(ROLE_FIT_PRESETS[0].text);
  const [analysis, setAnalysis] = useState<RoleFitAnalysis>(() =>
    analyzeRoleFit(ROLE_FIT_PRESETS[0].text)
  );
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen && activeTab === 'chat') {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, activeTab]);

  useEffect(() => {
    if (!queuedPrompt) return;
    const trimmed = queuedPrompt.trim();
    if (!trimmed) return;

    setActiveTab('chat');
    const reply = getAiTwinReply(trimmed);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    const replyMsg: ChatMessage = {
      id: `t-${Date.now() + 1}`,
      sender: 'twin',
      text: reply.text,
      actions: reply.actions,
    };
    setMessages((prev) => [...prev, userMsg, replyMsg]);
    onPromptConsumed?.();
  }, [queuedPrompt, onPromptConsumed]);

  const sendPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const reply = getAiTwinReply(trimmed);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    const replyMsg: ChatMessage = {
      id: `t-${Date.now() + 1}`,
      sender: 'twin',
      text: reply.text,
      actions: reply.actions,
    };

    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput('');
  };

  const handleActionClick = (action: AiTwinAction) => {
    if (action.actionType === 'cv') {
      const lower = action.label.toLowerCase();
      if (lower.includes('infographic') || lower.includes('visual')) {
        onOpenCv('infographic', 'infographic');
      } else {
        const isManager = lower.includes('manager');
        onOpenCv(isManager ? 'manager' : 'standard', 'pdf');
      }
      return;
    }
    if (action.actionType === '3d') {
      onLaunch3D();
      return;
    }
    if (action.actionType === 'page' && action.page) {
      navigate(action.page, action.target?.replace(/^#/, ''));
      return;
    }
    if (action.actionType === 'scroll' && action.target) {
      const el = document.querySelector(action.target);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const runRoleMatch = (textToMatch: string) => {
    setRoleText(textToMatch);
    setAnalysis(analyzeRoleFit(textToMatch));
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end sm:bottom-5 sm:right-5">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Ask Mohit's AI Twin drawer"
          className="theme-card hud-reticle mb-3 flex h-[480px] max-h-[82vh] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-2xl shadow-2xl sm:w-[410px]"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3.5 py-2.5 sm:px-4">
            <div className="flex items-center gap-2 min-w-0">
              <BrainCircuit className="h-4 w-4 shrink-0 text-[var(--accent)]" />
              <div className="min-w-0">
                <p className="truncate font-mono text-xs font-semibold text-[var(--text-primary)]">
                  AI Portfolio Advisor
                </p>
                <p className="truncate font-mono text-[9px] text-[var(--text-muted)]">
                  Curated Local Knowledge Engine
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 font-mono text-[10px]">
                <button
                  type="button"
                  onClick={() => setActiveTab('chat')}
                  className={`rounded-md px-2 py-1 transition-all whitespace-nowrap ${
                    activeTab === 'chat'
                      ? 'hud-pill-active font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  AI Twin
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('matcher')}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 transition-all whitespace-nowrap ${
                    activeTab === 'matcher'
                      ? 'bg-[var(--accent-secondary)] font-semibold text-white shadow-[0_0_12px_var(--glow-secondary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Sparkles className="h-2.5 w-2.5" />
                  <span>Role Match</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onToggle}
                aria-label="Close AI Twin chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {activeTab === 'chat' ? (
            <>
              <div className="flex-1 space-y-3 overflow-y-auto p-3.5 sm:p-4 text-xs leading-relaxed">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-xl px-3.5 py-2.5 ${
                        msg.sender === 'user'
                          ? 'bg-[var(--accent)] font-medium text-[var(--accent-contrast)]'
                          : 'border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-primary)]'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {msg.sender === 'twin' && msg.actions && msg.actions.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {msg.actions.map((act) => (
                          <button
                            key={act.label}
                            type="button"
                            onClick={() => handleActionClick(act)}
                            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--accent)] transition-colors hover:border-[var(--accent)]"
                          >
                            <span>{act.label}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div ref={endRef} />
              </div>

              <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2">
                {AI_TWIN_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendPrompt(prompt)}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendPrompt(input);
                }}
                className="flex items-center gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Nx, leadership, AI, or contact..."
                  className="flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send question to AI Twin"
                  className="hud-btn-primary inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 space-y-3 overflow-y-auto p-3.5 sm:p-4 text-xs">
              <div>
                <p className="font-mono text-[11px] font-semibold text-[var(--metric-accent)]">
                  Role-Fit &amp; Architecture Scanner
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  Select a sample role or paste requirements to evaluate alignment with Mohit&apos;s
                  verified track record.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {ROLE_FIT_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => runRoleMatch(preset.text)}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div>
                <textarea
                  rows={3}
                  value={roleText}
                  onChange={(e) => runRoleMatch(e.target.value)}
                  placeholder="Paste job description or project requirements..."
                  aria-label="Role requirements for AI alignment scan"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-2.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                    Capability Alignment
                  </span>
                  <span className="font-mono text-sm font-bold text-[var(--metric-accent)] tabular-nums">
                    {analysis.score}% Match
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
                  <div
                    className="hud-progress-glow h-full rounded-full transition-all duration-300"
                    style={{ width: `${analysis.score}%` }}
                  />
                </div>
                <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                  {analysis.summary}
                </p>

                <div className="space-y-1 pt-1">
                  <p className="font-mono text-[10px] font-semibold text-[var(--accent)]">
                    Aligned Capabilities:
                  </p>
                  {analysis.matchedCapabilities.map((cap) => (
                    <div
                      key={cap}
                      className="flex items-start gap-1.5 text-[11px] text-[var(--text-primary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-[var(--metric-accent)]" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-1 border-t border-[var(--border-subtle)] pt-2">
                  <p className="font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                    Verified Evidence:
                  </p>
                  {analysis.relevantEvidence.map((ev) => (
                    <p key={ev} className="text-[11px] text-[var(--text-secondary)]">
                      • {ev}
                    </p>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenCv(
                      analysis.recommendedCv === 'Engineering Lead / Manager CV'
                        ? 'manager'
                        : 'standard'
                    )
                  }
                  className="hud-btn-primary mt-1 inline-flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 font-mono text-[11px] font-semibold"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Open {analysis.recommendedCv}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Floating Action Button */}
      <button
        type="button"
        onClick={onToggle}
        className="cyber-glow-card inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs font-semibold text-[var(--text-primary)] shadow-[0_0_24px_var(--glow-primary)] backdrop-blur-xl transition-transform hover:scale-105 hover:border-[var(--accent)]"
      >
        <Bot className="h-4 w-4 text-[var(--accent)]" />
        <span className="hidden sm:inline">AI Twin &amp; Role Match</span>
        <span className="sm:hidden">AI Twin</span>
      </button>
    </div>
  );
};
