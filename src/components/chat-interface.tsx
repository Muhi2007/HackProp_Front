import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowLeft, Bot, SendHorizontal, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { sendAssistantMessage } from '../lib/assistant-service';
import {
  ASSISTANT_SUGGESTIONS,
  ASSISTANT_WELCOME_MESSAGE,
} from '../lib/mock-data';
import type { ChatMessage } from '../lib/types';
import { cn, formatTimeShort } from '../lib/utils';
import { AppNavigation } from './app-navigation';
import { DesktopBreadcrumb } from './desktop/kabinetim-ui';
import { ThemeArtwork } from './theme-artwork';
import { ThemeToggle } from './theme-toggle';

export function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-1',
      role: 'assistant',
      content: ASSISTANT_WELCOME_MESSAGE,
      timestamp: formatTimeShort(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isTyping]);

  const handleSend = async (rawText?: string) => {
    const trimmed = (rawText ?? inputValue).trim();
    if (!trimmed || isTyping) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: formatTimeShort(),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!rawText) {
      setInputValue('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
    setIsTyping(true);

    try {
      const response = await sendAssistantMessage(trimmed);
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response.reply,
        timestamp: formatTimeShort(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      const fallbackMessage: ChatMessage = {
        id: `assistant-error-${Date.now()}`,
        role: 'assistant',
        content: 'Something went wrong while preparing the demonstration reply. Please try again.',
        timestamp: formatTimeShort(),
      };
      setMessages((prev) => [...prev, fallbackMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void handleSend();
    }
  };

  return (
    <AppNavigation
      desktopFullHeight
      hideMobileBottomNav
      desktopTitle="AI Assistant"
      desktopSubtitle="Demo mode · Simulated replies"
    >
      <div className="hidden min-[1025px]:block bg-[var(--bg-header)] py-2.5">
        <div className="kab-container">
          <DesktopBreadcrumb current="AI Assistant" />
        </div>
      </div>

      <div className="flex h-dvh flex-col bg-[var(--bg-main)] text-[var(--text-primary)] min-[1025px]:kab-container min-[1025px]:h-[calc(100dvh-72px-36px)] min-[1025px]:bg-transparent min-[1025px]:py-6">
        <div className="flex min-h-0 flex-1 flex-col min-[1025px]:kab-card min-[1025px]:overflow-hidden">
          <header className="az-header-gradient relative shrink-0 overflow-hidden border-b border-[var(--header-border)] px-4 py-4 sm:px-6 sm:py-5">
            {/* Custom AI Assistant dark/light header artwork confined strictly to the banner */}
            <ThemeArtwork
              artworkKey="assistantHeader"
              className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-right opacity-95"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: 'var(--assistant-scrim-1)' }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: 'var(--assistant-scrim-2)' }}
            />

            <div className="relative z-10 mx-auto flex max-w-4xl items-center justify-between gap-3 min-[1025px]:max-w-none">
              <div className="flex min-w-0 items-center gap-3">
                <Link
                  to="/"
                  aria-label="Back to Home"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--header-btn-border)] bg-[var(--header-btn-bg)] text-[var(--header-text)] backdrop-blur-xs transition-colors hover:bg-[var(--header-btn-hover)]"
                >
                  <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                </Link>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--header-btn-border)] bg-[var(--header-avatar-bg)] text-[var(--header-avatar-text)] shadow-sm">
                  <Bot className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="min-w-0">
                  <h1 className="truncate text-base font-bold text-[var(--header-text)] sm:text-lg">
                    Azercell AI Assistant
                  </h1>
                  <p className="truncate text-xs font-medium text-[var(--header-text-muted)]">
                    Demo mode · Simulated replies
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {/* Hidden on desktop where DesktopHeader provides the single theme pill */}
                <div className="min-[1025px]:hidden">
                  <ThemeToggle variant="header" />
                </div>
                <Link
                  to="/"
                  className="hidden min-h-[40px] items-center whitespace-nowrap rounded-full border border-[var(--header-btn-border)] bg-[var(--header-btn-bg)] px-4 py-2 text-xs font-semibold text-[var(--header-text)] backdrop-blur-xs transition-colors hover:bg-[var(--header-btn-hover)] sm:inline-flex"
                >
                  Home
                </Link>
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 az-scroll min-[1025px]:bg-[var(--surface-card)] min-[1025px]:px-8 min-[1025px]:py-6">
            <div className="mx-auto flex max-w-4xl flex-col gap-4 min-[1025px]:max-w-none">
              {messages.map((message) => {
                const isUser = message.role === 'user';
                return (
                  <div
                    key={message.id}
                    className={cn(
                      'flex items-end gap-2.5 animate-fade-up',
                      isUser ? 'justify-end' : 'justify-start'
                    )}
                  >
                    {!isUser && (
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-text)] shadow-xs min-[1025px]:border-[var(--border-subtle-kab)] min-[1025px]:bg-[var(--kab-bubble-assistant)] min-[1025px]:text-[var(--brand-purple-2)]"
                      >
                        <Bot className="h-4 w-4" />
                      </span>
                    )}

                    <div
                      className={cn(
                        'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line sm:max-w-[75%]',
                        isUser
                          ? 'az-primary-gradient rounded-br-md text-white shadow-[var(--shadow-accent)] min-[1025px]:[background:var(--gradient-brand)] min-[1025px]:shadow-none'
                          : 'rounded-bl-md border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[var(--shadow-card)] min-[1025px]:border-[var(--border-subtle-kab)] min-[1025px]:bg-[var(--kab-bubble-assistant)] min-[1025px]:text-[var(--kab-text-primary)] min-[1025px]:shadow-none'
                      )}
                    >
                      <p>{message.content}</p>
                      <p
                        className={cn(
                          'mt-1.5 text-[11px] tabular-nums',
                          isUser ? 'text-right text-white/80' : 'text-[var(--text-muted)]'
                        )}
                      >
                        {message.timestamp}
                      </p>
                    </div>

                    {isUser && (
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass-purple)] text-[var(--accent-text-strong)]"
                      >
                        <User className="h-4 w-4" />
                      </span>
                    )}
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-end gap-2.5" aria-live="polite" aria-label="Assistant is typing">
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-text)]"
                  >
                    <Bot className="h-4 w-4" />
                  </span>
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3.5 shadow-[var(--shadow-card)]">
                    <span className="typing-dot h-2 w-2 rounded-full bg-[var(--accent-icon)]" />
                    <span className="typing-dot h-2 w-2 rounded-full bg-[var(--accent-icon)]" />
                    <span className="typing-dot h-2 w-2 rounded-full bg-[var(--accent-icon)]" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          <footer className="shrink-0 border-t border-[var(--border-subtle)] bg-[var(--bg-footer)] px-4 pt-3 pb-safe-lg sm:px-6 min-[1025px]:border-[var(--border-subtle-kab)] min-[1025px]:bg-[var(--surface-card)] min-[1025px]:px-8 min-[1025px]:py-4">
            <div className="mx-auto max-w-4xl min-[1025px]:max-w-none">
              <div className="mb-3 flex flex-wrap gap-2">
                {ASSISTANT_SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    disabled={isTyping}
                    onClick={() => void handleSend(suggestion)}
                    className="inline-flex min-h-[36px] items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass-purple)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-text-strong)] transition-colors hover:bg-[var(--bg-glass-purple-hover)] disabled:opacity-50 min-[1025px]:border-[var(--border-outline)] min-[1025px]:bg-transparent min-[1025px]:text-[var(--kab-text-primary)] min-[1025px]:hover:bg-[var(--surface-card-hover)]"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  void handleSend();
                }}
                className="flex items-end gap-2.5"
              >
                <label htmlFor="assistant-message-input" className="sr-only">
                  Message Azercell AI Assistant
                </label>
                <textarea
                  ref={textareaRef}
                  id="assistant-message-input"
                  rows={1}
                  value={inputValue}
                  onChange={(event) => {
                    setInputValue(event.target.value);
                    event.target.style.height = 'auto';
                    event.target.style.height = `${Math.min(event.target.scrollHeight, 128)}px`;
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a message..."
                  className="min-h-[46px] flex-1 resize-none rounded-2xl border border-[var(--border-input)] bg-[var(--bg-input)] px-4 py-3 text-sm leading-snug text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none min-[1025px]:rounded-full min-[1025px]:border-[var(--border-subtle-kab)] min-[1025px]:bg-[var(--kab-input-bg)] min-[1025px]:px-5 min-[1025px]:text-[var(--kab-text-primary)] min-[1025px]:placeholder:text-[var(--kab-text-muted)]"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  aria-label="Send message"
                  className="az-primary-gradient flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-2xl text-white shadow-[var(--shadow-accent)] transition-opacity hover:opacity-95 disabled:opacity-45 disabled:shadow-none min-[1025px]:rounded-full min-[1025px]:[background:var(--gradient-brand)] min-[1025px]:shadow-none"
                >
                  <SendHorizontal className="h-5 w-5" aria-hidden="true" />
                </button>
              </form>

              <p className="mt-2 text-center text-[11px] text-[var(--text-muted)]">
                <span className="hidden sm:inline">Enter to send · Shift+Enter for new line · </span>
                Frontend demonstration only — no live AI model is connected.
              </p>
            </div>
          </footer>
        </div>
      </div>
    </AppNavigation>
  );
}
