import { Volume2 } from 'lucide-react';
import { Inflections } from '../types/vocabulary';
import { speakGerman } from '../utils/speech';

interface InflectionSectionProps {
  inflections: Inflections;
  lemma: string;
}

export function InflectionSection({ inflections, lemma }: InflectionSectionProps) {
  const { kind, summaryNote, verbDetails, nounDeclension, adjectiveComparison } = inflections;

  return (
    <section
      id="inflections"
      className="bg-white border border-[#EFE8DC] rounded-[28px] shadow-[0_8px_28px_-10px_rgba(120,95,70,0.09)] p-6 sm:p-8 scroll-mt-20"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 border-b border-[#F2ECE1]">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#2D3250]">활용 및 어형 변화</h2>
          <p className="mt-1 text-sm text-[#5C6078]">{summaryNote}</p>
        </div>
        {kind === 'verb' && verbDetails && (
          <span className="text-xs font-medium text-[#7A756C] whitespace-nowrap">
            {verbDetails.verbType}
          </span>
        )}
      </div>

      {/* Verb Conjugation */}
      {kind === 'verb' && verbDetails && (
        <div className="mt-6 space-y-6">
          {/* Principal parts summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => speakGerman(lemma)}
              className="text-left bg-[#FAF6EE] hover:bg-[#FFF3D6] border border-[#EFE6D5] rounded-2xl p-4 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between text-xs text-[#7A756C]">
                <span>기본형 (Infinitiv)</span>
                <Volume2 className="w-3.5 h-3.5 text-[#8C8980]" aria-hidden="true" />
              </div>
              <p className="mt-1 font-display text-lg font-bold text-[#4A4E8A]">{lemma}</p>
            </button>

            <button
              type="button"
              onClick={() => speakGerman(verbDetails.praeteritum3rd)}
              className="text-left bg-[#FAF6EE] hover:bg-[#FFF3D6] border border-[#EFE6D5] rounded-2xl p-4 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between text-xs text-[#7A756C]">
                <span>과거형 3인칭 (Präteritum)</span>
                <Volume2 className="w-3.5 h-3.5 text-[#8C8980]" aria-hidden="true" />
              </div>
              <p className="mt-1 font-display text-lg font-bold text-[#4A4E8A]">
                {verbDetails.praeteritum3rd}
              </p>
            </button>

            <button
              type="button"
              onClick={() => speakGerman(`${verbDetails.auxiliaryVerb} ${verbDetails.partizipII}`)}
              className="text-left bg-[#FAF6EE] hover:bg-[#FFF3D6] border border-[#EFE6D5] rounded-2xl p-4 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between text-xs text-[#7A756C]">
                <span>현재완료 (Perfekt · {verbDetails.auxiliaryVerb})</span>
                <Volume2 className="w-3.5 h-3.5 text-[#8C8980]" aria-hidden="true" />
              </div>
              <p className="mt-1 font-display text-lg font-bold text-[#4A4E8A]">
                {verbDetails.auxiliaryVerb} · {verbDetails.partizipII}
              </p>
            </button>
          </div>

          {/* 6-person conjugation table */}
          <div className="overflow-x-auto border border-[#EFE6D5] rounded-2xl">
            <table className="w-full text-left border-collapse min-w-[560px]">
              <thead>
                <tr className="bg-[#FAF6EE] border-b border-[#EFE6D5] text-xs font-semibold text-[#5C6078]">
                  <th className="py-3.5 px-4">인칭 대명사</th>
                  <th className="py-3.5 px-4">현재 (Präsens)</th>
                  <th className="py-3.5 px-4">과거 (Präteritum)</th>
                  <th className="py-3.5 px-4">현재완료 (Perfekt)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2ECE1] text-sm">
                {verbDetails.conjugationTable.map((row) => {
                  const rowBg = row.isMatched
                    ? 'bg-[#FFF5DC]/90'
                    : 'bg-white hover:bg-[#FAF6EE]/60';
                  const pronounClean = row.pronoun.split('/')[0].trim();
                  return (
                    <tr key={row.pronoun} className={`${rowBg} transition-colors`}>
                      <td className="py-3.5 px-4 font-medium text-[#4A4E69] whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span>{row.pronoun}</span>
                          {row.isMatched && (
                            <span className="text-xs font-semibold text-[#A45C10]">
                              · 검색한 형태
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          onClick={() => speakGerman(`${pronounClean} ${row.praesens}`)}
                          className={`text-left hover:underline underline-offset-4 cursor-pointer ${
                            row.isMatched
                              ? 'font-display font-bold text-[#8A4B08]'
                              : 'font-display font-semibold text-[#4A4E8A]'
                          }`}
                          title="발음 듣기"
                        >
                          {row.praesens}
                        </button>
                      </td>
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          onClick={() => speakGerman(`${pronounClean} ${row.praeteritum}`)}
                          className="text-left text-[#2D3250] hover:text-[#4A4E8A] hover:underline underline-offset-4 cursor-pointer"
                          title="발음 듣기"
                        >
                          {row.praeteritum}
                        </button>
                      </td>
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          onClick={() => speakGerman(`${pronounClean} ${row.perfekt}`)}
                          className="text-left text-[#5C6078] hover:text-[#4A4E8A] hover:underline underline-offset-4 cursor-pointer"
                          title="발음 듣기"
                        >
                          {row.perfekt}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Imperativ */}
          {verbDetails.imperativ && verbDetails.imperativ.length > 0 && (
            <div className="pt-1">
              <p className="text-xs font-semibold text-[#7A756C] mb-2.5">명령형 (Imperativ)</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {verbDetails.imperativ.map((imp) => (
                  <button
                    key={imp.label}
                    type="button"
                    onClick={() => speakGerman(imp.form)}
                    className="flex items-center justify-between px-4 py-3 bg-[#FAF6EE] hover:bg-[#FFF3D6] border border-[#EFE6D5] rounded-2xl text-sm transition-colors cursor-pointer"
                  >
                    <span className="text-xs text-[#7A756C]">{imp.label}</span>
                    <span className="font-display font-semibold text-[#4A4E8A]">{imp.form}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Noun Declension */}
      {kind === 'noun' && nounDeclension && (
        <div className="mt-6 overflow-x-auto border border-[#EFE6D5] rounded-2xl">
          <table className="w-full text-left border-collapse min-w-[460px]">
            <thead>
              <tr className="bg-[#FAF6EE] border-b border-[#EFE6D5] text-xs font-semibold text-[#5C6078]">
                <th className="py-3.5 px-4">격 (Kasus)</th>
                <th className="py-3.5 px-4">단수 (Singular)</th>
                <th className="py-3.5 px-4">복수 (Plural)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2ECE1] text-sm">
              {(
                [
                  ['Nominativ (1격 · 주격)', 'nominativ'],
                  ['Genitiv (2격 · 소유격)', 'genitiv'],
                  ['Dativ (3격 · 여격)', 'dativ'],
                  ['Akkusativ (4격 · 목적격)', 'akkusativ'],
                ] as const
              ).map(([label, key]) => (
                <tr key={key} className="bg-white hover:bg-[#FAF6EE]/60 transition-colors">
                  <td className="py-3.5 px-4 font-medium text-[#5C6078]">{label}</td>
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => speakGerman(nounDeclension.singular[key])}
                      className="font-display font-semibold text-[#4A4E8A] hover:underline underline-offset-4 cursor-pointer"
                    >
                      {nounDeclension.singular[key]}
                    </button>
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => speakGerman(nounDeclension.plural[key])}
                      className="font-display font-semibold text-[#2D3250] hover:text-[#4A4E8A] hover:underline underline-offset-4 cursor-pointer"
                    >
                      {nounDeclension.plural[key]}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Adjective Comparison */}
      {kind === 'adjective' && adjectiveComparison && (
        <div className="mt-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => speakGerman(adjectiveComparison.positiv)}
              className="text-left bg-[#FAF6EE] hover:bg-[#FFF3D6] border border-[#EFE6D5] rounded-2xl p-4 transition-colors cursor-pointer"
            >
              <span className="text-xs text-[#7A756C]">원급 (Positiv)</span>
              <p className="mt-1 font-display text-xl font-bold text-[#4A4E8A]">
                {adjectiveComparison.positiv}
              </p>
            </button>
            <button
              type="button"
              onClick={() => speakGerman(adjectiveComparison.komparativ)}
              className="text-left bg-[#FAF6EE] hover:bg-[#FFF3D6] border border-[#EFE6D5] rounded-2xl p-4 transition-colors cursor-pointer"
            >
              <span className="text-xs text-[#7A756C]">비교급 (Komparativ)</span>
              <p className="mt-1 font-display text-xl font-bold text-[#4A4E8A]">
                {adjectiveComparison.komparativ}
              </p>
            </button>
            <button
              type="button"
              onClick={() => speakGerman(adjectiveComparison.superlativ)}
              className="text-left bg-[#FAF6EE] hover:bg-[#FFF3D6] border border-[#EFE6D5] rounded-2xl p-4 transition-colors cursor-pointer"
            >
              <span className="text-xs text-[#7A756C]">최상급 (Superlativ)</span>
              <p className="mt-1 font-display text-xl font-bold text-[#4A4E8A]">
                {adjectiveComparison.superlativ}
              </p>
            </button>
          </div>
          {adjectiveComparison.declensionNote && (
            <p className="text-sm text-[#5C6078] bg-[#FAF6EE] border border-[#EFE6D5] rounded-2xl px-4 py-3">
              {adjectiveComparison.declensionNote}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
