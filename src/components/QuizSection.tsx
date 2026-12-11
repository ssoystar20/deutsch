import { useEffect, useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QuizQuestion } from '../types/vocabulary';

interface QuizSectionProps {
  quizzes: QuizQuestion[];
  lemma: string;
}

export function QuizSection({ quizzes, lemma }: QuizSectionProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [trophyImgError, setTrophyImgError] = useState(false);

  useEffect(() => {
    setAnswers({});
  }, [lemma, quizzes]);

  const answeredCount = Object.keys(answers).length;
  const totalCount = quizzes.length;
  const correctCount = quizzes.reduce((acc, q, idx) => {
    return answers[idx] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const isCompleted = totalCount > 0 && answeredCount === totalCount;

  const handleSelectOption = (questionIndex: number, optionIndex: number) => {
    if (answers[questionIndex] !== undefined) {
      return;
    }
    setAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }));
  };

  const handleReset = () => {
    setAnswers({});
  };

  return (
    <section
      id="quiz"
      className="bg-white border border-[#EFE8DC] rounded-[28px] shadow-[0_8px_28px_-10px_rgba(120,95,70,0.09)] p-6 sm:p-8 scroll-mt-20"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[#F2ECE1]">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#2D3250]">가볍게 푸는 확인 퀴즈</h2>
          <p className="mt-1 text-sm text-[#5C6078]">
            방금 익힌 <span className="font-semibold text-[#4A4E8A]">{lemma}</span>의 뜻과
            변화형을 3문제로 다져봐요.
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <span className="font-mono text-[#7A756C] tabular-nums">
            진행: {answeredCount} / {totalCount}
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#4A4E8A] bg-[#FAF6EE] hover:bg-[#FFF0CC] border border-[#EFE6D5] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>다시 풀기</span>
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 space-y-8">
        {quizzes.map((q, qIdx) => {
          const selected = answers[qIdx];
          const hasAnswered = selected !== undefined;
          const isCorrect = selected === q.correctIndex;

          return (
            <div
              key={q.id || qIdx}
              className="pb-7 border-b border-[#F2ECE1] last:border-b-0 last:pb-0"
            >
              <div className="flex items-center gap-2 text-xs text-[#7A756C] mb-2">
                <span className="font-mono font-semibold text-[#C26D18] tabular-nums">
                  문제 0{qIdx + 1}
                </span>
                <span aria-hidden="true">·</span>
                <span>{q.typeLabel}</span>
              </div>

              <h3 className="text-base sm:text-lg font-semibold text-[#2D3250]">{q.question}</h3>

              {q.germanPrompt && (
                <p className="mt-2.5 px-4 py-3 bg-[#FAF6EE] border border-[#EFE6D5] rounded-2xl font-display text-lg font-medium text-[#4A4E8A]">
                  {q.germanPrompt}
                </p>
              )}

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q.options.map((opt, optIdx) => {
                  const isThisSelected = selected === optIdx;
                  const isThisCorrect = optIdx === q.correctIndex;

                  let btnStyle =
                    'bg-[#FAF6EE] hover:bg-[#FFF3D6] border-[#EFE6D5] hover:border-[#F2CE82] text-[#2D3250]';

                  if (hasAnswered) {
                    if (isThisCorrect) {
                      btnStyle =
                        'bg-[#EDF8F2] border-[#9AD5B4] text-[#1A4D38] font-semibold';
                    } else if (isThisSelected && !isThisCorrect) {
                      btnStyle = 'bg-[#FDF0F3] border-[#F0B9C6] text-[#8E2A40]';
                    } else {
                      btnStyle = 'bg-[#FAF8F4] border-[#EFEAE1] text-[#A8A39A]';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(qIdx, optIdx)}
                      className={`text-left px-4 py-3.5 border rounded-2xl text-sm sm:text-base transition-colors flex items-center justify-between gap-2 ${
                        hasAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${btnStyle}`}
                    >
                      <span>
                        <span className="font-mono text-xs text-[#8C8980] mr-2.5 tabular-nums">
                          {optIdx + 1}.
                        </span>
                        {opt}
                      </span>
                      {hasAnswered && isThisCorrect && (
                        <CheckCircle2
                          className="w-4 h-4 text-[#2D7A5E] shrink-0"
                          aria-label="정답"
                        />
                      )}
                      {hasAnswered && isThisSelected && !isThisCorrect && (
                        <XCircle className="w-4 h-4 text-[#B44C63] shrink-0" aria-label="오답" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div
                  className={`mt-3 px-4 py-3.5 rounded-2xl border text-sm leading-relaxed ${
                    isCorrect
                      ? 'bg-[#EDF8F2] border-[#CFE9DA] text-[#1F543E]'
                      : 'bg-[#FDF0F3] border-[#F5D2D9] text-[#8E2A40]'
                  }`}
                >
                  <span className="font-semibold mr-2">
                    {isCorrect ? '정답이에요!' : '아쉬워요!'}
                  </span>
                  <span>{q.explanation}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Completion summary card */}
      {isCompleted && (
        <div className="mt-8 bg-[#FAF6EE] border border-[#EFE6D5] rounded-3xl p-6 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-2xl overflow-hidden border border-[#EFE6D5] bg-white shrink-0 flex items-center justify-center">
            {!trophyImgError ? (
              <img
                src="/src/assets/images/wortnest_quiz_trophy_1795141262075.jpg"
                alt="단어장에서 자라난 새싹과 금빛 리본 일러스트"
                referrerPolicy="no-referrer"
                onError={() => setTrophyImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <Award className="w-10 h-10 text-[#D97706]" aria-hidden="true" />
            )}
          </div>

          <div className="flex-1 text-center sm:text-left">
            <p className="text-xs font-semibold text-[#C26D18]">오늘의 확인 퀴즈 완료</p>
            <h3 className="font-display text-xl font-bold text-[#2D3250] mt-0.5 tabular-nums">
              {totalCount}문제 중 {correctCount}문제를 맞혔어요!
            </h3>
            <p className="mt-1 text-sm text-[#5C6078]">
              {correctCount === totalCount
                ? `멋져요! '${lemma}'의 활용과 쓰임이 머릿속에 쏙 들어왔네요.`
                : '해설을 가볍게 읽어보고 다시 도전하면 금방 익숙해질 거예요.'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="px-5 py-2.5 bg-[#4A4E8A] hover:bg-[#3B3F75] text-white text-sm font-semibold rounded-2xl shadow-[0_4px_14px_-4px_rgba(74,78,138,0.35)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            처음부터 다시 풀기
          </button>
        </div>
      )}
    </section>
  );
}
