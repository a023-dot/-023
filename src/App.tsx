import React, {useEffect, useState} from 'react';
import {CheckCircle2, Type, X} from 'lucide-react';
import {MATH_UNITS, TrackId} from './data/curriculum';
import {OverviewSection} from './components/OverviewSection';
import {UnitWorkspace} from './components/UnitWorkspace';

const STORAGE_COMPLETED_KEY = 'eng_math_completed_units_v1';
const STORAGE_LARGE_TEXT_KEY = 'eng_math_large_text_v1';

export default function App() {
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);
  const [trackFilter, setTrackFilter] = useState<TrackId | 'all'>('all');
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_COMPLETED_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [largeText, setLargeText] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_LARGE_TEXT_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [progressModalOpen, setProgressModalOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LARGE_TEXT_KEY, String(largeText));
    } catch {
      // Ignore storage errors
    }
  }, [largeText]);

  const activeUnit = selectedUnitId
    ? MATH_UNITS.find((u) => u.id === selectedUnitId) ?? null
    : null;

  const handleSelectUnit = (unitId: string) => {
    setSelectedUnitId(unitId);
    setProgressModalOpen(false);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleNavTrack = (track: TrackId | 'all') => {
    setTrackFilter(track);
    setSelectedUnitId(null);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleToggleComplete = (unitId: string) => {
    setCompletedIds((prev) =>
      prev.includes(unitId) ? prev.filter((id) => id !== unitId) : [...prev, unitId],
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar: Strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => handleNavTrack('all')}
            className="text-lg font-bold tracking-tight text-slate-900 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
          >
            공대생의 수학노트
          </button>

          {/* Zone 2: 5 concise single-line text links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <button
              type="button"
              onClick={() => handleNavTrack('all')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                !activeUnit && trackFilter === 'all' ? 'text-blue-700 underline' : ''
              }`}
            >
              전체 보기
            </button>
            <button
              type="button"
              onClick={() => handleNavTrack('math1')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                (!activeUnit && trackFilter === 'math1') || activeUnit?.track === 'math1'
                  ? 'text-blue-700 underline'
                  : ''
              }`}
            >
              수학 I
            </button>
            <button
              type="button"
              onClick={() => handleNavTrack('math2')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                (!activeUnit && trackFilter === 'math2') || activeUnit?.track === 'math2'
                  ? 'text-blue-700 underline'
                  : ''
              }`}
            >
              수학 II
            </button>
            <button
              type="button"
              onClick={() => handleNavTrack('calculus')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                (!activeUnit && trackFilter === 'calculus') || activeUnit?.track === 'calculus'
                  ? 'text-blue-700 underline'
                  : ''
              }`}
            >
              미적분 (고3)
            </button>
            <button
              type="button"
              onClick={() => handleNavTrack('geometry')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                (!activeUnit && trackFilter === 'geometry') || activeUnit?.track === 'geometry'
                  ? 'text-blue-700 underline'
                  : ''
              }`}
            >
              기하 (고3)
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setProgressModalOpen(true)}
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              학습 진도 ({completedIds.length}/{MATH_UNITS.length})
            </button>
          </div>
        </div>
      </header>

      {/* Workspace Accessibility & Quick Navigation Bar */}
      <div className="bg-slate-100/80 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto text-xs font-medium text-slate-600">
            <span className="whitespace-nowrap shrink-0 text-slate-500">빠른 이동:</span>
            {MATH_UNITS.map((u) => {
              const active = activeUnit?.id === u.id;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => handleSelectUnit(u.id)}
                  className={`px-2.5 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-slate-900 text-white font-semibold'
                      : 'text-slate-700 hover:bg-slate-200/70'
                  }`}
                >
                  {u.unitNumber}. {u.title.split(':')[0]}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setLargeText((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 ${
              largeText
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Type className="w-3.5 h-3.5" />
            {largeText ? '큰 글씨 켜짐 (20px)' : '글씨 더 크게 보기'}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 md:py-10">
        {activeUnit ? (
          <UnitWorkspace
            key={activeUnit.id}
            unit={activeUnit}
            onSelectUnit={handleSelectUnit}
            onBackToOverview={() => setSelectedUnitId(null)}
            isCompleted={completedIds.includes(activeUnit.id)}
            onToggleComplete={handleToggleComplete}
            largeText={largeText}
          />
        ) : (
          <OverviewSection
            activeTrackFilter={trackFilter}
            onChangeTrackFilter={setTrackFilter}
            onSelectUnit={handleSelectUnit}
            completedIds={completedIds}
            largeText={largeText}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <span>공대생의 수학노트 · 2026 고2 수학 I·II · 고3 미적분·기하 학습 가이드</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavTrack('math1')}
              className="hover:text-slate-800 transition-colors"
            >
              수학 I
            </button>
            <button
              type="button"
              onClick={() => handleNavTrack('math2')}
              className="hover:text-slate-800 transition-colors"
            >
              수학 II
            </button>
            <button
              type="button"
              onClick={() => handleNavTrack('calculus')}
              className="hover:text-slate-800 transition-colors"
            >
              미적분 (고3)
            </button>
            <button
              type="button"
              onClick={() => handleNavTrack('geometry')}
              className="hover:text-slate-800 transition-colors"
            >
              기하 (고3)
            </button>
          </div>
        </div>
      </footer>

      {/* Progress & Study Checklist Modal */}
      {progressModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="단원별 학습 진도 확인"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-xl">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">전체 학습 진도 현황</h2>
                <p className="text-sm text-slate-500 tabular-nums">
                  총 {MATH_UNITS.length}개 핵심 단원 중 {completedIds.length}개 완료 (
                  {Math.round((completedIds.length / MATH_UNITS.length) * 100)}%)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setProgressModalOpen(false)}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                aria-label="닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-2.5">
              {MATH_UNITS.map((u) => {
                const done = completedIds.includes(u.id);
                return (
                  <div
                    key={u.id}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50/60"
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectUnit(u.id)}
                      className="text-left flex-1 hover:text-blue-700 transition-colors"
                    >
                      <div className="text-xs font-medium text-slate-500">
                        {u.unitNumber}. {u.trackLabel} · {u.gradeHint}
                      </div>
                      <div className="text-base font-bold text-slate-900">{u.title}</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleComplete(u.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                        done
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {done ? '완료됨' : '완료 체크'}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between bg-slate-50">
              <button
                type="button"
                onClick={() => setCompletedIds([])}
                className="text-xs font-semibold text-slate-500 hover:text-red-700 transition-colors"
              >
                진도 기록 초기화
              </button>
              <button
                type="button"
                onClick={() => setProgressModalOpen(false)}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
