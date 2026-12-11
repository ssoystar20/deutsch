import { useEffect, useState } from 'react';
import { AlertCircle, Loader2 } from 'lucide-react';
import { Header } from './components/Header';
import { SearchHero } from './components/SearchHero';
import { InflectionBanner } from './components/InflectionBanner';
import { WordOverviewSection } from './components/WordOverviewSection';
import { InflectionSection } from './components/InflectionSection';
import { RelationsAndFamilySection } from './components/RelationsAndFamilySection';
import { ExamplesSection } from './components/ExamplesSection';
import { QuizSection } from './components/QuizSection';
import { StudyHistoryDrawer } from './components/StudyHistoryDrawer';
import { SavedWordSummary, VocabularyStudyData } from './types/vocabulary';

const STORAGE_KEY = 'wortnest_history_v1';

export default function App() {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [studyData, setStudyData] = useState<VocabularyStudyData | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [history, setHistory] = useState<SavedWordSummary[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedWordSummary[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  const upsertHistory = (data: VocabularyStudyData, searchedFrom: string) => {
    if (!data.isValidGermanWord) return;
    setHistory((prev) => {
      const existing = prev.find(
        (item) => item.lemma.toLowerCase() === data.entry.lemma.toLowerCase()
      );
      const nextItem: SavedWordSummary = {
        lemma: data.entry.lemma,
        article: data.entry.article,
        coreMeaning: data.entry.coreMeaning,
        partOfSpeech: data.entry.partOfSpeech,
        cefrLevel: data.entry.cefrLevel,
        searchedFrom,
        savedAt: Date.now(),
        starred: existing ? existing.starred : false,
        data,
      };
      const remaining = prev.filter(
        (item) => item.lemma.toLowerCase() !== data.entry.lemma.toLowerCase()
      );
      return [nextItem, ...remaining].slice(0, 30);
    });
  };

  const handleSearch = async (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;

    setQuery(trimmed);
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: trimmed }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload?.error || '단어를 분석하는 데 실패했습니다.');
      }

      const data = payload as VocabularyStudyData;
      setStudyData(data);

      if (data.isValidGermanWord) {
        upsertHistory(data, trimmed);
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : '네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleStar = (lemma: string) => {
    setHistory((prev) =>
      prev.map((item) =>
        item.lemma.toLowerCase() === lemma.toLowerCase()
          ? { ...item, starred: !item.starred }
          : item
      )
    );
  };

  const handleSelectHistoryItem = (item: SavedWordSummary) => {
    setError(null);
    setQuery(item.searchedFrom || item.lemma);
    setStudyData(item.data);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentStarred = studyData
    ? Boolean(
        history.find(
          (item) => item.lemma.toLowerCase() === studyData.entry.lemma.toLowerCase()
        )?.starred
      )
    : false;

  const hasValidResult = Boolean(studyData && studyData.isValidGermanWord);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] bg-[radial-gradient(ellipse_at_top,_rgba(255,233,186,0.32),_transparent_60%)] text-[#2D3250]">
      <Header
        hasResult={hasValidResult}
        savedCount={history.length}
        onResetHome={() => {
          setStudyData(null);
          setError(null);
          setQuery('');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenHistory={() => setHistoryOpen(true)}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        <SearchHero
          query={query}
          onQueryChange={setQuery}
          onSearch={handleSearch}
          isLoading={isLoading}
          compact={hasValidResult}
        />

        {/* Loading state */}
        {isLoading && (
          <div
            role="status"
            aria-live="polite"
            className="bg-white border border-[#EFE8DC] rounded-[28px] shadow-[0_8px_28px_-10px_rgba(120,95,70,0.09)] p-10 flex flex-col items-center justify-center text-center gap-3"
          >
            <Loader2 className="w-8 h-8 text-[#4A4E8A] animate-spin" aria-hidden="true" />
            <p className="font-display text-lg font-semibold text-[#2D3250]">
              '{query}'의 이야기를 차곡차곡 모으고 있어요
            </p>
            <p className="text-sm text-[#7A756C]">
              기본형 찾기부터 변화표, 가족 단어, 확인 퀴즈까지 한 페이지에 담아드릴게요.
            </p>
          </div>
        )}

        {/* Error state */}
        {!isLoading && error && (
          <div
            role="alert"
            className="bg-[#FDF0F3] border border-[#F5D2D9] rounded-[28px] p-6 flex items-start gap-3 text-[#8E2A40]"
          >
            <AlertCircle className="w-5 h-5 text-[#B44C63] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p className="font-semibold text-sm sm:text-base">잠시 단어를 불러오지 못했어요</p>
              <p className="text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Invalid non-German input notice */}
        {!isLoading && studyData && !studyData.isValidGermanWord && (
          <div className="bg-[#FFF6E0] border border-[#F5DCB0] rounded-[28px] p-6 space-y-2">
            <h2 className="font-display text-lg font-bold text-[#7A4905]">
              독일어 단어를 한 번 더 확인해 볼까요?
            </h2>
            <p className="text-sm text-[#6B4A1B]">
              {studyData.invalidReason ||
                `'${query}'에 해당하는 독일어 단어를 찾지 못했어요. 철자를 살피거나 다른 독일어 단어를 입력해 보세요.`}
            </p>
          </div>
        )}

        {/* Full Single-Page Learning Sheet */}
        {!isLoading && studyData && studyData.isValidGermanWord && (
          <div className="space-y-6">
            <InflectionBanner
              analysis={studyData.inflectionAnalysis}
              article={studyData.entry.article}
            />

            <WordOverviewSection
              entry={studyData.entry}
              isStarred={currentStarred}
              onToggleStar={() => handleToggleStar(studyData.entry.lemma)}
            />

            <InflectionSection
              inflections={studyData.inflections}
              lemma={studyData.entry.lemma}
            />

            <RelationsAndFamilySection
              synonyms={studyData.synonyms}
              antonyms={studyData.antonyms}
              wordFamily={studyData.wordFamily}
              onSelectWord={(word) => handleSearch(word)}
            />

            <ExamplesSection examples={studyData.examples} />

            <QuizSection quizzes={studyData.quizzes} lemma={studyData.entry.lemma} />
          </div>
        )}
      </main>

      <footer className="border-t border-[#EFE8DC] bg-white/70 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#7A756C]">
          <span>WortNest · 독일어 활용형 자동 인식 단어 학습장</span>
          <span>기본형, 변화표, 연관 어휘, 예문과 퀴즈를 포근한 한 페이지에서</span>
        </div>
      </footer>

      <StudyHistoryDrawer
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        items={history}
        onSelectItem={handleSelectHistoryItem}
        onToggleStar={handleToggleStar}
        onClearHistory={() => setHistory([])}
      />
    </div>
  );
}
