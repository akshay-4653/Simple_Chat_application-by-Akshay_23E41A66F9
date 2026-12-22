import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { ChatScreen } from './components/ChatScreen';
import { SourceCodePanel } from './components/SourceCodePanel';
import { ReadmePanel } from './components/ReadmePanel';
import { FLUTTER_PROJECT_FILES, ProjectFileId } from './data/flutterFiles';
import { buildZipArchive } from './utils/zipBuilder';

type ActiveTab = 'chat' | 'code' | 'readme';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('chat');
  const [selectedFileId, setSelectedFileId] =
    useState<ProjectFileId>('lib/screens/chat_screen.dart');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  function handleToggleTheme() {
    setIsDarkMode((current) => !current);
  }

  function handleDownloadZip() {
    const archiveBytes = buildZipArchive(
      FLUTTER_PROJECT_FILES.map((file) => ({
        path: `mini_chat/${file.id}`,
        content: file.content,
      })),
    );
    const buffer = archiveBytes.buffer.slice(
      archiveBytes.byteOffset,
      archiveBytes.byteOffset + archiveBytes.byteLength,
    ) as ArrayBuffer;
    const blob = new Blob([buffer], { type: 'application/zip' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'mini_chat_flutter.zip';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'chat', label: 'Preview' },
    { id: 'code', label: 'Flutter Code' },
    { id: 'readme', label: 'README' },
  ];

  return (
    <div className="flex h-dvh flex-col bg-[#F5F7FA] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F1F5F9] transition-colors duration-200">
      {/* Strict 3-zone top bar: Brand — Single-line nav — Primary action */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-2 sm:gap-8 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] px-3 sm:px-6 transition-colors duration-200">
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            setActiveTab('chat');
          }}
          className="text-[16px] sm:text-[17px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-[#F8FAFC] whitespace-nowrap shrink-0"
        >
          Mini Chat
        </a>

        <nav aria-label="Workspace sections" className="flex items-center gap-3 sm:gap-6">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const mobileLabel = item.id === 'code' ? 'Code' : item.label;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative h-14 text-[12.5px] sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#0F766E] cursor-pointer ${
                  isActive
                    ? 'text-[#0F766E] dark:text-[#5EEAD4]'
                    : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                }`}
              >
                <span className="hidden sm:inline">{item.label}</span>
                <span className="sm:hidden">{mobileLabel}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0F766E] dark:bg-[#5EEAD4]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={handleDownloadZip}
          aria-label="Download Flutter project ZIP"
          className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] hover:bg-[#0D645D] px-2.5 sm:px-4 text-[12px] sm:text-[12.5px] font-semibold text-white whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] cursor-pointer"
        >
          <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Download ZIP</span>
          <span className="sm:hidden">ZIP</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="min-h-0 flex-1 overflow-hidden">
        {activeTab === 'chat' && (
          <div className="mx-auto grid h-full max-w-[1440px] grid-cols-1 lg:grid-cols-[440px_minmax(0,1fr)] gap-5 p-3 sm:p-5">
            <div className="min-h-0 min-w-0 h-full">
              <ChatScreen
                isDarkMode={isDarkMode}
                onToggleTheme={handleToggleTheme}
              />
            </div>

            <div className="hidden lg:block min-h-0 min-w-0 h-full">
              <SourceCodePanel
                selectedFileId={selectedFileId}
                onSelectFile={setSelectedFileId}
              />
            </div>
          </div>
        )}

        {activeTab === 'code' && (
          <div className="mx-auto h-full max-w-[1280px] p-3 sm:p-5">
            <SourceCodePanel
              selectedFileId={selectedFileId}
              onSelectFile={setSelectedFileId}
            />
          </div>
        )}

        {activeTab === 'readme' && (
          <div className="slim-scroll h-full overflow-y-auto">
            <ReadmePanel onDownloadZip={handleDownloadZip} />
          </div>
        )}
      </main>
    </div>
  );
}
