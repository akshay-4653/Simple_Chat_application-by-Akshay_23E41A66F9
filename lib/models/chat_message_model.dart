/// Represents a single chat message in the Mini Chat app.
class ChatMessage {
  final String id;
  final String sender;
  final String englishText;
  final String? teluguText;
  final DateTime timestamp;
  final bool isMe;

  /// Tracks whether this message is currently showing its Telugu translation.
  bool showTelugu;

  ChatMessage({
    required this.id,
    required this.sender,
    required this.englishText,
    this.teluguText,
    required this.timestamp,
    required this.isMe,
    this.showTelugu = false,
  });

  /// Returns true only when offline Telugu text is available for this message.
  bool get hasTranslation => teluguText != null && teluguText!.isNotEmpty;

  /// Returns the text that should currently be rendered inside the bubble.
  String get displayText =>
      (showTelugu && hasTranslation) ? teluguText! : englishText;
}

/// Returns the five predefined sample messages required for the assessment.
List<ChatMessage> buildInitialMessages() {
  final now = DateTime.now();

  return [
    ChatMessage(
      id: '1',
      sender: 'Ravi',
      englishText: 'Good morning!',
      teluguText: 'శుభోదయం!',
      timestamp: DateTime(now.year, now.month, now.day, 9, 42),
      isMe: false,
    ),
    ChatMessage(
      id: '2',
      sender: 'Me',
      englishText: 'How are you?',
      teluguText: 'మీరు ఎలా ఉన్నారు?',
      timestamp: DateTime(now.year, now.month, now.day, 9, 43),
      isMe: true,
    ),
    ChatMessage(
      id: '3',
      sender: 'Ravi',
      englishText: 'I am fine, thank you.',
      teluguText: 'నేను బాగున్నాను, ధన్యవాదాలు.',
      timestamp: DateTime(now.year, now.month, now.day, 9, 44),
      isMe: false,
    ),
    ChatMessage(
      id: '4',
      sender: 'Ravi',
      englishText: 'Are you coming to the meeting?',
      teluguText: 'మీరు సమావేశానికి వస్తున్నారా?',
      timestamp: DateTime(now.year, now.month, now.day, 9, 45),
      isMe: false,
    ),
    ChatMessage(
      id: '5',
      sender: 'Me',
      englishText: 'Yes, I will be there at 10.',
      teluguText: 'అవును, నేను 10 గంటలకు అక్కడ ఉంటాను.',
      timestamp: DateTime(now.year, now.month, now.day, 9, 46),
      isMe: true,
    ),
  ];
}
