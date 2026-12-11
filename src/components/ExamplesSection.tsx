import { Volume2 } from 'lucide-react';
import { ExampleSentence } from '../types/vocabulary';
import { speakGerman } from '../utils/speech';

interface ExamplesSectionProps {
  examples: ExampleSentence[];
}

function renderHighlightedGerman(sentence: string, highlight: string) {
  if (!highlight.trim()) {
    return sentence;
  }
  const escaped = highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = sentence.split(regex);
  return parts.map((part, idx) =>
    part.toLowerCase() === highlight.toLowerCase() ? (
      <strong
        key={idx}
        className="font-bold text-[#8A4B08] bg-[#FFEBB5]/75 px-1.5 py-0.5 rounded-lg"
      >
        {part}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

export function ExamplesSection({ examples }: ExamplesSectionProps) {
  return (
    <section
      id="examples"
      className="bg-white border border-[#EFE8DC] rounded-[28px] shadow-[0_8px_28px_-10px_rgba(120,95,70,0.09)] p-6 sm:p-8 scroll-mt-20"
    >
      <div className="pb-5 border-b border-[#F2ECE1]">
        <h2 className="font-display text-2xl font-bold text-[#2D3250]">실전 예문</h2>
        <p className="mt-1 text-sm text-[#5C6078]">
          문장 속에서 단어가 살아 움직이는 모습을 소리와 함께 확인해 보세요.
        </p>
      </div>

      <div className="mt-4 divide-y divide-[#F2ECE1]">
        {examples.map((ex, idx) => (
          <article
            key={idx}
            className="py-5 first:pt-2 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2 text-xs text-[#7A756C]">
                <span className="font-mono font-semibold text-[#C26D18] tabular-nums">
                  0{idx + 1}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{ex.level}</span>
              </div>

              <p className="text-lg sm:text-xl font-medium text-[#2D3250] leading-relaxed">
                {renderHighlightedGerman(ex.german, ex.highlightWord)}
              </p>

              <p className="text-sm sm:text-base text-[#5C6078]">{ex.korean}</p>

              {ex.grammarNote && (
                <p className="text-xs text-[#7A756C] pt-1">문법 포인트: {ex.grammarNote}</p>
              )}
            </div>

            <button
              type="button"
              onClick={() => speakGerman(ex.german)}
              className="self-start inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#4A4E8A] bg-[#FAF6EE] hover:bg-[#FFF0CC] border border-[#EFE6D5] rounded-2xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="예문 발음 듣기"
            >
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>듣기</span>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
