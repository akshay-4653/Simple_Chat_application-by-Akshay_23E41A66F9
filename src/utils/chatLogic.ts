export interface ChatMessage {
  id: string;
  sender: 'Ravi' | 'Me';
  englishText: string;
  teluguText: string | null;
  timestamp: string;
  isMe: boolean;
  showTelugu: boolean;
}

export function formatTime(date: Date): string {
  const hour24 = date.getHours();
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const minute = String(date.getMinutes()).padStart(2, '0');
  return `${hour12}:${minute} ${period}`;
}

export function buildInitialMessages(): ChatMessage[] {
  return [
    {
      id: '1',
      sender: 'Ravi',
      englishText: 'Good morning!',
      teluguText: 'శుభోదయం!',
      timestamp: '9:42 AM',
      isMe: false,
      showTelugu: false,
    },
    {
      id: '2',
      sender: 'Me',
      englishText: 'How are you?',
      teluguText: 'మీరు ఎలా ఉన్నారు?',
      timestamp: '9:43 AM',
      isMe: true,
      showTelugu: false,
    },
    {
      id: '3',
      sender: 'Ravi',
      englishText: 'I am fine, thank you.',
      teluguText: 'నేను బాగున్నాను, ధన్యవాదాలు.',
      timestamp: '9:44 AM',
      isMe: false,
      showTelugu: false,
    },
    {
      id: '4',
      sender: 'Ravi',
      englishText: 'Are you coming to the meeting?',
      teluguText: 'మీరు సమావేశానికి వస్తున్నారా?',
      timestamp: '9:45 AM',
      isMe: false,
      showTelugu: false,
    },
    {
      id: '5',
      sender: 'Me',
      englishText: 'Yes, I will be there at 10.',
      teluguText: 'అవును, నేను 10 గంటలకు అక్కడ ఉంటాను.',
      timestamp: '9:46 AM',
      isMe: true,
      showTelugu: false,
    },
  ];
}

export function hasOfflineTranslation(message: ChatMessage): boolean {
  return typeof message.teluguText === 'string' && message.teluguText.length > 0;
}

export function getDisplayText(message: ChatMessage): string {
  return message.showTelugu && hasOfflineTranslation(message)
    ? message.teluguText!
    : message.englishText;
}

export function validateMessageText(rawText: string): {
  valid: boolean;
  cleaned: string;
  error: string | null;
} {
  const cleaned = rawText.trim();
  if (cleaned.length === 0) {
    return {
      valid: false,
      cleaned: '',
      error: 'Please enter a message before sending.',
    };
  }
  return { valid: true, cleaned, error: null };
}

export function createUserMessage(
  rawText: string,
  now: Date = new Date(),
  id: string = `${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
): ChatMessage | null {
  const validation = validateMessageText(rawText);
  if (!validation.valid) {
    return null;
  }

  return {
    id,
    sender: 'Me',
    englishText: validation.cleaned,
    teluguText: null,
    timestamp: formatTime(now),
    isMe: true,
    showTelugu: false,
  };
}

export function toggleMessageTranslation(
  messages: ChatMessage[],
  messageId: string,
): ChatMessage[] {
  return messages.map((message) => {
    if (message.id !== messageId || !hasOfflineTranslation(message)) {
      return message;
    }
    return {
      ...message,
      showTelugu: !message.showTelugu,
    };
  });
}
