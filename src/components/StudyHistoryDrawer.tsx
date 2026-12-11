import { useState } from 'react';
import { Bookmark, Trash2, X } from 'lucide-react';
import { SavedWordSummary } from '../types/vocabulary';

interface StudyHistoryDrawerProps {
  open: boolean;
  onClose: () => void;
  items: SavedWordSummary[];
  onSelectItem: (item: SavedWordSummary) => void;
  onToggleStar: (lemma: string) => void;
  onClearHistory: () => void;
}

export function StudyHistoryDrawer({
  open,
  onClose,
  items,
  onSelectItem,
  onToggleStar,
  onClearHistory,
}: StudyHistoryDrawerProps) {
  const [filter, setFilter] = useState<'all' | 'starred'>('all');

  if (!open) {
    return null;
  }

  const filtered = filter === 'starred' ? items.filter((i) => i.starred) : items;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2D3250]/25 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="내 독일어 단어장"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-md bg-[#FDFBF7] h-full border-l border-[#EFE8DC] flex flex-col shadow-2xl">
        <div className="px-6 py-5 border-b border-[#EFE8DC] bg-white flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#2D3250]">내 단어장</h2>
            <p className="text-xs text-[#7A756C] mt-0.5">
              찾아본 단어와 소중히 보관한 단어를 다시 펼쳐볼 수 있어요.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="단어장 닫기"
            className="w-9 h-9 flex items-center justify-center rounded-2xl text-[#7A756C] hover:text-[#2D3250] hover:bg-[#FAF6EE] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Segmented filter tabs */}
        <div className="px-6 py-3 border-b border-[#EFE8DC] bg-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-[#FAF6EE] border border-[#EFE6D5] rounded-2xl">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-[#4A4E8A] shadow-xs'
                  : 'text-[#7A756C] hover:text-[#2D3250]'
              }`}
            >
              전체 기록 ({items.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('starred')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'starred'
                  ? 'bg-white text-[#4A4E8A] shadow-xs'
                  : 'text-[#7A756C] hover:text-[#2D3250]'
              }`}
            >
              보관한 단어 ({items.filter((i) => i.starred).length})
            </button>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex items-center gap-1 text-xs text-[#7A756C] hover:text-[#B44C63] transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>비우기</span>
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-sm text-[#7A756C] space-y-2">
              <p className="font-medium text-[#2D3250]">
                {filter === 'starred'
                  ? '아직 보관한 중요 단어가 없어요.'
                  : '아직 학습 기록이 없어요.'}
              </p>
              <p className="text-xs">
                단어를 검색하면 이곳에 학습 발자취가 차곡차곡 쌓여요.
              </p>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {filtered.map((item) => {
                const title = item.article ? `${item.article} ${item.lemma}` : item.lemma;
                return (
                  <li
                    key={item.lemma}
                    className="bg-white border border-[#EFE8DC] rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onSelectItem(item);
                        onClose();
                      }}
                      className="text-left flex-1 min-w-0 group cursor-pointer"
                    >
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-lg font-bold text-[#4A4E8A] group-hover:text-[#C26D18] transition-colors truncate">
                          {title}
                        </span>
                        <span className="text-xs font-mono text-[#8C8980] shrink-0">
                          {item.cefrLevel}
                        </span>
                      </div>
                      <p className="text-sm text-[#2D3250] truncate">{item.coreMeaning}</p>
                      {item.searchedFrom &&
                        item.searchedFrom.toLowerCase() !== item.lemma.toLowerCase() && (
                          <p className="text-xs text-[#C26D18] mt-0.5">
                            검색어 '{item.searchedFrom}'에서 인식됨
                          </p>
                        )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleStar(item.lemma)}
                      aria-label={item.starred ? '보관 해제' : '중요 단어 보관'}
                      className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-[#FAF6EE] transition-colors shrink-0 cursor-pointer"
                    >
                      <Bookmark
                        className={`w-4 h-4 ${
                          item.starred ? 'fill-[#E59A38] text-[#C26D18]' : 'text-[#A8A39A]'
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
