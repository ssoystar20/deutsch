import { ArrowRight, Volume2 } from 'lucide-react';
import { InflectionAnalysis } from '../types/vocabulary';
import { speakGerman } from '../utils/speech';

interface InflectionBannerProps {
  analysis: InflectionAnalysis;
  article: string;
}

export function InflectionBanner({ analysis, article }: InflectionBannerProps) {
  const fullBase = article ? `${article} ${analysis.baseForm}` : analysis.baseForm;

  if (!analysis.isInflected) {
    return (
      <div className="bg-[#FAF6EE] border border-[#EFE6D5] rounded-2xl px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-[#4A4E69]">
          <span className="font-display font-bold text-[#4A4E8A]">{analysis.searchedForm}</span>
          <span className="mx-2 text-[#B8B2A6]">·</span>
          <span>{analysis.recognitionExplanation}</span>
        </div>
        <span className="text-xs font-mono text-[#7A756C] whitespace-nowrap">
          {analysis.grammaticalTag}
        </span>
      </div>
    );
  }

  return (
    <section
      aria-label="활용형 인식 결과"
      className="bg-[#FFF6E0] border border-[#F5DCB0] rounded-[28px] p-6 sm:p-7 shadow-[0_6px_20px_-8px_rgba(217,119,6,0.12)]"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#9A5B13]">
            <span>활용형을 바로 알아봤어요</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{analysis.grammaticalTag}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => speakGerman(analysis.searchedForm)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white border border-[#F2D49B] rounded-2xl text-base font-display font-bold text-[#2D3250] hover:border-[#E5A93B] transition-colors cursor-pointer"
              title="검색한 활용형 발음 듣기"
            >
              <span>{analysis.searchedForm}</span>
              <Volume2 className="w-4 h-4 text-[#C26D18]" aria-hidden="true" />
            </button>

            <ArrowRight className="w-4 h-4 text-[#C26D18] shrink-0" aria-hidden="true" />

            <button
              type="button"
              onClick={() => speakGerman(fullBase)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#4A4E8A] text-white rounded-2xl text-base font-display font-bold hover:bg-[#3B3F75] transition-colors cursor-pointer"
              title="기본형 발음 듣기"
            >
              <span>기본형: {fullBase}</span>
              <Volume2 className="w-4 h-4 text-[#FFE6A7]" aria-hidden="true" />
            </button>
          </div>

          <p className="text-sm sm:text-base text-[#3F3A32] leading-relaxed pt-0.5">
            {analysis.recognitionExplanation}
          </p>
        </div>

        <div className="shrink-0 bg-white/90 border border-[#F2D49B] rounded-2xl px-4 py-3 text-left md:text-right">
          <p className="text-xs text-[#8C7A65]">찾아낸 형태</p>
          <p className="text-sm font-semibold text-[#4A4E8A] mt-0.5 font-mono">
            {analysis.matchedPersonOrCase}
          </p>
        </div>
      </div>
    </section>
  );
}
