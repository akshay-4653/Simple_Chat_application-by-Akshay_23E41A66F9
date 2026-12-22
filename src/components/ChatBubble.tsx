import { Languages } from 'lucide-react';
import {
  ChatMessage,
  getDisplayText,
  hasOfflineTranslation,
} from '../utils/chatLogic';

interface ChatBubbleProps {
  message: ChatMessage;
  onToggleTranslation: (messageId: string) => void;
}

export function ChatBubble({ message, onToggleTranslation }: ChatBubbleProps) {
  const isMe = message.isMe;
  const canTranslate = hasOfflineTranslation(message);
  const displayText = getDisplayText(message);

  const bubbleClasses = isMe
    ? 'bg-[#0F766E] dark:bg-[#115E59] text-white rounded-[18px] rounded-br-[4px]'
    : 'bg-[#EEF2F7] dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F1F5F9] rounded-[18px] rounded-bl-[4px]';

  const translateButtonClasses = canTranslate
    ? isMe
      ? 'text-[#CCFBF1] hover:bg-white/10 focus-visible:outline-white cursor-pointer'
      : 'text-[#0F766E] dark:text-[#5EEAD4] hover:bg-[#0F766E]/10 dark:hover:bg-[#5EEAD4]/10 focus-visible:outline-[#0F766E] cursor-pointer'
    : isMe
      ? 'text-white/55 cursor-not-allowed'
      : 'text-[#64748B]/70 dark:text-[#94A3B8]/60 cursor-not-allowed';

  const buttonLabel =
    canTranslate && message.showTelugu ? 'Show English' : 'Translate';

  return (
    <article
      className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
      data-testid="chat-message"
      data-sender={message.sender}
      data-align={isMe ? 'right' : 'left'}
    >
      <span className="mb-1 px-1 text-[12px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
        {message.sender}
      </span>

      <div className={`max-w-[82%] px-3.5 pt-3 pb-2 transition-colors duration-200 ${bubbleClasses}`}>
        <p
          className="text-[15px] leading-[1.45] break-words whitespace-pre-wrap"
          lang={canTranslate && message.showTelugu ? 'te' : 'en'}
        >
          {displayText}
        </p>

        <div className="mt-1.5 flex items-center">
          <button
            type="button"
            disabled={!canTranslate}
            aria-disabled={!canTranslate}
            aria-label={
              !canTranslate
                ? `Translate unavailable for "${message.englishText}"`
                : message.showTelugu
                  ? `Show English for "${message.englishText}"`
                  : `Translate "${message.englishText}" to Telugu`
            }
            title={
              canTranslate
                ? 'Toggle English and Telugu offline'
                : 'Offline translation is not required for newly sent messages'
            }
            onClick={() => onToggleTranslation(message.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-1.5 py-1 text-[12px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${translateButtonClasses}`}
          >
            <Languages className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{buttonLabel}</span>
          </button>
        </div>
      </div>

      <time className="mt-1 px-1 text-[11px] tabular-nums text-[#64748B] dark:text-[#94A3B8]">
        {message.timestamp}
      </time>
    </article>
  );
}
