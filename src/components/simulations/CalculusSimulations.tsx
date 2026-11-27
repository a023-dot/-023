import React, {useEffect, useState} from 'react';
import {Pause, Play, RotateCcw} from 'lucide-react';
import {MathFormula} from '../MathText';

/* -------------------------------------------------------------------------- */
/* 10. 고3 미적분: 수열의 극한과 등비급수 시뮬레이터                               */
/* -------------------------------------------------------------------------- */
export const SeriesLimitSimulator: React.FC = () => {
  const [ratio, setRatio] = useState<number>(0.6);
  const [nTerms, setNTerms] = useState<number>(10);
  const a1 = 2;

  const terms = Array.from({length: nTerms}, (_, i) => a1 * Math.pow(ratio, i));
  const partialSums: number[] = [];
  terms.reduce((acc, v, i) => {
    const next = acc + v;
    partialSums[i] = next;
    return next;
  }, 0);

  const converges = Math.abs(ratio) < 1;
  const limitSum = converges ? a1 / (1 - ratio) : null;
  const currentSn = partialSums[partialSums.length - 1] ?? 0;

  const W = 540;
  const H = 340;
  const padL = 50;
  const padR = 24;
  const padT = 25;
  const padB = 35;

  const allVals = [...partialSums, ...(limitSum !== null ? [limitSum] : []), 0, a1];
  const minVal = Math.min(-1, ...allVals);
  const maxVal = Math.max(5, ...allVals);
  const rangeY = Math.max(1, maxVal - minVal);

  const toX = (idx: number) =>
    padL + (idx / Math.max(1, nTerms - 1)) * (W - padL - padR);
  const toY = (val: number) =>
    H - padB - ((val - minVal) / rangeY) * (H - padT - padB);

  const snPath = partialSums
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(v).toFixed(1)}`)
    .join(' ');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs font-medium text-slate-700">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-blue-200 border border-blue-700 inline-block" />
              각 항 <MathFormula math="a_n" />
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-emerald-700 inline-block" />
              부분합 <MathFormula math="S_n" />
            </span>
            {converges && (
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-red-600 inline-block" />
                극한값 <MathFormula math="\frac{a_1}{1-r}" />
              </span>
            )}
          </div>
          <span className="font-mono text-slate-500">첫째항 a₁ = 2</span>
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200"
          role="img"
          aria-label="등비수열 각 항과 부분합의 수렴 발산 그래프"
        >
          {/* Zero line */}
          <line x1={padL} y1={toY(0)} x2={W - padR} y2={toY(0)} stroke="#64748b" strokeWidth={1.5} />
          <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#64748b" strokeWidth={1.5} />

          {/* Limit asymptote when |r| < 1 */}
          {limitSum !== null && (
            <>
              <line
                x1={padL}
                y1={toY(limitSum)}
                x2={W - padR}
                y2={toY(limitSum)}
                stroke="#dc2626"
                strokeWidth={2}
                strokeDasharray="6 4"
              />
              <text
                x={W - padR - 115}
                y={toY(limitSum) - 7}
                className="text-[11px] font-mono font-bold fill-red-700 tabular-nums"
              >
                목표값 = {limitSum.toFixed(2)}
              </text>
            </>
          )}

          {/* Bars for individual terms a_n */}
          {terms.map((val, idx) => {
            const x = toX(idx);
            const yZero = toY(0);
            const yVal = toY(val);
            const barTop = Math.min(yZero, yVal);
            const barH = Math.max(1.5, Math.abs(yVal - yZero));
            const barW = Math.max(4, Math.min(18, (W - padL - padR) / nTerms - 4));
            return (
              <g key={idx}>
                <rect
                  x={x - barW / 2}
                  y={barTop}
                  width={barW}
                  height={barH}
                  fill="rgba(29, 78, 216, 0.25)"
                  stroke="#1d4ed8"
                  strokeWidth={1}
                />
                <text
                  x={x}
                  y={H - 14}
                  textAnchor="middle"
                  className="text-[10px] font-mono fill-slate-500"
                >
                  {idx + 1}
                </text>
              </g>
            );
          })}

          {/* Partial Sum S_n path */}
          <path d={snPath} fill="none" stroke="#047857" strokeWidth={2.5} />
          {partialSums.map((v, i) => (
            <circle
              key={`sn-${i}`}
              cx={toX(i)}
              cy={toY(v)}
              r={4}
              fill="#047857"
              stroke="#ffffff"
              strokeWidth={1.5}
            />
          ))}
        </svg>
      </div>

      {/* Controls */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-1.5 text-sm font-semibold text-slate-800">
              <label htmlFor="series-r">공비 r 조절</label>
              <span className="font-mono text-blue-700 tabular-nums">r = {ratio.toFixed(2)}</span>
            </div>
            <input
              id="series-r"
              type="range"
              min={-1.15}
              max={1.15}
              step={0.05}
              value={ratio}
              onChange={(e) => setRatio(parseFloat(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {[-0.6, 0.5, 0.8, 1.0, 1.1].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setRatio(preset)}
                  className={`px-2.5 py-1 text-xs font-mono rounded-md border transition-colors ${
                    Math.abs(ratio - preset) < 0.01
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  r={preset}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1.5 text-sm font-semibold text-slate-800">
              <label htmlFor="series-n">더하는 항의 개수 n</label>
              <span className="font-mono text-slate-800 tabular-nums">n = {nTerms}항</span>
            </div>
            <input
              id="series-n"
              type="range"
              min={3}
              max={20}
              step={1}
              value={nTerms}
              onChange={(e) => setNTerms(parseInt(e.target.value, 10))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-600">마지막 항 aₙ</span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              {(terms[terms.length - 1] ?? 0).toFixed(4)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-emerald-800 font-medium">현재 부분합 Sₙ</span>
            <span className="font-mono font-semibold text-emerald-900 tabular-nums">
              {currentSn.toFixed(4)}
            </span>
          </div>
          <div className="pt-2 border-t border-slate-200 space-y-1">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-slate-800">급수 수렴 판정</span>
              <span className={`font-bold ${converges ? 'text-emerald-700' : 'text-red-700'}`}>
                {converges ? '✓ 수렴 (|r| < 1)' : '✕ 발산 (|r| ≥ 1)'}
              </span>
            </div>
            <p className="text-xs text-slate-600">
              {limitSum !== null
                ? `항을 무한히 더하면 2 / (1 - ${ratio.toFixed(2)}) = ${limitSum.toFixed(3)} 에 딱 모입니다.`
                : '공비의 절댓값이 1 이상이면 항이 0으로 줄어들지 않아 합이 끝없이 커지거나 진동합니다.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 11. 고3 미적분: 지수·로그·삼각함수 미분과 도함수 그래프 동시 관찰              */
/* -------------------------------------------------------------------------- */
export const AdvancedDiffSimulator: React.FC = () => {
  const [fnType, setFnType] = useState<'exp' | 'ln' | 'sin'>('exp');
  const [x0, setX0] = useState<number>(0.8);
  const [playing, setPlaying] = useState<boolean>(false);

  const minX = fnType === 'ln' ? 0.2 : -2.2;
  const maxX = fnType === 'ln' ? 4.2 : 3.2;

  useEffect(() => {
    if (fnType === 'ln' && x0 < 0.3) setX0(1.0);
    if (fnType !== 'ln' && x0 > 3.0) setX0(1.0);
  }, [fnType, x0]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setX0((prev) => {
        const next = prev + 0.05;
        return next > maxX - 0.15 ? minX + 0.15 : +next.toFixed(2);
      });
    }, 55);
    return () => window.clearInterval(id);
  }, [playing, minX, maxX]);

  const f = (x: number) => {
    if (fnType === 'exp') return Math.exp(x);
    if (fnType === 'ln') return Math.log(x);
    return Math.sin(x);
  };

  const df = (x: number) => {
    if (fnType === 'exp') return Math.exp(x);
    if (fnType === 'ln') return 1 / x;
    return Math.cos(x);
  };

  const y0 = f(x0);
  const slope = df(x0);

  const W = 540;
  const H = 350;
  const ox = fnType === 'ln' ? 85 : 220;
  const oy = fnType === 'exp' ? 290 : 185;
  const scaleX = 76;
  const scaleY = fnType === 'exp' ? 40 : 62;

  const toX = (x: number) => ox + x * scaleX;
  const toY = (y: number) => oy - y * scaleY;

  const buildPath = (fn: (v: number) => number) => {
    const pts: string[] = [];
    for (let x = minX; x <= maxX; x += 0.08) {
      const y = fn(x);
      if (y > -3.5 && y < 6.8) {
        pts.push(`${pts.length === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
      }
    }
    return pts.join(' ');
  };

  // Tangent line segment
  const tx1 = x0 - 0.9;
  const tx2 = x0 + 0.9;
  const ty1 = y0 + slope * (tx1 - x0);
  const ty2 = y0 + slope * (tx2 - x0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="inline-flex p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setFnType('exp');
                setX0(0.8);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                fnType === 'exp' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              y = eˣ (미분해도 eˣ)
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setFnType('ln');
                setX0(1.0);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                fnType === 'ln' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              y = ln x (미분하면 1/x)
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setFnType('sin');
                setX0(0.6);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                fnType === 'sin' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              y = sin x (미분하면 cos x)
            </button>
          </div>

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? '정지' : 'x 이동 재생'}
          </button>
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200"
          role="img"
          aria-label="초월함수와 도함수 비교 그래프"
        >
          {/* Axes */}
          <line x1={15} y1={oy} x2={W - 15} y2={oy} stroke="#64748b" strokeWidth={1.5} />
          <line x1={ox} y1={15} x2={ox} y2={H - 15} stroke="#64748b" strokeWidth={1.5} />

          {/* Derivative curve f'(x) */}
          <path d={buildPath(df)} fill="none" stroke="#047857" strokeWidth={2.5} strokeDasharray="6 4" />

          {/* Main curve f(x) */}
          <path d={buildPath(f)} fill="none" stroke="#1d4ed8" strokeWidth={3} />

          {/* Tangent line on f(x) */}
          <line x1={toX(tx1)} y1={toY(ty1)} x2={toX(tx2)} y2={toY(ty2)} stroke="#d97706" strokeWidth={2.5} />

          {/* Vertical connector at x0 */}
          <line x1={toX(x0)} y1={toY(y0)} x2={toX(x0)} y2={toY(slope)} stroke="#94a3b8" strokeDasharray="3 3" strokeWidth={1.5} />

          <circle cx={toX(x0)} cy={toY(y0)} r={6} fill="#1d4ed8" stroke="#ffffff" strokeWidth={2} />
          <circle cx={toX(x0)} cy={toY(slope)} r={5.5} fill="#047857" stroke="#ffffff" strokeWidth={2} />

          <text x={24} y={30} className="text-[12px] font-semibold fill-blue-800">
            파란 실선: 원래 함수 f(x)
          </text>
          <text x={24} y={48} className="text-[12px] font-semibold fill-emerald-800">
            초록 점선: 도함수 f&apos;(x) (접선 기울기)
          </text>
        </svg>
      </div>

      {/* Controls */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-1.5 text-sm font-semibold text-slate-800">
              <label htmlFor="adv-x0">접점 위치 x₀</label>
              <span className="font-mono text-blue-700 tabular-nums">x₀ = {x0.toFixed(2)}</span>
            </div>
            <input
              id="adv-x0"
              type="range"
              min={minX + 0.1}
              max={maxX - 0.1}
              step={0.05}
              value={x0}
              onChange={(e) => {
                setPlaying(false);
                setX0(parseFloat(e.target.value));
              }}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-sm text-slate-700">
            {fnType === 'exp' && (
              <MathFormula math="(e^x)' = e^x \implies \text{함숫값} = \text{기울기}" />
            )}
            {fnType === 'ln' && (
              <MathFormula math="(\ln x)' = \frac{1}{x} \implies x\text{가 커질수록 기울기 감소}" />
            )}
            {fnType === 'sin' && (
              <MathFormula math="(\sin x)' = \cos x \implies \text{꼭대기}(\frac{\pi}{2})\text{에서 기울기 } 0" />
            )}
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5 text-sm">
          <div className="flex justify-between">
            <span className="text-blue-800 font-medium">함숫값 f(x₀)</span>
            <span className="font-mono font-semibold text-blue-900 tabular-nums">{y0.toFixed(3)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-emerald-800 font-medium">접선 기울기 f&apos;(x₀)</span>
            <span className="font-mono font-semibold text-emerald-900 tabular-nums">{slope.toFixed(3)}</span>
          </div>
          {fnType === 'exp' && (
            <p className="text-xs font-semibold text-emerald-800 pt-2 border-t border-slate-200">
              놀랍게도 f(x₀)과 f&apos;(x₀)이 {y0.toFixed(3)} 으로 완전히 똑같습니다!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 12. 고3 미적분: 치환적분 넓이 보존 시뮬레이터                                  */
/* -------------------------------------------------------------------------- */
export const AdvancedIntSimulator: React.FC = () => {
  const [kScale, setKScale] = useState<number>(2.0); // u = k * x
  const [bVal, setBVal] = useState<number>(1.5);

  // Compare int_0^b k*sin(k*x) dx  vs  int_0^(k*b) sin(u) du
  // Both equal 1 - cos(k*b) !
  const upperU = Math.min(3.1, kScale * bVal);
  const clampedB = upperU / kScale;
  const exactArea = 1 - Math.cos(kScale * clampedB);

  const W = 540;
  const H = 320;
  const ox = 45;
  const oy = 250;
  const scaleX = 125;
  const scaleY = 85;

  const toX = (x: number) => ox + x * scaleX;
  const toY = (y: number) => oy - y * scaleY;

  // Build curves for original k*sin(k*x) on [0, clampedB] and substituted sin(u) on [0, upperU]
  const buildAreaPath = (fn: (t: number) => number, maxT: number) => {
    const pts: string[] = [`M ${toX(0).toFixed(1)} ${toY(0).toFixed(1)}`];
    for (let t = 0; t <= maxT; t += 0.04) {
      pts.push(`L ${toX(t).toFixed(1)} ${toY(fn(t)).toFixed(1)}`);
    }
    pts.push(`L ${toX(maxT).toFixed(1)} ${toY(fn(maxT)).toFixed(1)}`);
    pts.push(`L ${toX(maxT).toFixed(1)} ${toY(0).toFixed(1)} Z`);
    return pts.join(' ');
  };

  const buildCurve = (fn: (t: number) => number, limit: number) => {
    const pts: string[] = [];
    for (let t = 0; t <= limit; t += 0.05) {
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${toX(t).toFixed(1)} ${toY(fn(t)).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs font-medium text-slate-700">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 bg-blue-200 border border-blue-700 inline-block" />
              원래 적분: <MathFormula math="\int_0^b k\sin(kx)\,dx" />
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 bg-emerald-200 border border-emerald-700 inline-block" />
              치환 적분: <MathFormula math="\int_0^{kb} \sin(u)\,du" />
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setKScale(2.0);
              setBVal(1.5);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="w-3 h-3" />
            초기화
          </button>
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200"
          role="img"
          aria-label="치환적분 가로세로 배율 변화와 넓이 보존 그래프"
        >
          <line x1={20} y1={oy} x2={W - 15} y2={oy} stroke="#475569" strokeWidth={1.5} />
          <line x1={ox} y1={15} x2={ox} y2={H - 25} stroke="#475569" strokeWidth={1.5} />

          {/* Substituted u-area */}
          <path
            d={buildAreaPath((u) => Math.sin(u), upperU)}
            fill="rgba(4, 120, 87, 0.22)"
            stroke="#047857"
            strokeWidth={2}
          />
          <path d={buildCurve((u) => Math.sin(u), 3.14)} fill="none" stroke="#047857" strokeWidth={2} strokeDasharray="4 4" />

          {/* Original x-area */}
          <path
            d={buildAreaPath((x) => kScale * Math.sin(kScale * x), clampedB)}
            fill="rgba(29, 78, 216, 0.22)"
            stroke="#1d4ed8"
            strokeWidth={2.5}
          />
          <path
            d={buildCurve((x) => kScale * Math.sin(kScale * x), 3.14 / kScale)}
            fill="none"
            stroke="#1d4ed8"
            strokeWidth={2.5}
          />

          <text x={toX(clampedB) - 10} y={oy + 18} className="text-[11px] font-mono font-bold fill-blue-800">
            x={clampedB.toFixed(2)}
          </text>
          <text x={toX(upperU) - 12} y={oy + 34} className="text-[11px] font-mono font-bold fill-emerald-800">
            u={upperU.toFixed(2)}
          </text>
        </svg>
      </div>

      {/* Controls */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-1.5 text-sm font-semibold text-slate-800">
              <label htmlFor="sub-k">치환 배율 k (u = kx)</label>
              <span className="font-mono text-blue-700 tabular-nums">k = {kScale.toFixed(1)}</span>
            </div>
            <input
              id="sub-k"
              type="range"
              min={1.0}
              max={2.4}
              step={0.1}
              value={kScale}
              onChange={(e) => setKScale(parseFloat(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1.5 text-sm font-semibold text-slate-800">
              <label htmlFor="sub-b">원래 적분 끝점 b</label>
              <span className="font-mono text-slate-800 tabular-nums">b = {clampedB.toFixed(2)}</span>
            </div>
            <input
              id="sub-b"
              type="range"
              min={0.4}
              max={1.8}
              step={0.05}
              value={bVal}
              onChange={(e) => setBVal(parseFloat(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5 text-sm">
          <div className="flex justify-between">
            <span className="text-blue-800 font-medium">파란 영역 (세로 {kScale.toFixed(1)}배, 가로 1/{kScale.toFixed(1)}배)</span>
            <span className="font-mono font-bold text-blue-900 tabular-nums">{exactArea.toFixed(4)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-emerald-800 font-medium">초록 영역 (치환 후 [0, {upperU.toFixed(2)}])</span>
            <span className="font-mono font-bold text-emerald-900 tabular-nums">{exactArea.toFixed(4)}</span>
          </div>
          <p className="text-xs text-slate-600 pt-2 border-t border-slate-200 leading-relaxed">
            가로를 <strong>{kScale.toFixed(1)}배</strong> 늘리는 대신 높이를 <strong>1/{kScale.toFixed(1)}배</strong> 낮추므로(du = k dx), 두 도형의 넓이는 정확히 같습니다!
          </p>
        </div>
      </div>
    </div>
  );
};
