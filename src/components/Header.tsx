import { BookMarked } from 'lucide-react';

interface HeaderProps {
  hasResult: boolean;
  savedCount: number;
  onResetHome: () => void;
  onOpenHistory: () => void;
}

export function Header({ hasResult, savedCount, onResetHome, onOpenHistory }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#EFE8DC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={onResetHome}
          className="font-display text-2xl font-bold tracking-tight text-[#4A4E8A] hover:text-[#D97706] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xl px-1.5"
        >
          WortNest
        </button>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="단어 학습 섹션 이동"
          className={`hidden md:flex items-center gap-6 text-sm font-medium transition-opacity ${
            hasResult ? 'text-[#5C6078] opacity-100' : 'text-[#A3A098] opacity-60 pointer-events-none'
          }`}
        >
          <a
            href="#overview"
            className="hover:text-[#4A4E8A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            단어 분석
          </a>
          <a
            href="#inflections"
            className="hover:text-[#4A4E8A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            활용 변화
          </a>
          <a
            href="#relations"
            className="hover:text-[#4A4E8A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            연관 어휘
          </a>
          <a
            href="#quiz"
            className="hover:text-[#4A4E8A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            확인 퀴즈
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#4A4E8A] hover:bg-[#3B3F75] rounded-2xl shadow-[0_4px_14px_-4px_rgba(74,78,138,0.4)] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
          >
            <BookMarked className="w-4 h-4" aria-hidden="true" />
            <span>내 단어장</span>
            {savedCount > 0 && (
              <span className="tabular-nums text-[#FFE6A7] font-mono text-xs">· {savedCount}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
