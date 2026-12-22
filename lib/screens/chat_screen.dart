import 'package:flutter/material.dart';
import '../models/chat_message_model.dart';
import '../widgets/chat_bubble.dart';
import '../widgets/message_input.dart';

/// Main single-screen chat interface for Mini Chat.
class ChatScreen extends StatefulWidget {
  final bool isDarkMode;
  final VoidCallback onToggleTheme;

  const ChatScreen({
    super.key,
    required this.isDarkMode,
    required this.onToggleTheme,
  });

  @override
  State<ChatScreen> createState() => _ChatScreenState();
}

class _ChatScreenState extends State<ChatScreen> {
  final ScrollController _scrollController = ScrollController();
  late List<ChatMessage> _messages;

  @override
  void initState() {
    super.initState();
    _messages = buildInitialMessages();
  }

  @override
  void dispose() {
    // Dispose ScrollController when the screen is removed from the widget tree.
    _scrollController.dispose();
    super.dispose();
  }

  /// Adds a new user message on the right side and scrolls to the bottom.
  void _addMessage(String text) {
    final cleanedText = text.trim();
    if (cleanedText.isEmpty) return;

    setState(() {
      _messages.add(
        ChatMessage(
          id: DateTime.now().microsecondsSinceEpoch.toString(),
          sender: 'Me',
          englishText: cleanedText,
          teluguText: null, // Newly sent messages do not require translations.
          timestamp: DateTime.now(),
          isMe: true,
        ),
      );
    });

    _scrollToBottom();
  }

  /// Toggles English <-> Telugu display for a message with predefined text.
  void _toggleTranslation(String messageId) {
    setState(() {
      final index = _messages.indexWhere((message) => message.id == messageId);
      if (index != -1 && _messages[index].hasTranslation) {
        _messages[index].showTelugu = !_messages[index].showTelugu;
      }
    });
  }

  /// Smoothly scrolls the ListView to reveal the latest message.
  void _scrollToBottom() {
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!_scrollController.hasClients) return;

      _scrollController.animateTo(
        _scrollController.position.maxScrollExtent,
        duration: const Duration(milliseconds: 280),
        curve: Curves.easeOutCubic,
      );
    });
  }

  @override
  Widget build(BuildContext context) {
    final isDark = widget.isDarkMode;

    return Scaffold(
      backgroundColor:
          isDark ? const Color(0xFF0B1120) : const Color(0xFFF5F7FA),
      appBar: AppBar(
        title: const Text(
          'Mini Chat',
          style: TextStyle(fontWeight: FontWeight.w700),
        ),
        backgroundColor: isDark ? const Color(0xFF111827) : Colors.white,
        foregroundColor: isDark ? const Color(0xFFF8FAFC) : const Color(0xFF0F172A),
        elevation: 0,
        scrolledUnderElevation: 0,
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(1),
          child: Divider(
            height: 1,
            color: isDark ? const Color(0xFF1E293B) : const Color(0xFFE2E8F0),
          ),
        ),
        actions: [
          IconButton(
            onPressed: widget.onToggleTheme,
            tooltip: isDark ? 'Switch to light theme' : 'Switch to dark theme',
            icon: Icon(
              isDark ? Icons.light_mode_outlined : Icons.dark_mode_outlined,
            ),
          ),
        ],
      ),
      body: Center(
        // Keeps the chat column readable on wide Chrome screens while filling Android.
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 720),
          child: Column(
            children: [
              Expanded(
                child: ListView.separated(
                  controller: _scrollController,
                  padding: const EdgeInsets.symmetric(
                    horizontal: 16,
                    vertical: 20,
                  ),
                  itemCount: _messages.length,
                  separatorBuilder: (_, __) => const SizedBox(height: 16),
                  itemBuilder: (context, index) {
                    final message = _messages[index];
                    return ChatBubble(
                      message: message,
                      onToggleTranslation: () => _toggleTranslation(message.id),
                    );
                  },
                ),
              ),
              MessageInput(onSend: _addMessage),
            ],
          ),
        ),
      ),
    );
  }
}
