import 'package:flutter/material.dart';
import '../models/chat_message_model.dart';

/// Displays a single message bubble aligned left (Ravi) or right (Me),
/// along with its offline Translate toggle and timestamp.
class ChatBubble extends StatelessWidget {
  final ChatMessage message;
  final VoidCallback onToggleTranslation;

  const ChatBubble({
    super.key,
    required this.message,
    required this.onToggleTranslation,
  });

  /// Formats a DateTime into a compact 12-hour label such as "9:42 AM".
  String _formatTime(DateTime time) {
    final hour24 = time.hour;
    final period = hour24 >= 12 ? 'PM' : 'AM';
    final hour12 = hour24 % 12 == 0 ? 12 : hour24 % 12;
    final minute = time.minute.toString().padLeft(2, '0');
    return '$hour12:$minute $period';
  }

  @override
  Widget build(BuildContext context) {
    final colorScheme = Theme.of(context).colorScheme;
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final isMe = message.isMe;

    // Distinct bubble colors for Me vs Ravi in both light and dark themes.
    final bubbleColor = isMe
        ? (isDark ? const Color(0xFF115E59) : const Color(0xFF0F766E))
        : (isDark ? const Color(0xFF1E293B) : const Color(0xFFF1F5F9));

    final textColor = isMe
        ? const Color(0xFFFFFFFF)
        : (isDark ? const Color(0xFFF1F5F9) : const Color(0xFF0F172A));

    final actionColor = isMe
        ? const Color(0xFFCCFBF1)
        : (isDark ? const Color(0xFF5EEAD4) : const Color(0xFF0F766E));

    final disabledActionColor = isMe
        ? Colors.white.withAlpha(140)
        : colorScheme.onSurface.withAlpha(102);

    // Flatten only the bottom corner facing the sender for a natural chat shape.
    final borderRadius = BorderRadius.only(
      topLeft: const Radius.circular(18),
      topRight: const Radius.circular(18),
      bottomLeft: Radius.circular(isMe ? 18 : 4),
      bottomRight: Radius.circular(isMe ? 4 : 18),
    );

    return Align(
      alignment: isMe ? Alignment.centerRight : Alignment.centerLeft,
      child: ConstrainedBox(
        constraints: BoxConstraints(
          maxWidth: MediaQuery.of(context).size.width * 0.78,
        ),
        child: Column(
          crossAxisAlignment:
              isMe ? CrossAxisAlignment.end : CrossAxisAlignment.start,
          children: [
            // Sender label above each bubble for quick visual scanning.
            Padding(
              padding: const EdgeInsets.only(bottom: 4, left: 4, right: 4),
              child: Text(
                message.sender,
                style: TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w600,
                  color: colorScheme.onSurfaceVariant,
                ),
              ),
            ),
            // Rounded message container holding text and the Translate button.
            Container(
              padding: const EdgeInsets.fromLTRB(14, 12, 14, 8),
              decoration: BoxDecoration(
                color: bubbleColor,
                borderRadius: borderRadius,
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(
                    message.displayText,
                    style: TextStyle(
                      fontSize: 15,
                      height: 1.45,
                      color: textColor,
                    ),
                  ),
                  const SizedBox(height: 6),
                  // Every message includes a Translate button.
                  // Predefined messages toggle offline between English and Telugu.
                  // Newly sent messages keep the button disabled since no offline
                  // translation is required for user-entered text.
                  TextButton.icon(
                    onPressed:
                        message.hasTranslation ? onToggleTranslation : null,
                    style: TextButton.styleFrom(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 6,
                        vertical: 2,
                      ),
                      minimumSize: const Size(0, 30),
                      tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                      foregroundColor: actionColor,
                      disabledForegroundColor: disabledActionColor,
                    ),
                    icon: const Icon(Icons.translate, size: 15),
                    label: Text(
                      !message.hasTranslation
                          ? 'Translate'
                          : (message.showTelugu ? 'Show English' : 'Translate'),
                      style: const TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                ],
              ),
            ),
            // Bonus feature: timestamp displayed below each message bubble.
            Padding(
              padding: const EdgeInsets.only(top: 4, left: 4, right: 4),
              child: Text(
                _formatTime(message.timestamp),
                style: TextStyle(
                  fontSize: 11,
                  color: colorScheme.onSurfaceVariant,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
