import React from 'react';
import {ArrowRight, CheckCircle2} from 'lucide-react';
import {MATH_UNITS, MathUnit, TRACK_INFO, TrackId} from '../data/curriculum';

interface OverviewSectionProps {
  activeTrackFilter: TrackId | 'all';
  onChangeTrackFilter: (track: TrackId | 'all') => void;
  onSelectUnit: (unitId: string) => void;
  completedIds: string[];
  largeText: boolean;
}

export const OverviewSection: React.FC<OverviewSectionProps> = ({
  activeTrackFilter,
  onChangeTrackFilter,
  onSelectUnit,
  completedIds,
  largeText,
}) => {
  const filteredUnits: MathUnit[] =
    activeTrackFilter === 'all'
      ? MATH_UNITS
      : MATH_UNITS.filter((u) => u.track === activeTrackFilter);

  const proseClass = largeText ? 'text-[19px] leading-[1.8]' : 'text-[17px] leading-[1.75]';

  return (
    <div className="space-y-12">
      {/* Hero Banner */}
      <section className="bg-white border border-slate-200 rounded-2xl p-7 md:p-10">
        <div className="max-w-3xl space-y-5">
          <div className="text-sm font-medium text-slate-500">
            2026 고등학교 수학 커리큘럼 · 고2 수학 I·II + 고3 미적분·기하 · 공대생의 직관 노트
          </div>
          <h1 className="text-3xl md:text-[40px] font-bold tracking-tight text-slate-900 leading-[1.25] text-balance">
            고2 수학 I·II 기초부터 고3 미적분·기하까지,
            <br />
            눈으로 움직이며 쉽게 끝내는 수학
          </h1>
          <p className={`${proseClass} text-slate-600`}>
            고2에서 배우는 <strong className="text-slate-900 font-semibold">수학 I·수학 II</strong>를 탄탄히 잡은 뒤,
            고3 핵심 선택 과목인 <strong className="text-slate-900 font-semibold">미적분</strong>과{' '}
            <strong className="text-slate-900 font-semibold">기하학</strong>까지 한 번에 이어서 공부할 수 있습니다.
            공식 암기 대신 직접 점을 끌어보고 그래프를 움직여 직관을 키워보세요.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onSelectUnit('exp-log')}
              className="inline-flex items-center gap-2 px-5 py-3 text-base font-semibold rounded-xl bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              고2 수학 I 첫 단원부터 시작하기
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectUnit('series-limit')}
              className="inline-flex items-center gap-2 px-5 py-3 text-base font-semibold rounded-xl border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              고3 미적분 바로 보기
            </button>
            <button
              type="button"
              onClick={() => onSelectUnit('law-sin-cos')}
              className="inline-flex items-center gap-2 px-5 py-3 text-base font-semibold rounded-xl border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              고3 기하 집중 공략하기
            </button>
          </div>
        </div>
      </section>

      {/* Track Summary 4-Column Strip (2x2 on tablet, 4 cols on desktop) */}
      <section aria-label="학년 및 과목별 학습 구성" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {(['math1', 'math2', 'calculus', 'geometry'] as TrackId[]).map((trackKey) => {
          const info = TRACK_INFO[trackKey];
          const trackUnits = MATH_UNITS.filter((u) => u.track === trackKey);
          const doneCount = trackUnits.filter((u) => completedIds.includes(u.id)).length;
          const isGrade3 = trackKey === 'calculus' || trackKey === 'geometry';

          return (
            <button
              key={trackKey}
              type="button"
              onClick={() => {
                onChangeTrackFilter(trackKey);
                const first = trackUnits[0];
                if (first) onSelectUnit(first.id);
              }}
              className={`text-left bg-white border rounded-xl p-6 transition-colors flex flex-col justify-between gap-4 ${
                isGrade3
                  ? 'border-blue-200 hover:border-blue-500'
                  : 'border-slate-200 hover:border-blue-400'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                  <span className={isGrade3 ? 'text-blue-700 font-semibold' : ''}>{info.subtitle}</span>
                  <span className="font-mono tabular-nums text-blue-700 font-semibold">
                    {doneCount}/{trackUnits.length}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900">{info.title}</h2>
                <p className="text-[15px] leading-relaxed text-slate-600">{info.description}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                바로 학습하기 <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          );
        })}
      </section>

      {/* Unit List with Track Segmented Filter */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">전체 단원 목차 (고2 → 고3)</h2>
            <p className="text-sm text-slate-600 mt-1">
              01~06단원은 고2 필수 수학 I·II, 07~12단원은 고3 핵심 기하·미적분 개념입니다.
            </p>
          </div>

          <div className="inline-flex flex-wrap p-1 bg-slate-200/70 rounded-lg self-start">
            {(
              [
                {id: 'all', label: `전체 (${MATH_UNITS.length})`},
                {id: 'math1', label: '수학 I (고2)'},
                {id: 'math2', label: '수학 II (고2)'},
                {id: 'calculus', label: '미적분 (고3)'},
                {id: 'geometry', label: '기하 정복 (고3)'},
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeTrackFilter(tab.id)}
                className={`px-3 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeTrackFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredUnits.map((unit) => {
            const isDone = completedIds.includes(unit.id);
            const isGrade3 = unit.track === 'calculus' || unit.track === 'geometry';
            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => onSelectUnit(unit.id)}
                className="text-left bg-white border border-slate-200 hover:border-blue-500 rounded-xl p-6 transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                    <span className={isGrade3 ? 'text-blue-800 font-semibold' : ''}>
                      {unit.unitNumber}. {unit.trackLabel} · {unit.gradeHint}
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        완료
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{unit.title}</h3>
                  <p className="text-[15px] leading-relaxed text-slate-600">{unit.subtitle}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-blue-700">
                  <span>개념 + 시뮬레이션 열기</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
