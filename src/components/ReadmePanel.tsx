import { useState } from 'react';
import { Check, Copy, Download, Folder, FileCode2, FileText } from 'lucide-react';
import { README_TEXT } from '../data/flutterFiles';

interface ReadmePanelProps {
  onDownloadZip: () => void;
}

const STRUCTURE_ROWS = [
  { path: 'lib/main.dart', role: 'Material 3 entry point and theme switch state', isFolder: false },
  { path: 'lib/models/chat_message_model.dart', role: 'ChatMessage model and 5 predefined sample messages', isFolder: false },
  { path: 'lib/screens/chat_screen.dart', role: 'Main screen with ListView, ScrollController, and setState()', isFolder: false },
  { path: 'lib/widgets/chat_bubble.dart', role: 'Left/right bubble with Translate toggle and timestamp', isFolder: false },
  { path: 'lib/widgets/message_input.dart', role: 'Fixed bottom input with empty/space validation', isFolder: false },
  { path: 'pubspec.yaml', role: 'Minimal Flutter SDK manifest with zero extra packages', isFolder: false },
  { path: 'README.md', role: 'Three-line setup and Chrome run guide', isFolder: false },
];

export function ReadmePanel({ onDownloadZip }: ReadmePanelProps) {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const readmeLines = README_TEXT.split('\n');

  async function copyCommand(command: string) {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedCmd(command);
      window.setTimeout(() => {
        setCopiedCmd((current) => (current === command ? null : current));
      }, 1800);
    } catch {
      // Ignore clipboard failures in restricted environments.
    }
  }

  return (
    <div className="mx-auto max-w-4xl py-8 px-4 sm:px-6 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E2E8F0] dark:border-[#1E293B] pb-6">
        <div>
          <p className="text-[12px] font-medium text-[#64748B] dark:text-[#94A3B8]">
            Flutter Project · Offline Sample Data · Chrome &amp; Android
          </p>
          <h2 className="mt-1.5 text-[28px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#F8FAFC] text-balance">
            Mini Chat README &amp; Structure
          </h2>
        </div>

        <button
          type="button"
          onClick={onDownloadZip}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0F766E] hover:bg-[#0D645D] px-4 text-[13px] font-semibold text-white whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] cursor-pointer"
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Download Flutter ZIP</span>
        </button>
      </div>

      {/* Exact three-line README.md */}
      <section aria-labelledby="readme-verbatim-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h3
            id="readme-verbatim-heading"
            className="text-[15px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
          >
            README.md
          </h3>
          <span className="text-[12px] tabular-nums text-[#64748B] dark:text-[#94A3B8]">
            {readmeLines.length} lines exact
          </span>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] overflow-hidden">
          {readmeLines.map((line, index) => (
            <div
              key={index}
              className="flex gap-4 px-5 py-3.5 text-[14px] leading-relaxed border-b last:border-b-0 border-[#E2E8F0] dark:border-[#1E293B]"
            >
              <span className="w-5 shrink-0 font-mono text-[12px] tabular-nums text-[#94A3B8] dark:text-[#64748B] pt-0.5">
                {index + 1}
              </span>
              <span className="text-[#0F172A] dark:text-[#F1F5F9]">{line}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Run Commands */}
      <section aria-labelledby="run-commands-heading" className="space-y-3">
        <h3
          id="run-commands-heading"
          className="text-[15px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
        >
          Quick Start Commands
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: 'Install dependencies', cmd: 'flutter pub get' },
            { label: 'Run on Google Chrome', cmd: 'flutter run -d chrome' },
          ].map((item) => (
            <div
              key={item.cmd}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] px-4 py-3.5"
            >
              <div className="min-w-0">
                <p className="text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                  {item.label}
                </p>
                <code className="mt-0.5 block font-mono text-[13.5px] font-medium text-[#0F172A] dark:text-[#F1F5F9] truncate">
                  {item.cmd}
                </code>
              </div>
              <button
                type="button"
                onClick={() => copyCommand(item.cmd)}
                aria-label={`Copy command ${item.cmd}`}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-[#334155] text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] transition-colors duration-150 cursor-pointer"
              >
                {copiedCmd === item.cmd ? (
                  <Check className="h-4 w-4 text-[#0F766E] dark:text-[#5EEAD4]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Project Folder Structure */}
      <section aria-labelledby="structure-heading" className="space-y-3">
        <div className="flex items-center gap-2">
          <Folder className="h-4 w-4 text-[#64748B] dark:text-[#94A3B8]" aria-hidden="true" />
          <h3
            id="structure-heading"
            className="text-[15px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
          >
            Project Structure
          </h3>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8F0] dark:border-[#1E293B] text-[12px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                <th className="px-4 py-2.5">File</th>
                <th className="px-4 py-2.5 hidden sm:table-cell">Responsibility</th>
              </tr>
            </thead>
            <tbody>
              {STRUCTURE_ROWS.map((row) => (
                <tr
                  key={row.path}
                  className="border-b last:border-b-0 border-[#E2E8F0] dark:border-[#1E293B] text-[13px]"
                >
                  <td className="px-4 py-3 font-mono text-[#0F172A] dark:text-[#F1F5F9]">
                    <span className="inline-flex items-center gap-2">
                      {row.path.endsWith('.dart') ? (
                        <FileCode2
                          className="h-3.5 w-3.5 shrink-0 text-[#0F766E] dark:text-[#5EEAD4]"
                          aria-hidden="true"
                        />
                      ) : (
                        <FileText
                          className="h-3.5 w-3.5 shrink-0 text-[#64748B] dark:text-[#94A3B8]"
                          aria-hidden="true"
                        />
                      )}
                      <span>{row.path}</span>
                    </span>
                    <p className="mt-1 font-sans text-[12px] text-[#64748B] dark:text-[#94A3B8] sm:hidden">
                      {row.role}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-[#475569] dark:text-[#CBD5E1] hidden sm:table-cell">
                    {row.role}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
