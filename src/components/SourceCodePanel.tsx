import { useState } from 'react';
import { Check, Copy, FileCode2, FileText } from 'lucide-react';
import {
  FLUTTER_PROJECT_FILES,
  ProjectFile,
  ProjectFileId,
} from '../data/flutterFiles';

interface SourceCodePanelProps {
  selectedFileId: ProjectFileId;
  onSelectFile: (id: ProjectFileId) => void;
}

const DART_KEYWORDS = new Set([
  'import',
  'class',
  'extends',
  'final',
  'const',
  'late',
  'void',
  'return',
  'if',
  'else',
  'true',
  'false',
  'null',
  'required',
  'super',
  'override',
  'bool',
  'String',
  'int',
  'double',
  'List',
  'DateTime',
  'Widget',
  'BuildContext',
  'StatelessWidget',
  'StatefulWidget',
  'State',
  'VoidCallback',
  'ValueChanged',
  'get',
]);

function renderHighlightedLine(line: string, language: ProjectFile['language']) {
  const trimmed = line.trimStart();

  if (language === 'dart' && (trimmed.startsWith('//') || trimmed.startsWith('///'))) {
    return <span className="text-[#64748B] dark:text-[#7C8CA1] italic">{line}</span>;
  }

  if (language === 'yaml') {
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0 && !trimmed.startsWith('#')) {
      const key = line.slice(0, colonIndex);
      const rest = line.slice(colonIndex);
      return (
        <>
          <span className="text-[#0F766E] dark:text-[#5EEAD4]">{key}</span>
          <span>{rest}</span>
        </>
      );
    }
    return <span>{line}</span>;
  }

  if (language === 'markdown') {
    return <span className="text-[#0F172A] dark:text-[#E2E8F0]">{line}</span>;
  }

  // Safe token splitter for Dart strings, annotations, and keywords
  const tokens = line.split(/('[^']*'|"[^"]*"|\s+|[()[\]{}.,;:?!<>+=-]+)/g);
  return tokens.map((token, idx) => {
    if (!token) return null;
    if (token.startsWith("'") || token.startsWith('"')) {
      return (
        <span key={idx} className="text-[#047857] dark:text-[#6EE7B7]">
          {token}
        </span>
      );
    }
    if (token === '@override' || token.startsWith('@')) {
      return (
        <span key={idx} className="text-[#B45309] dark:text-[#FCD34D]">
          {token}
        </span>
      );
    }
    if (DART_KEYWORDS.has(token)) {
      return (
        <span key={idx} className="text-[#0F766E] dark:text-[#5EEAD4] font-medium">
          {token}
        </span>
      );
    }
    return <span key={idx}>{token}</span>;
  });
}

export function SourceCodePanel({
  selectedFileId,
  onSelectFile,
}: SourceCodePanelProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const activeFile =
    FLUTTER_PROJECT_FILES.find((file) => file.id === selectedFileId) ??
    FLUTTER_PROJECT_FILES[0];

  const lines = activeFile.content.replace(/\n$/, '').split('\n');

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopiedId(activeFile.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === activeFile.id ? null : current));
      }, 1800);
    } catch {
      // Clipboard may be restricted in headless contexts; fail silently.
    }
  }

  return (
    <section
      aria-label="Flutter source code"
      className="flex h-full min-h-0 min-w-0 w-full flex-col bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-[20px] overflow-hidden transition-colors duration-200"
    >
      {/* File selector tabs */}
      <div
        className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-[#E2E8F0] dark:border-[#1E293B] px-3 py-2 slim-scroll"
        role="tablist"
        aria-label="Project files"
      >
        {FLUTTER_PROJECT_FILES.map((file) => {
          const isActive = file.id === activeFile.id;
          const isDoc = file.language !== 'dart';
          return (
            <button
              key={file.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectFile(file.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11.5px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0F766E] cursor-pointer ${
                isActive
                  ? 'bg-[#0F766E]/10 dark:bg-[#5EEAD4]/15 text-[#0F766E] dark:text-[#5EEAD4]'
                  : 'text-[#475569] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
              }`}
            >
              {isDoc ? (
                <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <FileCode2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{file.label}</span>
            </button>
          );
        })}
      </div>

      {/* File header bar */}
      <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#E2E8F0] dark:border-[#1E293B] px-4 py-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[13px] text-[#0F172A] dark:text-[#F1F5F9]">
            <span className="font-mono font-semibold truncate">{activeFile.id}</span>
            <span aria-hidden="true" className="text-[#94A3B8]">
              ·
            </span>
            <span className="text-[12px] tabular-nums text-[#64748B] dark:text-[#94A3B8] whitespace-nowrap">
              {lines.length} {lines.length === 1 ? 'line' : 'lines'}
            </span>
          </div>
          <p className="mt-0.5 text-[12px] text-[#64748B] dark:text-[#94A3B8] truncate">
            {activeFile.summary}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${activeFile.id}`}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0F172A] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] px-3 text-[12px] font-medium text-[#0F172A] dark:text-[#F1F5F9] whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0F766E] cursor-pointer"
        >
          {copiedId === activeFile.id ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code viewport */}
      <div className="slim-scroll min-h-0 flex-1 overflow-auto bg-[#F8FAFC] dark:bg-[#0B1120] py-3">
        <pre className="m-0 text-[12.5px] leading-[1.65] font-mono text-[#0F172A] dark:text-[#E2E8F0]">
          <code>
            {lines.map((line, idx) => (
              <div
                key={`${activeFile.id}-${idx}`}
                className="flex px-4 hover:bg-[#E2E8F0]/40 dark:hover:bg-[#1E293B]/45"
              >
                <span
                  aria-hidden="true"
                  className="mr-4 w-7 shrink-0 select-none text-right tabular-nums text-[#94A3B8] dark:text-[#475569]"
                >
                  {idx + 1}
                </span>
                <span className="whitespace-pre">{renderHighlightedLine(line, activeFile.language)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </section>
  );
}
