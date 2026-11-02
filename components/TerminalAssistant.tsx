"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import { Terminal, X, Send, Command, Download, Mail, Copy, Check, ExternalLink } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import type { content } from "@/resources/content";

const NeofetchTerminal = dynamic(() => import("./NeofetchTerminal"), {
  ssr: false,
});

const ReactMarkdown = dynamic(() => import("react-markdown"), {
  loading: () => <span className="opacity-70">...</span>,
});

interface Message {
  role: "user" | "ai";
  content: string;
  animate?: boolean;
}

function LinkedinIcon({ className = "", size = 12 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28z" />
    </svg>
  );
}

function AssistantContactCard({
  cvUrl,
  email,
  linkedin,
  t,
}: {
  cvUrl: string;
  email: string;
  linkedin: string;
  t: typeof content.en;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div className="mt-3 pt-2.5 border-t border-gray-200/80 dark:border-neutral-800 flex flex-col gap-2">
      {/* Download CV Action Button */}
      <a
        href={cvUrl}
        target="_blank"
        rel="noopener noreferrer"
        download
        className="inline-flex items-center justify-between gap-3 px-3.5 py-2 rounded-xl bg-black dark:bg-white text-white dark:text-black hover:bg-accent dark:hover:bg-accent hover:text-white dark:hover:text-white text-xs font-mono font-medium transition-all group shadow-xs hover:scale-[1.01] active:scale-[0.99]"
      >
        <span className="flex items-center gap-2">
          <Download size={14} className="shrink-0 text-accent group-hover:text-white transition-colors" />
          <span className="font-semibold tracking-wide">{t.ui.terminal.downloadCv}</span>
        </span>
        <span className="text-[10px] opacity-80 font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/20 dark:bg-black/10">
          {t.ui.terminal.downloadCvLabel}
        </span>
      </a>

      {/* Email & LinkedIn Action Badges */}
      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
        {/* Email Pill with 1-click Copy */}
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#202020] border border-gray-200 dark:border-neutral-700/80 text-gray-700 dark:text-gray-200 shadow-xs">
          <Mail size={12} className="text-accent shrink-0" />
          <a
            href={`mailto:${email}`}
            className="hover:underline hover:text-black dark:hover:text-white transition-colors"
          >
            {email}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={t.ui.terminal.copyEmailAria}
            className="ml-1 p-0.5 text-gray-400 hover:text-accent dark:hover:text-accent transition-colors cursor-pointer"
            title={copied ? t.ui.terminal.emailCopied : t.ui.terminal.copyEmailAria}
          >
            {copied ? (
              <span className="inline-flex items-center gap-0.5 text-emerald-500 font-bold text-[10px]">
                <Check size={11} /> {t.ui.terminal.emailCopied}
              </span>
            ) : (
              <Copy size={11} />
            )}
          </button>
        </div>

        {/* LinkedIn Pill */}
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#202020] border border-gray-200 dark:border-neutral-700/80 text-gray-700 dark:text-gray-200 hover:border-accent/50 hover:text-accent dark:hover:text-accent transition-all shadow-xs group"
        >
          <LinkedinIcon size={12} className="text-[#0A66C2] shrink-0" />
          <span>{t.ui.terminal.linkedInLabel}</span>
          <ExternalLink size={10} className="opacity-60 group-hover:opacity-100 transition-opacity" />
        </a>
      </div>
    </div>
  );
}

const markdownComponents = {
  a: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-accent underline hover:opacity-80 transition-opacity font-semibold"
      {...props}
    >
      {children}
    </a>
  ),
};

const TypewriterMarkdown = ({ content, animate }: { content: string; animate?: boolean }) => {
  const [displayedContent, setDisplayedContent] = useState(animate ? "" : content);

  useEffect(() => {
    if (!animate) return;

    let i = 0;
    const interval = setInterval(() => {
      setDisplayedContent(content.slice(0, i));
      i++;
      if (i > content.length) {
        clearInterval(interval);
      }
    }, 15);

    return () => clearInterval(interval);
  }, [content, animate]);

  return <ReactMarkdown components={markdownComponents}>{animate ? displayedContent : content}</ReactMarkdown>;
};

export default function TerminalAssistant() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [showNeofetch, setShowNeofetch] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipDismissed, setTooltipDismissed] = useState(false);

  const initialMessage = t.ui.terminal.initialMessage;
  const activeMessages = useMemo(
    () => (messages.length === 0 ? [{ role: "ai" as const, content: initialMessage }] : messages),
    [messages, initialMessage]
  );

  const dismissTooltip = useCallback(() => {
    setShowTooltip(false);
    setTooltipDismissed(true);
    try { sessionStorage.setItem("sal-tooltip-seen", "1"); } catch { /* SSR guard */ }
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("sal-tooltip-seen") === "1") {
        setTooltipDismissed(true);
        return;
      }
    } catch { /* SSR guard */ }

    const showTimer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);

    const hideTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 9000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      dismissTooltip();
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeMessages, isOpen, dismissTooltip]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const baseMessages = messages.length === 0
      ? [{ role: "ai" as const, content: initialMessage }]
      : messages;

    if (text.trim().toLowerCase() === "terminal") {
      setShowNeofetch(true);
      setMessages([
        ...baseMessages,
        { role: "user", content: text },
        { role: "ai", content: t.ui.terminal.openingBash, animate: true },
      ]);
      setInput("");
      return;
    }

    setMessages([...baseMessages, { role: "user", content: text }]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: text }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessages((prev) => [...prev, { role: "ai", content: data.reply, animate: true }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "ai", content: data.error || t.ui.terminal.systemError, animate: true },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: t.ui.terminal.connectionFailed, animate: true },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    sendMessage(prompt);
  };

  return (
    <>
      {showNeofetch && <NeofetchTerminal onClose={() => setShowNeofetch(false)} />}
      
      {/* Background Backdrop Blur */}
      <div
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/20 dark:bg-black/35 backdrop-blur-xs transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Floating Toggle Button with Tooltip Bubble */}
      <div
        className={`fixed bottom-6 right-6 z-50 flex items-end gap-3 transition-all duration-300 ${
          isOpen ? "scale-0 opacity-0 pointer-events-none" : "scale-100 opacity-100 pointer-events-auto"
        }`}
      >
        {/* Tooltip Bubble */}
        <div
          className={`mb-1 transition-all duration-500 ease-out origin-bottom-right ${
            showTooltip && !tooltipDismissed
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-2 scale-95 pointer-events-none"
          }`}
        >
          <button
            type="button"
            onClick={() => {
              dismissTooltip();
              setIsOpen(true);
            }}
            className="relative flex items-center gap-2 px-4 py-2.5 rounded-2xl rounded-br-sm bg-black dark:bg-white text-white dark:text-black text-xs font-mono font-semibold tracking-wide shadow-xl cursor-pointer hover:bg-accent dark:hover:bg-accent hover:text-white dark:hover:text-white transition-colors whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-accent dark:bg-accent animate-pulse shrink-0" />
            {t.ui.terminal.tooltipBubble}
          </button>
        </div>

        {/* Main FAB */}
        <div className="relative">
          {/* Pulse Ring — visible until tooltip dismissed */}
          {!tooltipDismissed && (
            <span className="absolute inset-0 rounded-full bg-accent/30 dark:bg-accent/20 animate-ping pointer-events-none" style={{ animationDuration: "2s" }} />
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative flex items-center justify-center p-3 sm:p-4 rounded-full bg-black dark:bg-white text-white dark:text-black shadow-lg hover:bg-accent dark:hover:bg-accent hover:text-white transition-all hover:scale-105 active:scale-95"
            aria-label={t.ui.terminal.openAriaLabel}
          >
            <Terminal size={20} />
          </button>
        </div>
      </div>

      {/* Terminal Drawer */}
      <div
        role="dialog"
        aria-label={t.ui.terminal.title}
        aria-modal="true"
        className={`fixed inset-x-0 bottom-0 sm:inset-x-auto sm:bottom-6 sm:right-6 z-50 flex flex-col w-full sm:w-[540px] md:w-[560px] h-[90vh] sm:h-[660px] sm:max-h-[calc(100vh-3.5rem)] rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[#121212] border border-gray-200 dark:border-gray-800 text-black dark:text-neutral-200 font-mono shadow-2xl overflow-hidden transition-all duration-300 transform ${
          isOpen
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-10 opacity-0 pointer-events-none"
        }`}
      >
        {/* Mobile handle indicator */}
        <div className="sm:hidden flex items-center justify-center pt-2.5 pb-1 bg-gray-100 dark:bg-[#1A1A1A]">
          <span className="w-10 h-1 rounded-full bg-gray-300 dark:bg-gray-700"></span>
        </div>

        {/* Terminal Header */}
        <div className="relative flex items-center justify-between px-4 sm:px-5 py-3.5 bg-gray-100 dark:bg-[#1A1A1A] border-b border-gray-200 dark:border-gray-800">
          {/* Left: Window Control Dots */}
          <div className="flex items-center gap-1.5 shrink-0 z-10">
            <span className="bg-red-500 inline-block w-3 h-3 rounded-full"></span>
            <span className="bg-yellow-500 inline-block w-3 h-3 rounded-full"></span>
            <span className="bg-neutral-400 dark:bg-neutral-600 inline-block w-3 h-3 rounded-full"></span>
          </div>

          {/* Center: Title & Subtitle */}
          <div className="absolute inset-x-0 flex flex-col items-center justify-center text-center px-16 pointer-events-none">
            <div className="flex items-center justify-center gap-1.5 pointer-events-auto">
              <span className="text-sm font-bold text-gray-950 dark:text-gray-100 tracking-tight leading-none">
                {t.ui.terminal.title}
              </span>
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse shrink-0"></span>
            </div>
            <span className="text-[10.5px] text-gray-500 dark:text-gray-400 font-sans font-medium mt-1 leading-tight truncate max-w-full">
              {t.ui.terminal.subtitle}
            </span>
          </div>

          {/* Right: Keybinding & Close Button */}
          <div className="flex items-center gap-2 text-xs text-gray-500 shrink-0 z-10">
            <kbd className="px-2 py-1 bg-white dark:bg-[#2A2A2A] rounded-md hidden sm:flex items-center gap-1 border border-gray-200 dark:border-gray-700">
              <Command size={10} /> K
            </kbd>
            <button onClick={() => setIsOpen(false)} className="hover:text-black dark:hover:text-white transition-colors" aria-label="Close assistant">
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Terminal Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {activeMessages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col gap-1 ${
                msg.role === "user" ? "items-end" : "items-start"
              }`}
            >
              <div className="text-[11px] font-mono flex items-center gap-1.5 px-1">
                {msg.role === "ai" ? (
                  <span className="text-accent dark:text-[#90caf9] font-bold tracking-wider">
                    SYS &gt;
                  </span>
                ) : (
                  <span className="text-gray-500 dark:text-gray-400 font-semibold tracking-wider">
                    USR &gt;
                  </span>
                )}
              </div>
              <div
                className={`text-sm leading-relaxed max-w-[88%] rounded-2xl px-3.5 py-2.5 transition-all ${
                  msg.role === "user"
                    ? "bg-black text-white dark:bg-white dark:text-black rounded-tr-xs shadow-xs"
                    : "bg-gray-100 dark:bg-[#1A1A1A] text-gray-800 dark:text-gray-200 border border-gray-200/80 dark:border-gray-800/80 rounded-tl-xs shadow-xs"
                }`}
              >
                {msg.role === "ai" ? (
                  <>
                    <div className="prose prose-sm prose-invert max-w-none">
                      <TypewriterMarkdown content={msg.content} animate={msg.animate} />
                    </div>
                    <AssistantContactCard
                      cvUrl={t.systemConfig.cvUrl}
                      email={t.systemConfig.email}
                      linkedin={t.systemConfig.linkedin}
                      t={t}
                    />
                  </>
                ) : (
                  <span className="whitespace-pre-wrap">{msg.content}</span>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-center gap-2 text-accent dark:text-[#90caf9] px-1">
              <span className="animate-pulse block w-2 h-4 bg-current"></span>
              <span className="text-xs text-gray-500">{t.ui.terminal.processing}</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Inquiry Topics Grid (Picture Style - All visible without inner scrollbar) */}
        {activeMessages.length < 3 && (
          <div className="px-4 pb-3">
            <p className="text-[11px] font-mono text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider font-semibold">
              {t.ui.terminal.inquiryTitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                {
                  label: t.ui.terminal.quickPrompts.whoIsSalahLabel,
                  desc: t.ui.terminal.quickPrompts.whoIsSalahDesc,
                  prompt: t.ui.terminal.quickPrompts.whoIsSalahPrompt,
                },
                {
                  label: t.ui.terminal.quickPrompts.stackLabel,
                  desc: t.ui.terminal.quickPrompts.stackDesc,
                  prompt: t.ui.terminal.quickPrompts.stackPrompt,
                },
                {
                  label: t.ui.terminal.quickPrompts.certificationsLabel,
                  desc: t.ui.terminal.quickPrompts.certificationsDesc,
                  prompt: t.ui.terminal.quickPrompts.certificationsPrompt,
                },
                {
                  label: t.ui.terminal.quickPrompts.availabilityLabel,
                  desc: t.ui.terminal.quickPrompts.availabilityDesc,
                  prompt: t.ui.terminal.quickPrompts.availabilityPrompt,
                },
                {
                  label: t.ui.terminal.quickPrompts.tickethubLabel,
                  desc: t.ui.terminal.quickPrompts.tickethubDesc,
                  prompt: t.ui.terminal.quickPrompts.tickethubPrompt,
                },
                {
                  label: t.ui.terminal.quickPrompts.experienceLabel,
                  desc: t.ui.terminal.quickPrompts.experienceDesc,
                  prompt: t.ui.terminal.quickPrompts.experiencePrompt,
                },
              ].map((item, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleQuickPrompt(item.prompt)}
                  disabled={isLoading}
                  className="text-left p-2.5 rounded-xl bg-gray-50 dark:bg-zinc-900/80 hover:bg-gray-100 dark:hover:bg-zinc-800/90 border border-gray-200 dark:border-zinc-800 hover:border-accent/40 dark:hover:border-accent/40 transition-all group cursor-pointer disabled:opacity-50"
                >
                  <span className="text-xs font-bold text-gray-900 dark:text-gray-100 group-hover:text-accent transition-colors block leading-tight">
                    {item.label}
                  </span>
                  <span className="text-[11px] text-gray-500 dark:text-gray-400 block mt-1 leading-tight font-sans">
                    {item.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Terminal Input */}
        <div className="p-4 bg-gray-50 dark:bg-[#1A1A1A] border-t border-gray-200 dark:border-gray-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2"
          >
            <span className="text-accent font-bold">&gt;</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.ui.terminal.inputPlaceholder}
              className="flex-1 bg-transparent border-none outline-none text-black dark:text-white text-sm placeholder-gray-400 dark:placeholder-gray-600 focus:ring-0"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck="false"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="text-gray-500 hover:text-accent dark:hover:text-accent disabled:opacity-50 transition-colors"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
