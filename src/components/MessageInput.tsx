import { FormEvent, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { validateMessageText } from '../utils/chatLogic';

interface MessageInputProps {
  onSend: (text: string) => void;
}

export function MessageInput({ onSend }: MessageInputProps) {
  const [text, setText] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateMessageText(text);

    if (!result.valid) {
      setValidationError(result.error);
      inputRef.current?.focus();
      return;
    }

    onSend(result.cleaned);
    setText('');
    setValidationError(null);
    inputRef.current?.focus();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="shrink-0 border-t border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] px-4 py-3 transition-colors duration-200"
      noValidate
    >
      <div className="flex items-center gap-2.5">
        <label htmlFor="mini-chat-input" className="sr-only">
          Message
        </label>
        <input
          ref={inputRef}
          id="mini-chat-input"
          type="text"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            if (validationError) {
              setValidationError(null);
            }
          }}
          placeholder="Type a message..."
          autoComplete="off"
          aria-invalid={validationError !== null}
          aria-describedby={validationError ? 'mini-chat-input-error' : undefined}
          className="h-12 min-w-0 flex-1 rounded-[14px] border border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0F172A] px-4 text-[14px] text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] focus:border-[#0F766E] dark:focus:border-[#5EEAD4] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 dark:focus:ring-[#5EEAD4]/20 transition-colors duration-150"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-[14px] bg-[#0F766E] hover:bg-[#0D645D] active:scale-[0.98] px-4 text-[14px] font-semibold text-white whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] cursor-pointer"
        >
          <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Send</span>
        </button>
      </div>

      {validationError && (
        <p
          id="mini-chat-input-error"
          role="alert"
          className="mt-1.5 pl-1 text-[12px] text-[#B91C1C] dark:text-[#FCA5A5]"
        >
          {validationError}
        </p>
      )}
    </form>
  );
}
