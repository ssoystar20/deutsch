import { FormEvent, useRef, useState } from 'react';
import { BookOpen, Search } from 'lucide-react';

interface SearchHeroProps {
  query: string;
  onQueryChange: (value: string) => void;
  onSearch: (term: string) => void;
  isLoading: boolean;
  compact: boolean;
}

const QUICK_EXAMPLES = [
  { word: 'isst', hint: 'essen 활용형' },
  { word: 'ging', hint: 'gehen 과거형' },
  { word: 'Häuser', hint: 'Haus 복수형' },
  { word: 'größer', hint: 'groß 비교급' },
  { word: 'schlafen', hint: '기본형 동사' },
  { word: 'Freude', hint: '여성 명사' },
];

const UMLAUT_CHARS = ['ä', 'ö', 'ü', 'Ä', 'Ö', 'Ü', 'ß'];

export function SearchHero({
  query,
  onQueryChange,
  onSearch,
  isLoading,
  compact,
}: SearchHeroProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [imgError, setImgError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onSearch(query.trim());
    }
  };

  const insertChar = (char: string) => {
    const input = inputRef.current;
    if (!input) {
      onQueryChange(query + char);
      return;
    }
    const start = input.selectionStart ?? query.length;
    const end = input.selectionEnd ?? query.length;
    const next = query.slice(0, start) + char + query.slice(end);
    onQueryChange(next);
    requestAnimationFrame(() => {
      input.focus();
      input.setSelectionRange(start + char.length, start + char.length);
    });
  };

  if (compact) {
    return (
      <section className="bg-white border border-[#EFE8DC] rounded-[28px] shadow-[0_8px_28px_-10px_rgba(120,95,70,0.09)] p-5 sm:p-6">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-5 h-5 text-[#8C8980] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="독일어 단어 또는 활용형 입력 (예: isst, ging, Häuser, größer)"
              aria-label="독일어 단어 검색"
              className="w-full h-12 pl-12 pr-4 bg-[#FAF6EE] border border-[#EAE0CF] rounded-2xl text-base text-[#2D3250] placeholder:text-[#9A958C] focus:outline-none focus:ring-2 focus:ring-[#F5B041]/40 focus:border-[#E59A38] focus:bg-white transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="h-12 px-6 bg-[#4A4E8A] hover:bg-[#3B3F75] disabled:bg-[#CFCBC2] text-white font-semibold rounded-2xl shadow-[0_4px_14px_-4px_rgba(74,78,138,0.4)] hover:-translate-y-0.5 disabled:translate-y-0 disabled:shadow-none transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            {isLoading ? '차근차근 정리 중...' : '단어 살펴보기'}
          </button>
        </form>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-medium text-[#7A756C] mr-1">독일어 특수문자</span>
            {UMLAUT_CHARS.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => insertChar(ch)}
                aria-label={`독일어 특수문자 ${ch} 입력`}
                className="w-9 h-9 text-sm font-semibold text-[#4A4E8A] bg-[#FAF6EE] hover:bg-[#FFF0CC] border border-[#EFE6D5] hover:border-[#F2CE82] rounded-xl transition-colors cursor-pointer"
                title={`'${ch}' 입력`}
              >
                {ch}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-medium text-[#7A756C]">바로 눌러보기:</span>
            {QUICK_EXAMPLES.slice(0, 4).map((item) => (
              <button
                key={item.word}
                type="button"
                disabled={isLoading}
                onClick={() => {
                  onQueryChange(item.word);
                  onSearch(item.word);
                }}
                className="px-3 py-1.5 text-xs font-semibold text-[#4A4E8A] bg-[#FAF6EE] hover:bg-[#FFF0CC] border border-[#EFE6D5] hover:border-[#F2CE82] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                {item.word}
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white border border-[#EFE8DC] rounded-[32px] shadow-[0_10px_32px_-12px_rgba(120,95,70,0.1)] p-6 sm:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-xs sm:text-sm font-semibold text-[#C26D18] mb-3">
            오늘의 독일어 한 걸음 · 활용형 자동 인식 학습장
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#2D3250] leading-[1.22] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            활용형 그대로 찾아도, 단어 이야기가 포근하게 펼쳐져요
          </h1>
          <p className="mt-4 text-base text-[#5C6078] leading-relaxed max-w-xl">
            <span className="font-semibold text-[#4A4E8A]">isst</span>,{' '}
            <span className="font-semibold text-[#4A4E8A]">ging</span>,{' '}
            <span className="font-semibold text-[#4A4E8A]">Häuser</span>처럼 문장에서 만난 변화형을
            그대로 검색해 보세요. 기본형부터 변화표, 파생어, 예문, 가벼운 퀴즈까지 한 페이지에서
            부드럽게 익힐 수 있어요.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="w-5 h-5 text-[#8C8980] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="궁금한 독일어 단어를 입력해 보세요 (예: isst)"
                aria-label="독일어 단어 검색"
                className="w-full h-13 pl-12 pr-4 bg-[#FAF6EE] border border-[#EAE0CF] rounded-2xl text-base text-[#2D3250] placeholder:text-[#9A958C] focus:outline-none focus:ring-2 focus:ring-[#F5B041]/40 focus:border-[#E59A38] focus:bg-white transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="h-13 px-7 bg-[#4A4E8A] hover:bg-[#3B3F75] disabled:bg-[#CFCBC2] text-white font-semibold rounded-2xl shadow-[0_4px_14px_-4px_rgba(74,78,138,0.4)] hover:-translate-y-0.5 disabled:translate-y-0 disabled:shadow-none transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              {isLoading ? '차근차근 정리 중...' : '학습 페이지 열기'}
            </button>
          </form>

          {/* Special characters & quick examples */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium text-[#7A756C] mr-1">독일어 특수문자:</span>
            {UMLAUT_CHARS.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => insertChar(ch)}
                aria-label={`독일어 특수문자 ${ch} 입력`}
                className="w-9 h-9 text-sm font-semibold text-[#4A4E8A] bg-[#FAF6EE] hover:bg-[#FFF0CC] border border-[#EFE6D5] hover:border-[#F2CE82] rounded-xl transition-colors cursor-pointer"
                title={`'${ch}' 입력`}
              >
                {ch}
              </button>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-[#F2ECE1]">
            <p className="text-xs font-medium text-[#7A756C] mb-2.5">
              눌러만 봐도 바로 체험할 수 있어요
            </p>
            <div className="flex flex-wrap gap-2">
              {QUICK_EXAMPLES.map((item) => (
                <button
                  key={item.word}
                  type="button"
                  disabled={isLoading}
                  onClick={() => {
                    onQueryChange(item.word);
                    onSearch(item.word);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm bg-[#FAF6EE] hover:bg-[#FFF3D6] border border-[#EFE6D5] hover:border-[#F2CE82] text-[#2D3250] rounded-2xl hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                >
                  <span className="font-display font-semibold text-[#4A4E8A]">{item.word}</span>
                  <span className="text-xs text-[#7A756C]">· {item.hint}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex">
          <div className="w-full rounded-[24px] overflow-hidden border border-[#EFE6D5] bg-[#FAF6EE] flex items-center justify-center min-h-[260px]">
            {!imgError ? (
              <img
                src="/src/assets/images/wortnest_study_mascot_1795141261562.jpg"
                alt="안경을 쓴 귀여운 닥스훈트가 독일어 단어장과 프레첼 옆에서 공부하는 일러스트"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="p-8 text-center flex flex-col items-center gap-3 text-[#7A756C]">
                <BookOpen className="w-10 h-10 text-[#4A4E8A]" aria-hidden="true" />
                <p className="text-sm font-medium text-[#2D3250]">WortNest 독일어 학습 노트</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
