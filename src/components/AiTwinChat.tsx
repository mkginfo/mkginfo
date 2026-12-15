import React, { useEffect, useRef, useState } from 'react';
import { Bot, Send, Terminal, X } from 'lucide-react';
import { AI_TWIN_PROMPTS, getAiTwinReply } from '../data/portfolioData';

interface ChatMessage {
  id: string;
  sender: 'twin' | 'user';
  text: string;
}

interface AiTwinChatProps {
  isOpen: boolean;
  onToggle: () => void;
  queuedPrompt?: string | null;
  onPromptConsumed?: () => void;
}

export const AiTwinChat: React.FC<AiTwinChatProps> = ({
  isOpen,
  onToggle,
  queuedPrompt,
  onPromptConsumed,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'twin',
      text: 'MKG AI Twin online. Ask me about Mohit’s Angular & Nx architecture, banking/aviation metrics, AI & sustainability practices, or Netherlands availability.',
    },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (!queuedPrompt) return;
    const trimmed = queuedPrompt.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    const replyMsg: ChatMessage = {
      id: `t-${Date.now() + 1}`,
      sender: 'twin',
      text: getAiTwinReply(trimmed),
    };
    setMessages((prev) => [...prev, userMsg, replyMsg]);
    onPromptConsumed?.();
  }, [queuedPrompt, onPromptConsumed]);

  const sendPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    const replyMsg: ChatMessage = {
      id: `t-${Date.now() + 1}`,
      sender: 'twin',
      text: getAiTwinReply(trimmed),
    };

    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Ask Mohit's AI Twin terminal"
          className="mb-3 flex h-[450px] max-h-[82vh] w-[calc(100vw-2rem)] sm:w-[400px] max-w-md flex-col overflow-hidden rounded-2xl border border-cyan-500/40 bg-[#0f1423]/95 shadow-[0_0_40px_rgba(0,240,255,0.22)] backdrop-blur-md"
        >
          {/* Terminal Header */}
          <div className="flex items-center justify-between border-b border-cyan-500/20 bg-[#05050A]/90 px-4 py-3">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-[#00F0FF]" />
              <span className="font-mono text-xs font-semibold text-white">
                ASK MOHIT&apos;S AI TWIN
              </span>
              <span className="h-2 w-2 rounded-full bg-[#00FF9D] animate-pulse" />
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

          {/* Messages Feed */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs leading-relaxed">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 ${
                    msg.sender === 'user'
                      ? 'bg-[#00F0FF] font-medium text-[#05050A]'
                      : 'border border-cyan-500/25 bg-[#05050A]/80 text-slate-200'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Suggested Quick-Prompt Chips */}
          <div className="flex flex-wrap gap-1.5 border-t border-slate-800/80 bg-[#05050A]/60 px-3 py-2.5">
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
              placeholder="Ask about Nx, metrics, AI, or contact..."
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
        </div>
      )}

      {/* Glowing Floating Action Button */}
      <button
        type="button"
        onClick={onToggle}
        className="inline-flex items-center gap-2 rounded-full border border-cyan-400/60 bg-[#0f1423]/90 px-3.5 py-2.5 sm:px-4 sm:py-3 font-mono text-xs font-semibold text-white shadow-[0_0_25px_rgba(0,240,255,0.35)] backdrop-blur-md transition-all hover:scale-105 hover:border-[#00F0FF]"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#00FF9D] animate-pulse" />
        <Bot className="h-4 w-4 text-[#00F0FF]" />
        <span className="hidden sm:inline">AI TWIN // ONLINE</span>
        <span className="sm:hidden">AI TWIN</span>
      </button>
    </div>
  );
};
