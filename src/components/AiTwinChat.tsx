import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Bookmark,
  Bot,
  BrainCircuit,
  CheckCircle2,
  ClipboardList,
  Download,
  FileText,
  Loader2,
  Printer,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  AI_TWIN_PROMPTS,
  INTERVIEW_QA_BANK,
  ROLE_FIT_PRESETS,
  analyzeRoleFit,
  getAiTwinReply,
  type AiTwinAction,
  type RoleFitAnalysis,
} from '../data/portfolioData';
import { useThemeRoute } from '../context/ThemeContext';
import { downloadRoleFitBriefPdf } from '../utils/pdfExport';

interface ChatMessage {
  id: string;
  sender: 'twin' | 'user';
  text: string;
  mode?: 'gemini' | 'offline';
  streaming?: boolean;
  followUpQuestion?: string;
  actions?: AiTwinAction[];
}

interface ExtendedRoleFit extends RoleFitAnalysis {
  mode: 'gemini' | 'offline';
  considerations?: string[];
  interviewQuestions?: Array<{ question: string; talkingPoint: string }>;
}

interface SavedRoleScan {
  id: string;
  savedAt: string;
  title: string;
  jobDescription: string;
  analysis: ExtendedRoleFit;
}

const SAVED_SCANS_STORAGE_KEY = 'mkg-saved-role-fits';

function loadSavedScans(): SavedRoleScan[] {
  try {
    const raw = localStorage.getItem(SAVED_SCANS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 8) : [];
  } catch {
    return [];
  }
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
  const [activeTab, setActiveTab] = useState<'chat' | 'matcher' | 'qa'>('chat');
  const [audienceMode, setAudienceMode] = useState<'recruiter' | 'architect' | 'leadership'>(
    'recruiter'
  );
  const [geminiAvailable, setGeminiAvailable] = useState<boolean | null>(null);
  const [useOfflineMode, setUseOfflineMode] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'twin',
      text: 'Welcome. Ask about Mohit’s Angular & Nx architecture, leadership & PR governance, 3D WebGL aviation engineering, or switch to Role Match to score and save job descriptions.',
    },
  ]);
  const [input, setInput] = useState('');

  const [roleText, setRoleText] = useState(ROLE_FIT_PRESETS[0].text);
  const [analysis, setAnalysis] = useState<ExtendedRoleFit>(() => ({
    ...analyzeRoleFit(ROLE_FIT_PRESETS[0].text),
    mode: 'offline',
  }));
  const [savedScans, setSavedScans] = useState<SavedRoleScan[]>(loadSavedScans);
  const [isScanningRole, setIsScanningRole] = useState(false);
  const [roleScanNotice, setRoleScanNotice] = useState<string | null>(null);

  const [qaFilter, setQaFilter] = useState<
    'All' | 'Architecture' | 'Leadership' | 'AI Workflow' | 'Quality & 3D'
  >('All');

  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_SCANS_STORAGE_KEY, JSON.stringify(savedScans.slice(0, 8)));
    } catch {
      // ignore storage errors
    }
  }, [savedScans]);

  useEffect(() => {
    let active = true;
    fetch('/api/capabilities')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setGeminiAvailable(Boolean(data.geminiEnabled));
      })
      .catch(() => {
        if (active) setGeminiAvailable(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (isOpen && activeTab === 'chat') {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, activeTab, isSending]);

  const sendPrompt = useCallback(
    async (text: string, forceOffline = false) => {
      const trimmed = text.trim();
      if (!trimmed || isSending) return;

      setChatError(null);
      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        sender: 'user',
        text: trimmed,
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');

      const shouldTryLive = !forceOffline && !useOfflineMode && geminiAvailable !== false;

      if (!shouldTryLive) {
        const reply = getAiTwinReply(trimmed);
        setMessages((prev) => [
          ...prev,
          {
            id: `t-${Date.now() + 1}`,
            sender: 'twin',
            mode: 'offline',
            text: reply.text,
            actions: reply.actions,
          },
        ]);
        return;
      }

      const streamMsgId = `t-${Date.now() + 1}`;
      setIsSending(true);
      setMessages((prev) => [
        ...prev,
        {
          id: streamMsgId,
          sender: 'twin',
          mode: 'gemini',
          streaming: true,
          text: '',
        },
      ]);

      try {
        const historySnapshot = messages.slice(-6).map((m) => ({
          sender: m.sender,
          text: m.text,
        }));

        const res = await fetch('/api/ai-twin/stream', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: trimmed,
            audienceMode,
            history: historySnapshot,
          }),
        });

        if (!res.ok || !res.body) {
          const maybeErr = await res.json().catch(() => null);
          throw new Error(maybeErr?.error || 'Live Gemini streaming is unavailable right now.');
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let accumulated = '';

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const frames = buffer.split('\n\n');
          buffer = frames.pop() ?? '';

          for (const frame of frames) {
            const line = frame.trim();
            if (!line.startsWith('data:')) continue;
            const jsonText = line.slice(5).trim();
            if (!jsonText) continue;
            const evt = JSON.parse(jsonText) as {
              type: 'delta' | 'done' | 'error';
              text?: string;
              error?: string;
            };
            if (evt.type === 'error') {
              throw new Error(evt.error || 'Streaming error from Gemini.');
            }
            if (evt.type === 'delta' && evt.text) {
              accumulated += evt.text;
              const snapshot = accumulated;
              setMessages((prev) =>
                prev.map((m) => (m.id === streamMsgId ? { ...m, text: snapshot } : m))
              );
            }
          }
        }

        const finalFallback = getAiTwinReply(trimmed);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === streamMsgId
              ? {
                  ...m,
                  streaming: false,
                  text: accumulated.trim() || finalFallback.text,
                  actions: finalFallback.actions,
                }
              : m
          )
        );
      } catch (err) {
        const errMsg =
          err instanceof Error ? err.message : 'Live Gemini service unavailable right now.';
        setChatError(errMsg);
        const fallback = getAiTwinReply(trimmed);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === streamMsgId
              ? {
                  ...m,
                  mode: 'offline',
                  streaming: false,
                  text: `${fallback.text} (Verified-CV fallback shown while live Gemini is unavailable.)`,
                  actions: fallback.actions,
                }
              : m
          )
        );
      } finally {
        setIsSending(false);
      }
    },
    [audienceMode, geminiAvailable, isSending, messages, useOfflineMode]
  );

  useEffect(() => {
    if (!queuedPrompt) return;
    const trimmed = queuedPrompt.trim();
    if (!trimmed) return;
    setActiveTab('chat');
    onPromptConsumed?.();
    void sendPrompt(trimmed);
  }, [queuedPrompt, onPromptConsumed, sendPrompt]);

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

  const runOfflineRoleMatch = (textToMatch: string) => {
    setRoleText(textToMatch);
    setRoleScanNotice(null);
    setAnalysis({
      ...analyzeRoleFit(textToMatch),
      mode: 'offline',
    });
  };

  const runLiveGeminiRoleMatch = async () => {
    const trimmed = roleText.trim();
    if (trimmed.length < 10) {
      setRoleScanNotice('Please enter at least 10 characters of job requirements to evaluate.');
      return;
    }
    setRoleScanNotice(null);
    setIsScanningRole(true);
    try {
      const res = await fetch('/api/role-fit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobDescription: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Live Gemini Role-Fit scan is unavailable.');
      }
      setAnalysis({
        mode: 'gemini',
        score: data.score,
        recommendedCv: data.recommendedCv,
        summary: data.summary,
        matchedCapabilities: data.matchedCapabilities ?? [],
        relevantEvidence: data.relevantEvidence ?? [],
        considerations: data.considerations ?? [],
        interviewQuestions: data.interviewQuestions ?? [],
      });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Live Gemini scan unavailable; showing offline evaluation.';
      setRoleScanNotice(msg);
      setAnalysis({
        ...analyzeRoleFit(trimmed),
        mode: 'offline',
      });
    } finally {
      setIsScanningRole(false);
    }
  };

  const handleSaveCurrentScan = () => {
    const snippet = roleText.trim().slice(0, 44);
    const title = snippet.length > 0 ? `${snippet}${roleText.trim().length > 44 ? '…' : ''}` : 'Saved Role Scan';
    const nextScan: SavedRoleScan = {
      id: `scan-${Date.now()}`,
      savedAt: new Date().toISOString().slice(0, 10),
      title,
      jobDescription: roleText,
      analysis,
    };
    setSavedScans((prev) => [nextScan, ...prev].slice(0, 8));
    setRoleScanNotice('Saved role-fit scan locally on this device.');
  };

  const downloadRoleFitBrief = () => {
    const lines = [
      `MOHIT KUMAR GUPTA — EXECUTIVE ROLE-FIT BRIEF`,
      `Generated: ${new Date().toISOString().slice(0, 10)}`,
      `Evaluation Mode: ${analysis.mode === 'gemini' ? 'Live Gemini Verified-CV Analysis' : 'Verified-CV Scanner'}`,
      `Recommended CV Edition: ${analysis.recommendedCv}`,
      `Capability Alignment Score: ${analysis.score}%`,
      ``,
      `SUMMARY`,
      `${analysis.summary}`,
      ``,
      `ALIGNED CAPABILITIES`,
      ...analysis.matchedCapabilities.map((c) => `- ${c}`),
      ``,
      `VERIFIED EVIDENCE`,
      ...analysis.relevantEvidence.map((e) => `- ${e}`),
    ];

    if (analysis.considerations && analysis.considerations.length > 0) {
      lines.push(
        '',
        'HONEST CONSIDERATIONS / RAMP-UP',
        ...analysis.considerations.map((c) => `- ${c}`)
      );
    }

    if (analysis.interviewQuestions && analysis.interviewQuestions.length > 0) {
      lines.push('', 'SUGGESTED INTERVIEW QUESTIONS & TALKING POINTS');
      analysis.interviewQuestions.forEach((iq, idx) => {
        lines.push(`${idx + 1}. ${iq.question}`, `   Brief: ${iq.talkingPoint}`);
      });
    }

    lines.push(
      '',
      'CONTACT & PROFILES',
      'Email: mohit0313@gmail.com | Mobile: +31 629325362',
      'Location: Almere, Netherlands | LinkedIn: https://linkedin.com/in/mkglooks'
    );

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Mohit_Kumar_Gupta_Role_Fit_Brief.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const filteredQa =
    qaFilter === 'All'
      ? INTERVIEW_QA_BANK
      : INTERVIEW_QA_BANK.filter((item) => item.category === qaFilter);

  return (
    <div className="fixed bottom-20 right-4 z-50 flex flex-col items-end sm:bottom-5 sm:right-5 lg:bottom-5 print-hide">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Ask Mohit's AI Twin drawer"
          className="theme-card hud-reticle mb-3 flex h-[540px] max-h-[82vh] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-2xl shadow-2xl sm:w-[440px]"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3.5 py-2.5 sm:px-4">
            <div className="flex items-center gap-2 min-w-0">
              <BrainCircuit className="h-4 w-4 shrink-0 text-[var(--accent)]" />
              <div className="min-w-0">
                <p className="truncate font-mono text-xs font-semibold text-[var(--text-primary)]">
                  AI Portfolio Advisor
                </p>
                <p className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                  {geminiAvailable && !useOfflineMode
                    ? 'Live Gemini Streaming · Verified CV'
                    : 'Verified-CV Engine · Offline Ready'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggle}
              aria-label="Close AI Twin chat"
              className="inline-flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Drawer Tab Bar */}
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
            <div
              role="tablist"
              aria-label="AI Twin features"
              className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-0.5 font-mono text-[10px]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'chat'}
                onClick={() => setActiveTab('chat')}
                className={`rounded-md px-2.5 py-1.5 sm:py-1 transition-all whitespace-nowrap ${
                  activeTab === 'chat'
                    ? 'hud-pill-active font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                AI Twin
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'matcher'}
                onClick={() => setActiveTab('matcher')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 sm:py-1 transition-all whitespace-nowrap ${
                  activeTab === 'matcher'
                    ? 'bg-[var(--accent-secondary)] font-semibold text-white shadow-[0_0_12px_var(--glow-secondary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Sparkles className="h-2.5 w-2.5" />
                <span>Role Match</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'qa'}
                onClick={() => setActiveTab('qa')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 sm:py-1 transition-all whitespace-nowrap ${
                  activeTab === 'qa'
                    ? 'hud-pill-active font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <ClipboardList className="h-2.5 w-2.5" />
                <span>Q&amp;A</span>
              </button>
            </div>

            {geminiAvailable !== false && (
              <button
                type="button"
                onClick={() => setUseOfflineMode((prev) => !prev)}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2 py-1 font-mono text-[10px] text-[var(--text-secondary)] hover:border-[var(--accent)] whitespace-nowrap"
              >
                {useOfflineMode ? 'Live AI' : 'Offline'}
              </button>
            )}
          </div>

          {activeTab === 'chat' && (
            <>
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 px-3.5 py-1.5 font-mono text-[10px]">
                <span className="text-[var(--text-muted)]">Perspective:</span>
                <div className="inline-flex gap-1">
                  {(
                    [
                      { id: 'recruiter', label: 'Recruiter' },
                      { id: 'architect', label: 'Architect' },
                      { id: 'leadership', label: 'Eng Lead' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setAudienceMode(item.id)}
                      className={`rounded px-2 py-0.5 transition-colors whitespace-nowrap ${
                        audienceMode === item.id
                          ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {chatError && (
                <div className="flex items-start gap-2 border-b border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-[11px]">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span className="text-[var(--text-primary)]">{chatError}</span>
                </div>
              )}

              <div className="flex-1 space-y-3 overflow-y-auto p-3.5 sm:p-4 text-xs leading-relaxed">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[90%] rounded-xl px-3.5 py-2.5 ${
                        msg.sender === 'user'
                          ? 'bg-[var(--accent)] font-medium text-[var(--accent-contrast)]'
                          : 'border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-primary)]'
                      }`}
                    >
                      <p>
                        {msg.text || (msg.streaming ? 'Streaming answer...' : '')}
                        {msg.streaming && (
                          <span className="ml-1 inline-block h-3 w-1.5 animate-pulse bg-[var(--accent)] align-middle" />
                        )}
                      </p>
                      {msg.mode && !msg.streaming && (
                        <p className="mt-1.5 font-mono text-[9px] text-[var(--text-muted)]">
                          {msg.mode === 'gemini'
                            ? 'Live Gemini Stream · Verified CV'
                            : 'Verified-CV Offline Mode'}
                        </p>
                      )}
                    </div>

                    {msg.sender === 'twin' && !msg.streaming && msg.actions && msg.actions.length > 0 && (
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
                    disabled={isSending}
                    onClick={() => void sendPrompt(prompt)}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void sendPrompt(input);
                }}
                className="flex items-center gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Nx, leadership, AI, or contact..."
                  className="flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2.5 sm:py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isSending}
                  aria-label="Send question to AI Twin"
                  className="hud-btn-primary inline-flex h-10 w-10 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg disabled:opacity-60"
                >
                  {isSending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                </button>
              </form>
            </>
          )}

          {activeTab === 'matcher' && (
            <div className="flex-1 space-y-3 overflow-y-auto p-3.5 sm:p-4 text-xs">
              <div>
                <p className="font-mono text-[11px] font-semibold text-[var(--metric-accent)]">
                  Role-Fit &amp; Architecture Scanner
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  Score job descriptions with live Gemini AI or instant offline matching, and save
                  comparisons locally.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {ROLE_FIT_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => runOfflineRoleMatch(preset.text)}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <textarea
                  rows={3}
                  value={roleText}
                  onChange={(e) => runOfflineRoleMatch(e.target.value)}
                  placeholder="Paste job description or project requirements..."
                  aria-label="Role requirements for AI alignment scan"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-2.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={isScanningRole}
                    onClick={() => void runLiveGeminiRoleMatch()}
                    className="hud-btn-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 font-mono text-[11px] font-semibold disabled:opacity-60 whitespace-nowrap"
                  >
                    {isScanningRole ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Analyzing...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Analyze Fit</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveCurrentScan}
                    aria-label="Save role-fit scan locally"
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-2 font-mono text-[11px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] whitespace-nowrap"
                  >
                    <Bookmark className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                    <span>Save</span>
                  </button>
                  <button
                    type="button"
                    onClick={downloadRoleFitBrief}
                    aria-label="Download role-fit brief"
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-2 font-mono text-[11px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>.md</span>
                  </button>
                </div>
              </div>

              {roleScanNotice && (
                <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 text-[11px] text-[var(--text-primary)]">
                  {roleScanNotice}
                </p>
              )}

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                    {analysis.mode === 'gemini' ? 'Gemini Deep Alignment' : 'Capability Alignment'}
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
                    Aligned Capabilities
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
                    Verified Evidence
                  </p>
                  {analysis.relevantEvidence.map((ev) => (
                    <p key={ev} className="text-[11px] text-[var(--text-secondary)]">
                      • {ev}
                    </p>
                  ))}
                </div>

                {analysis.considerations && analysis.considerations.length > 0 && (
                  <div className="space-y-1 border-t border-[var(--border-subtle)] pt-2">
                    <p className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
                      Honest Considerations &amp; Ramp-Up
                    </p>
                    {analysis.considerations.map((c) => (
                      <p key={c} className="text-[11px] text-[var(--text-secondary)]">
                        • {c}
                      </p>
                    ))}
                  </div>
                )}

                {analysis.interviewQuestions && analysis.interviewQuestions.length > 0 && (
                  <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-2">
                    <p className="font-mono text-[10px] font-semibold text-[var(--accent)]">
                      Recommended Interview Questions
                    </p>
                    {analysis.interviewQuestions.map((iq) => (
                      <div
                        key={iq.question}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[11px]"
                      >
                        <p className="font-semibold text-[var(--text-primary)]">{iq.question}</p>
                        <p className="mt-0.5 text-[var(--text-muted)]">{iq.talkingPoint}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={downloadRoleFitBrief}
                    className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[10px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download .md</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      downloadRoleFitBriefPdf(analysis);
                      setRoleScanNotice('Saved Mohit_Kumar_Gupta_Role_Fit_Brief.pdf.');
                    }}
                    className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[10px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Save PDF</span>
                  </button>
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

              {savedScans.length > 0 && (
                <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
                  <p className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
                    Saved Role-Fit Scans ({savedScans.length})
                  </p>
                  {savedScans.map((scan) => (
                    <div
                      key={scan.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setRoleText(scan.jobDescription);
                          setAnalysis(scan.analysis);
                        }}
                        className="min-w-0 flex-1 text-left"
                      >
                        <p className="truncate font-semibold text-[11px] text-[var(--text-primary)]">
                          {scan.title}
                        </p>
                        <p className="font-mono text-[10px] text-[var(--metric-accent)] tabular-nums">
                          {scan.analysis.score}% Match · {scan.savedAt}
                        </p>
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete saved scan ${scan.title}`}
                        onClick={() =>
                          setSavedScans((prev) => prev.filter((item) => item.id !== scan.id))
                        }
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[var(--text-muted)] hover:bg-rose-500/15 hover:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'qa' && (
            <div className="flex-1 space-y-3 overflow-y-auto p-3.5 sm:p-4 text-xs">
              <div>
                <p className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                  Structured Recruiter &amp; Architecture Q&amp;A
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  Explore common executive and technical interview questions with verified talking
                  points.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(['All', 'Architecture', 'Leadership', 'AI Workflow', 'Quality & 3D'] as const).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setQaFilter(cat)}
                      className={`rounded-md px-2 py-1 font-mono text-[10px] transition-colors whitespace-nowrap ${
                        qaFilter === cat
                          ? 'hud-pill-active font-semibold'
                          : 'border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>

              <div className="space-y-2.5">
                {filteredQa.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3 space-y-1.5"
                  >
                    <p className="font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                      {item.category}
                    </p>
                    <p className="font-display text-xs font-bold text-[var(--text-primary)]">
                      {item.question}
                    </p>
                    <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                      {item.executiveBrief}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2">
                      <span className="font-mono text-[10px] font-semibold text-[var(--metric-accent)]">
                        {item.proofMetric}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('chat');
                          void sendPrompt(item.question);
                        }}
                        className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[var(--accent)] hover:underline whitespace-nowrap"
                      >
                        <span>Ask AI Twin</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Floating Action Button */}
      <button
        type="button"
        onClick={onToggle}
        className="cyber-glow-card inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs font-semibold text-[var(--text-primary)] shadow-[0_0_24px_var(--glow-primary)] backdrop-blur-xl transition-transform hover:scale-105 hover:border-[var(--accent)]"
      >
        <Bot className="h-4 w-4 text-[var(--accent)]" />
        <span className="hidden sm:inline">AI Twin &amp; Role Match</span>
        <span className="sm:hidden">AI Twin</span>
      </button>
    </div>
  );
};
