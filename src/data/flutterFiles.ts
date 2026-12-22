import mainDart from '../../lib/main.dart?raw';
import modelDart from '../../lib/models/chat_message_model.dart?raw';
import chatScreenDart from '../../lib/screens/chat_screen.dart?raw';
import chatBubbleDart from '../../lib/widgets/chat_bubble.dart?raw';
import messageInputDart from '../../lib/widgets/message_input.dart?raw';
import pubspecYaml from '../../pubspec.yaml?raw';
import readmeMd from '../../README.md?raw';

export type ProjectFileId =
  | 'lib/main.dart'
  | 'lib/models/chat_message_model.dart'
  | 'lib/screens/chat_screen.dart'
  | 'lib/widgets/chat_bubble.dart'
  | 'lib/widgets/message_input.dart'
  | 'pubspec.yaml'
  | 'README.md';

export interface ProjectFile {
  id: ProjectFileId;
  label: string;
  folder: string;
  language: 'dart' | 'yaml' | 'markdown';
  summary: string;
  content: string;
}

export const FLUTTER_PROJECT_FILES: ProjectFile[] = [
  {
    id: 'lib/main.dart',
    label: 'main.dart',
    folder: 'lib',
    language: 'dart',
    summary: 'App entry point configuring light and dark Material 3 themes with setState().',
    content: mainDart,
  },
  {
    id: 'lib/models/chat_message_model.dart',
    label: 'chat_message_model.dart',
    folder: 'lib/models',
    language: 'dart',
    summary: 'ChatMessage model class and the five predefined English/Telugu sample messages.',
    content: modelDart,
  },
  {
    id: 'lib/screens/chat_screen.dart',
    label: 'chat_screen.dart',
    folder: 'lib/screens',
    language: 'dart',
    summary: 'Stateful chat screen managing message list, ScrollController, and offline translation.',
    content: chatScreenDart,
  },
  {
    id: 'lib/widgets/chat_bubble.dart',
    label: 'chat_bubble.dart',
    folder: 'lib/widgets',
    language: 'dart',
    summary: 'Reusable left/right message bubble with rounded corners, Translate button, and timestamp.',
    content: chatBubbleDart,
  },
  {
    id: 'lib/widgets/message_input.dart',
    label: 'message_input.dart',
    folder: 'lib/widgets',
    language: 'dart',
    summary: 'Reusable bottom input field with TextEditingController, validation, and Send button.',
    content: messageInputDart,
  },
  {
    id: 'pubspec.yaml',
    label: 'pubspec.yaml',
    folder: 'root',
    language: 'yaml',
    summary: 'Minimal Flutter manifest using only the built-in Flutter SDK.',
    content: pubspecYaml,
  },
  {
    id: 'README.md',
    label: 'README.md',
    folder: 'root',
    language: 'markdown',
    summary: 'Exact three-line project README for running Mini Chat on Chrome.',
    content: readmeMd,
  },
];

export const README_TEXT = readmeMd.trimEnd();
