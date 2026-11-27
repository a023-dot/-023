import React, {useState} from 'react';
import {ArrowLeft, ArrowRight, CheckCircle2, HelpCircle, Lightbulb} from 'lucide-react';
import {MATH_UNITS, MathUnit} from '../data/curriculum';
import {MathFormula, RichMathText} from './MathText';
import {ExpLogSimulator, SequencesSimulator, TrigGraphSimulator} from './simulations/Math1Simulations';
import {DerivativeSimulator, IntegralSimulator, LimitsSimulator} from './simulations/Math2Simulations';
import {ConicsSimulator, LawSinCosSimulator, VectorsSimulator} from './simulations/GeometrySimulations';
import {
  AdvancedDiffSimulator,
  AdvancedIntSimulator,
  SeriesLimitSimulator,
} from './simulations/CalculusSimulations';

interface UnitWorkspaceProps {
  unit: MathUnit;
  onSelectUnit: (unitId: string) => void;
  onBackToOverview: () => void;
  isCompleted: boolean;
  onToggleComplete: (unitId: string) => void;
  largeText: boolean;
}

export const UnitWorkspace: React.FC<UnitWorkspaceProps> = ({
  unit,
  onSelectUnit,
  onBackToOverview,
  isCompleted,
  onToggleComplete,
  largeText,
}) => {
  const [stageIdx, setStageIdx] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  // Reset stage index cleanly when switching unit via key or effect
  React.useEffect(() => {
    setStageIdx(0);
  }, [unit.id]);

  const currentIdx = MATH_UNITS.findIndex((u) => u.id === unit.id);
  const prevUnit = currentIdx > 0 ? MATH_UNITS[currentIdx - 1] : null;
  const nextUnit = currentIdx < MATH_UNITS.length - 1 ? MATH_UNITS[currentIdx + 1] : null;

  const proseSize = largeText ? 'text-[19px] leading-[1.85]' : 'text-[17px] leading-[1.75]';
  const activeStage = unit.stages[stageIdx] ?? unit.stages[0];

  const renderSimulator = () => {
    switch (unit.id) {
      case 'exp-log':
        return <ExpLogSimulator />;
      case 'trig-graph':
        return <TrigGraphSimulator />;
      case 'sequences':
        return <SequencesSimulator />;
      case 'limits':
        return <LimitsSimulator />;
      case 'derivative':
        return <DerivativeSimulator />;
      case 'integral':
        return <IntegralSimulator />;
      case 'law-sin-cos':
        return <LawSinCosSimulator />;
      case 'conics':
        return <ConicsSimulator />;
      case 'vectors':
        return <VectorsSimulator />;
      case 'series-limit':
        return <SeriesLimitSimulator />;
      case 'advanced-diff':
        return <AdvancedDiffSimulator />;
      case 'advanced-int':
        return <AdvancedIntSimulator />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-10">
      {/* Top Breadcrumb & Completion Action */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToOverview}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          전체 단원 목록으로 돌아가기
        </button>

        <button
          type="button"
          onClick={() => onToggleComplete(unit.id)}
          className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
            isCompleted
              ? 'bg-emerald-700 text-white border-emerald-700 hover:bg-emerald-800'
              : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {isCompleted ? '학습 완료됨 (클릭 시 해제)' : '이 단원 학습 완료 표시'}
        </button>
      </div>

      {/* Unit Header & Engineering Student Intuition */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 space-y-6">
        <div className="space-y-2">
          <div className="text-sm font-medium text-slate-500">
            {unit.unitNumber}단원 · {unit.trackLabel} · {unit.gradeHint}
          </div>
          <h1 className="text-2xl md:text-4xl font-bold tracking-tight text-slate-900 text-balance">
            {unit.title}
          </h1>
          <p className="text-base md:text-lg text-slate-600">{unit.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold text-blue-800">
              <Lightbulb className="w-4 h-4" />
              공대생 선배의 한 줄 직관
            </div>
            <p className={`${proseSize} text-slate-800`}>
              <RichMathText text={unit.intuition} />
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
            <div className="text-sm font-bold text-slate-800">어디에 쓰일까? (공학 예시)</div>
            <p className={`${proseSize} text-slate-700`}>
              <RichMathText text={unit.engineeringAnalogy} />
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Simulator Stage */}
      <section className="space-y-3" aria-label="인터랙티브 시뮬레이션">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900">
            직접 움직여보는 그래프 · 도형 실험실
          </h2>
          <span className="text-xs font-medium text-slate-500">
            슬라이더를 조절하거나 점을 움직여 보세요
          </span>
        </div>
        {renderSimulator()}
      </section>

      {/* 3-Stage Guided Learning */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900">단계별 쉬운 개념 정리</h2>
          <div className="inline-flex p-1 bg-slate-100 rounded-lg overflow-x-auto">
            {unit.stages.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStageIdx(idx)}
                className={`px-3.5 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  stageIdx === idx
                    ? 'bg-white text-blue-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-5 max-w-4xl">
          <h3 className="text-xl md:text-2xl font-bold text-slate-900 leading-snug">
            <RichMathText text={activeStage.heading} />
          </h3>
          <p className={`${proseSize} text-slate-700`}>
            <RichMathText text={activeStage.body} />
          </p>

          {activeStage.formula && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900">
              <MathFormula math={activeStage.formula} display />
            </div>
          )}

          <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-4 text-slate-800">
            <span className="font-bold text-blue-900 mr-2">핵심 팁:</span>
            <span className={largeText ? 'text-[18px]' : 'text-[16px]'}>
              <RichMathText text={activeStage.tip} />
            </span>
          </div>
        </div>
      </section>

      {/* Key Formula Summary */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 space-y-4">
        <h2 className="text-xl font-bold text-slate-900">시험 직전 한눈에 보는 핵심 공식</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {unit.keyFormulas.map((item, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
              <div className="text-sm font-semibold text-slate-600">{item.label}</div>
              <div className="text-slate-900 overflow-x-auto py-1">
                <MathFormula math={item.math} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Concept Check Quiz */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 space-y-6">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-blue-700" />
          <h2 className="text-xl md:text-2xl font-bold text-slate-900">
            고2 눈높이 개념 확인 퀴즈
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {unit.quizzes.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            const answered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 bg-slate-50/50"
              >
                <div className="space-y-4">
                  <div className="text-sm font-semibold text-slate-500">문제 {qIdx + 1}</div>
                  <p className={`${proseSize} font-semibold text-slate-900`}>
                    <RichMathText text={q.question} />
                  </p>

                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isThisSelected = chosen === optIdx;
                      const isThisCorrect = optIdx === q.correctIndex;
                      let btnStyle = 'bg-white border-slate-200 text-slate-800 hover:border-blue-400';

                      if (answered) {
                        if (isThisCorrect) {
                          btnStyle = 'bg-emerald-50 border-emerald-600 text-emerald-950 font-semibold';
                        } else if (isThisSelected) {
                          btnStyle = 'bg-red-50 border-red-500 text-red-900';
                        } else {
                          btnStyle = 'bg-white border-slate-200 text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [q.id]: optIdx,
                            }))
                          }
                          className={`w-full text-left px-4 py-3 rounded-lg border text-base transition-colors flex items-center justify-between gap-3 ${btnStyle}`}
                        >
                          <span>
                            <span className="font-mono text-xs mr-2 text-slate-500">
                              ({optIdx + 1})
                            </span>
                            <RichMathText text={opt} />
                          </span>
                          {answered && isThisCorrect && (
                            <span className="text-xs font-bold text-emerald-700 shrink-0">정답</span>
                          )}
                          {answered && isThisSelected && !isThisCorrect && (
                            <span className="text-xs font-bold text-red-700 shrink-0">오답</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {answered && (
                  <div
                    className={`rounded-lg p-4 text-sm leading-relaxed border ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-amber-50 border-amber-200 text-amber-950'
                    }`}
                  >
                    <div className="font-bold mb-1">
                      {isCorrect ? '정확히 이해했어요!' : '아쉽지만 해설을 확인해 보세요.'}
                    </div>
                    <RichMathText text={q.explanation} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Unit Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200">
        {prevUnit ? (
          <button
            type="button"
            onClick={() => onSelectUnit(prevUnit.id)}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            이전: {prevUnit.unitNumber}. {prevUnit.title}
          </button>
        ) : (
          <div />
        )}

        {nextUnit ? (
          <button
            type="button"
            onClick={() => onSelectUnit(nextUnit.id)}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-sm font-semibold text-white transition-colors"
          >
            다음: {nextUnit.unitNumber}. {nextUnit.title}
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onBackToOverview}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-sm font-semibold text-white transition-colors"
          >
            전체 커리큘럼 완료! 목록으로 이동
            <CheckCircle2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
