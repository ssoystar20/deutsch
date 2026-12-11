import { ArrowUpRight } from 'lucide-react';
import { RelatedWord, WordFamilyItem } from '../types/vocabulary';

interface RelationsAndFamilySectionProps {
  synonyms: RelatedWord[];
  antonyms: RelatedWord[];
  wordFamily: WordFamilyItem[];
  onSelectWord: (word: string) => void;
}

export function RelationsAndFamilySection({
  synonyms,
  antonyms,
  wordFamily,
  onSelectWord,
}: RelationsAndFamilySectionProps) {
  return (
    <section
      id="relations"
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch scroll-mt-20"
    >
      {/* Synonyms & Antonyms */}
      <div className="lg:col-span-6 bg-white border border-[#EFE8DC] rounded-[28px] shadow-[0_8px_28px_-10px_rgba(120,95,70,0.09)] p-6 sm:p-8 flex flex-col justify-between space-y-6">
        <div className="space-y-6">
          <div className="pb-4 border-b border-[#F2ECE1]">
            <h2 className="font-display text-2xl font-bold text-[#2D3250]">유의어 · 반의어</h2>
            <p className="mt-1 text-sm text-[#5C6078]">
              단어를 누르면 해당 단어의 학습 페이지로 바로 이동해요.
            </p>
          </div>

          {/* Synonyms */}
          <div>
            <h3 className="text-xs font-semibold text-[#2D7A5E] mb-3">
              비슷한 뜻을 가진 말 (Synonyme)
            </h3>
            {synonyms.length > 0 ? (
              <ul className="divide-y divide-[#F2ECE1]">
                {synonyms.map((item) => (
                  <li key={item.word} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-0.5">
                        <button
                          type="button"
                          onClick={() => onSelectWord(item.word)}
                          className="inline-flex items-center gap-1 font-display text-lg font-bold text-[#4A4E8A] hover:text-[#C26D18] transition-colors cursor-pointer"
                        >
                          <span>{item.word}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <p className="text-sm font-medium text-[#2D3250]">{item.meaning}</p>
                        <p className="text-xs text-[#7A756C] leading-relaxed">{item.nuanceDiff}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#7A756C]">직접 대응되는 주요 유의어가 적습니다.</p>
            )}
          </div>

          {/* Antonyms */}
          <div className="pt-4 border-t border-[#F2ECE1]">
            <h3 className="text-xs font-semibold text-[#B44C63] mb-3">
              반대 뜻을 가진 말 (Antonyme)
            </h3>
            {antonyms.length > 0 ? (
              <ul className="divide-y divide-[#F2ECE1]">
                {antonyms.map((item) => (
                  <li key={item.word} className="py-3 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => onSelectWord(item.word)}
                      className="inline-flex items-center gap-1 font-display text-lg font-bold text-[#4A4E8A] hover:text-[#C26D18] transition-colors cursor-pointer"
                    >
                      <span>{item.word}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <p className="text-sm font-medium text-[#2D3250]">{item.meaning}</p>
                    <p className="text-xs text-[#7A756C] leading-relaxed">{item.nuanceDiff}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#7A756C]">명확한 단일 반의어가 없는 표현입니다.</p>
            )}
          </div>
        </div>
      </div>

      {/* Word Family / Other Parts of Speech */}
      <div className="lg:col-span-6 bg-white border border-[#EFE8DC] rounded-[28px] shadow-[0_8px_28px_-10px_rgba(120,95,70,0.09)] p-6 sm:p-8 flex flex-col">
        <div className="pb-4 border-b border-[#F2ECE1]">
          <h2 className="font-display text-2xl font-bold text-[#2D3250]">다른 품사 · 가족 단어</h2>
          <p className="mt-1 text-sm text-[#5C6078]">
            명사형, 형용사형, 관련 합성어를 함께 익히면 어휘가 풍성해져요.
          </p>
        </div>

        <ul className="mt-4 divide-y divide-[#F2ECE1] flex-1">
          {wordFamily.map((item) => {
            const fullWord = item.article ? `${item.article} ${item.word}` : item.word;
            return (
              <li key={`${item.partOfSpeech}-${item.word}`} className="py-3.5 first:pt-1 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectWord(item.word)}
                    className="inline-flex items-center gap-1 font-display text-lg font-bold text-[#4A4E8A] hover:text-[#C26D18] transition-colors cursor-pointer"
                  >
                    <span>{fullWord}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="text-xs font-medium text-[#7A756C]">{item.partOfSpeech}</span>
                </div>
                <p className="mt-0.5 text-sm font-medium text-[#2D3250]">{item.meaning}</p>
                {item.exampleShort && (
                  <p className="mt-1 text-xs text-[#7A756C] font-mono">{item.exampleShort}</p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
