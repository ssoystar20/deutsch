import { Bookmark, Volume2 } from 'lucide-react';
import { WordEntry } from '../types/vocabulary';
import { speakGerman } from '../utils/speech';

interface WordOverviewSectionProps {
  entry: WordEntry;
  isStarred: boolean;
  onToggleStar: () => void;
}

function getArticleLabel(article: string): { text: string; colorClass: string } | null {
  const lower = article.trim().toLowerCase();
  if (lower === 'der') {
    return { text: 'der · 남성', colorClass: 'text-[#2D6A9F]' };
  }
  if (lower === 'die') {
    return { text: 'die · 여성', colorClass: 'text-[#B44C63]' };
  }
  if (lower === 'das') {
    return { text: 'das · 중성', colorClass: 'text-[#2D7A5E]' };
  }
  return null;
}

export function WordOverviewSection({
  entry,
  isStarred,
  onToggleStar,
}: WordOverviewSectionProps) {
  const articleMeta = entry.article ? getArticleLabel(entry.article) : null;
  const speakTarget = entry.article ? `${entry.article} ${entry.lemma}` : entry.lemma;

  return (
    <section
      id="overview"
      className="bg-white border border-[#EFE8DC] rounded-[28px] shadow-[0_8px_28px_-10px_rgba(120,95,70,0.09)] p-6 sm:p-8 scroll-mt-20"
    >
      {/* Top unboxed metadata row */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#F2ECE1]">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#7A756C]">
          <span className="font-semibold text-[#4A4E8A]">{entry.partOfSpeech}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono">CEFR {entry.cefrLevel}</span>
          {articleMeta && (
            <>
              <span aria-hidden="true">·</span>
              <span className={`font-semibold ${articleMeta.colorClass}`}>{articleMeta.text}</span>
            </>
          )}
          {entry.pluralForm && (
            <>
              <span aria-hidden="true">·</span>
              <span>복수형: {entry.pluralForm}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => speakGerman(speakTarget)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#4A4E8A] bg-[#FAF6EE] hover:bg-[#FFF0CC] border border-[#EFE6D5] rounded-2xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" aria-hidden="true" />
            <span>발음 듣기</span>
          </button>

          <button
            type="button"
            onClick={onToggleStar}
            aria-pressed={isStarred}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-2xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isStarred
                ? 'bg-[#FFF3D6] text-[#8A500A] border-[#F2CE82]'
                : 'bg-[#FAF6EE] text-[#5C6078] border-[#EFE6D5] hover:bg-[#F3EDE2]'
            }`}
          >
            <Bookmark
              className={`w-4 h-4 ${isStarred ? 'fill-[#E59A38] text-[#B86E14]' : ''}`}
              aria-hidden="true"
            />
            <span>{isStarred ? '단어장에 보관됨' : '중요 단어 보관'}</span>
          </button>
        </div>
      </div>

      {/* Main lemma & core meaning */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-3">
          <div className="flex flex-wrap items-baseline gap-3">
            {entry.article && (
              <span
                className={`font-display text-2xl sm:text-3xl font-semibold ${
                  articleMeta?.colorClass ?? 'text-[#5C6078]'
                }`}
              >
                {entry.article}
              </span>
            )}
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#2D3250] tracking-tight">
              {entry.lemma}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm text-[#7A756C]">
            <span className="font-mono">{entry.ipa}</span>
            <span aria-hidden="true">·</span>
            <span>소리 내어 읽기 [{entry.pronunciationKo}]</span>
          </div>

          <p className="pt-2 text-xl sm:text-2xl font-bold text-[#4A4E8A] leading-snug">
            {entry.coreMeaning}
          </p>

          <div className="pt-3">
            <div className="bg-[#F1F9F4] border border-[#CFE9DA] rounded-2xl p-4.5">
              <p className="text-xs font-semibold text-[#1F543E] mb-1">
                기억이 쏙쏙 · 학습 팁 (Lern-Tipp)
              </p>
              <p className="text-sm text-[#2A4D3E] leading-relaxed">{entry.memoryTip}</p>
            </div>
          </div>
        </div>

        {/* Detailed meanings without nested cards */}
        <div className="lg:col-span-7 lg:pl-8 lg:border-l border-[#F2ECE1]">
          <h3 className="text-sm font-semibold text-[#7A756C] mb-4">세부 의미 및 쓰임</h3>
          <ol className="divide-y divide-[#F2ECE1]">
            {entry.detailedMeanings.map((item, idx) => (
              <li key={idx} className={idx === 0 ? 'pb-4' : 'py-4 last:pb-0'}>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold text-[#C26D18] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <div className="space-y-1 flex-1">
                    <p className="text-base font-semibold text-[#2D3250]">{item.meaning}</p>
                    <p className="text-sm text-[#5C6078] leading-relaxed">{item.nuance}</p>
                    {item.context && (
                      <p className="text-xs text-[#7A756C] pt-0.5">함께 쓰기: {item.context}</p>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
