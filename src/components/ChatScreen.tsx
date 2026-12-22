import { useEffect, useRef, useState } from 'react';
import { Moon, RotateCcw, Sun } from 'lucide-react';
import {
  buildInitialMessages,
  ChatMessage,
  createUserMessage,
  toggleMessageTranslation,
} from '../utils/chatLogic';
import { ChatBubble } from './ChatBubble';
import { MessageInput } from './MessageInput';

interface ChatScreenProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export function ChatScreen({ isDarkMode, onToggleTheme }: ChatScreenProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    buildInitialMessages(),
  );
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const previousCountRef = useRef<number>(messages.length);

  // Automatically scroll to the bottom whenever a new message is added.
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    if (messages.length > previousCountRef.current) {
      const frame = window.requestAnimationFrame(() => {
        container.scrollTop = container.scrollHeight;
      });
      previousCountRef.current = messages.length;
      return () => window.cancelAnimationFrame(frame);
    }
    previousCountRef.current = messages.length;
  }, [messages.length]);

  function handleSend(text: string) {
    const nextMessage = createUserMessage(text);
    if (!nextMessage) return;
    setMessages((current) => [...current, nextMessage]);
  }

  function handleToggleTranslation(messageId: string) {
    setMessages((current) => toggleMessageTranslation(current, messageId));
  }

  function handleReset() {
    const resetMessages = buildInitialMessages();
    previousCountRef.current = resetMessages.length;
    setMessages(resetMessages);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }

  return (
    <section
      aria-label="Mini Chat"
      className="flex h-full min-h-0 flex-col bg-white dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] rounded-[20px] overflow-hidden transition-colors duration-200"
    >
      {/* Simple Material-inspired App Bar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] px-4 transition-colors duration-200">
        <div className="min-w-0">
          <h1 className="text-[17px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#F8FAFC] whitespace-nowrap truncate">
            Mini Chat
          </h1>
          <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8] tabular-nums whitespace-nowrap">
            Ravi · {messages.length} messages · Offline
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset sample messages"
            title="Reset sample messages"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0F766E] cursor-pointer"
          >
            <RotateCcw className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0F766E] cursor-pointer"
          >
            {isDarkMode ? (
              <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Scrollable conversation area */}
      <div
        ref={scrollContainerRef}
        data-testid="chat-scroll-list"
        className="slim-scroll min-h-0 flex-1 overflow-y-auto px-4 py-5 bg-white dark:bg-[#0B1120]"
      >
        <div className="flex flex-col gap-4">
          {messages.map((message) => (
            <ChatBubble
              key={message.id}
              message={message}
              onToggleTranslation={handleToggleTranslation}
            />
          ))}
        </div>
      </div>

      {/* Fixed bottom message input */}
      <MessageInput onSend={handleSend} />
    </section>
  );
}
