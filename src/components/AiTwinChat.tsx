import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  FileText,
  Send,
  Sparkles,
  Terminal,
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
  onOpenCv: (edition?: 'standard' | 'manager') => void;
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
  const [activeTab, setActiveTab] = useState<'chat' | 'matcher'>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'twin',
      text: 'MKG AI Twin online. Ask about Mohit’s Angular & Nx architecture, leadership & PR governance, KLM 3D WebGL work, or switch to Role Match to score a job description.',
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
      const isManager = action.label.toLowerCase().includes('manager');
      onOpenCv(isManager ? 'manager' : 'standard');
      return;
    }
    if (action.actionType === '3d') {
      onLaunch3D();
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
          aria-label="Ask Mohit's AI Twin terminal"
          className="mb-3 flex h-[480px] max-h-[82vh] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-cyan-500/45 bg-[#0a1020]/96 shadow-[0_0_44px_rgba(0,240,255,0.24)] backdrop-blur-md sm:w-[410px]"
        >
          {/* Terminal Header */}
          <div className="flex items-center justify-between gap-2 border-b border-cyan-500/20 bg-[#05050A]/90 px-3.5 py-2.5 sm:px-4">
            <div className="flex items-center gap-2 min-w-0">
              <Terminal className="h-4 w-4 shrink-0 text-[#00F0FF]" />
              <span className="truncate font-mono text-xs font-semibold text-white">
                MKG AI ADVISOR
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {/* Mode Switcher */}
              <div className="inline-flex rounded-lg border border-cyan-500/30 bg-[#070d20] p-0.5 font-mono text-[10px]">
                <button
                  type="button"
                  onClick={() => setActiveTab('chat')}
                  className={`rounded-md px-2 py-1 transition-colors whitespace-nowrap ${
                    activeTab === 'chat'
                      ? 'bg-[#00F0FF] font-bold text-[#05050A]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  AI Twin
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('matcher')}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 transition-colors whitespace-nowrap ${
                    activeTab === 'matcher'
                      ? 'bg-[#B026FF] font-bold text-white'
                      : 'text-slate-300 hover:text-white'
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
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {activeTab === 'chat' ? (
            <>
              {/* Messages Feed */}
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
                          ? 'bg-[#00F0FF] font-medium text-[#05050A]'
                          : 'border border-cyan-500/25 bg-[#05050A]/80 text-slate-200'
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
                            className="inline-flex items-center gap-1 rounded-lg border border-purple-400/45 bg-purple-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-purple-200 transition-colors hover:border-[#00F0FF] hover:text-white"
                          >
                            <span>{act.label}</span>
                            <ArrowUpRight className="h-3 w-3 text-[#00F0FF]" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div ref={endRef} />
              </div>

              {/* Suggested Quick-Prompt Chips */}
              <div className="flex flex-wrap gap-1.5 border-t border-slate-800/80 bg-[#05050A]/60 px-3 py-2">
                {AI_TWIN_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendPrompt(prompt)}
                    className="rounded-lg border border-cyan-500/30 bg-[#0f1423] px-2.5 py-1 font-mono text-[10px] text-cyan-300 transition-colors hover:border-[#00F0FF] hover:text-white"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Input Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendPrompt(input);
                }}
                className="flex items-center gap-2 border-t border-slate-800 bg-[#05050A]/90 p-3"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Nx, leadership, AI, or contact..."
                  className="flex-1 rounded-lg border border-slate-700 bg-[#0f1423] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send question to AI Twin"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#00F0FF] text-[#05050A] transition-colors hover:bg-cyan-300"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </>
          ) : (
            /* AI Role-Fit & Stack Alignment Scanner */
            <div className="flex-1 space-y-3 overflow-y-auto p-3.5 sm:p-4 text-xs">
              <div>
                <p className="font-mono text-[11px] font-semibold text-[#00FF9D]">
                  Role-Fit &amp; Architecture Scanner
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Select a sample role or paste requirements to evaluate alignment with Mohit&apos;s
                  verified track record.
                </p>
              </div>

              {/* 1-Click Role Presets */}
              <div className="flex flex-wrap gap-1.5">
                {ROLE_FIT_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => runRoleMatch(preset.text)}
                    className="rounded-lg border border-purple-500/35 bg-[#05050A] px-2.5 py-1 font-mono text-[10px] text-purple-200 transition-colors hover:border-[#00F0FF] hover:text-white"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Editable Role Brief */}
              <div>
                <textarea
                  rows={3}
                  value={roleText}
                  onChange={(e) => runRoleMatch(e.target.value)}
                  placeholder="Paste job description or project requirements..."
                  aria-label="Role requirements for AI alignment scan"
                  className="w-full rounded-xl border border-cyan-500/35 bg-[#05050A]/90 p-2.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none"
                />
              </div>

              {/* Instant Match Breakdown */}
              <div className="rounded-xl border border-cyan-500/30 bg-[#05050A]/85 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-slate-300">
                    Capability Alignment
                  </span>
                  <span className="font-mono text-sm font-bold text-[#00FF9D] tabular-nums">
                    {analysis.score}% Match
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#00F0FF] via-[#B026FF] to-[#00FF9D] transition-all duration-300"
                    style={{ width: `${analysis.score}%` }}
                  />
                </div>
                <p className="text-[11px] leading-relaxed text-slate-300">{analysis.summary}</p>

                <div className="space-y-1 pt-1">
                  <p className="font-mono text-[10px] font-semibold text-[#00F0FF]">
                    Aligned Capabilities:
                  </p>
                  {analysis.matchedCapabilities.map((cap) => (
                    <div key={cap} className="flex items-start gap-1.5 text-[11px] text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-[#00FF9D]" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-1 border-t border-slate-800 pt-2">
                  <p className="font-mono text-[10px] font-semibold text-purple-300">
                    Verified Evidence:
                  </p>
                  {analysis.relevantEvidence.map((ev) => (
                    <p key={ev} className="text-[11px] text-slate-300">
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
                  className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#00F0FF] px-3 py-2 font-mono text-[11px] font-bold text-[#05050A] transition-colors hover:bg-cyan-300"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Open {analysis.recommendedCv}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Glowing Floating Action Button */}
      <button
        type="button"
        onClick={onToggle}
        className="inline-flex items-center gap-2 rounded-full border border-cyan-400/60 bg-[#0f1423]/90 px-3.5 py-2.5 sm:px-4 sm:py-3 font-mono text-xs font-semibold text-white shadow-[0_0_25px_rgba(0,240,255,0.35)] backdrop-blur-md transition-all hover:scale-105 hover:border-[#00F0FF]"
      >
        <Bot className="h-4 w-4 text-[#00F0FF]" />
        <span className="hidden sm:inline">AI TWIN &amp; ROLE MATCH</span>
        <span className="sm:hidden">AI TWIN</span>
      </button>
    </div>
  );
};
