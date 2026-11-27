import React, {useEffect, useState} from 'react';
import {Pause, Play, RotateCcw} from 'lucide-react';
import {MathFormula} from '../MathText';

/* -------------------------------------------------------------------------- */
/* 4. 함수의 극한과 연속 시뮬레이터                                              */
/* -------------------------------------------------------------------------- */
export const LimitsSimulator: React.FC = () => {
  const [scenario, setScenario] = useState<'hole' | 'continuous' | 'jump'>('hole');
  const [xProbe, setXProbe] = useState<number>(1.3);

  const W = 540;
  const H = 340;
  const scaleX = 85;
  const scaleY = 46;
  const ox = 80;
  const oy = 290;

  const toX = (x: number) => ox + x * scaleX;
  const toY = (y: number) => oy - y * scaleY;

  const evalF = (x: number): number => {
    if (scenario === 'jump') {
      return x < 2 ? 0.5 * x + 1 : 0.4 * x + 3.2;
    }
    return 0.5 * x + 2;
  };

  const fAt2 = scenario === 'continuous' ? 3 : scenario === 'hole' ? 4.5 : 4.0;
  const leftLim = scenario === 'jump' ? 2.0 : 3.0;
  const rightLim = scenario === 'jump' ? 4.0 : 3.0;
  const limitExists = Math.abs(leftLim - rightLim) < 0.01;
  const isContinuous = limitExists && Math.abs(leftLim - fAt2) < 0.01;

  const probeY = Math.abs(xProbe - 2) < 0.03 ? fAt2 : evalF(xProbe);
  const sideLabel =
    Math.abs(xProbe - 2) < 0.03
      ? 'x = 2 (정확히 기준점)'
      : xProbe < 2
        ? '좌극한 방향 (2⁻)'
        : '우극한 방향 (2⁺)';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="inline-flex p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setScenario('hole')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                scenario === 'hole' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              구멍 뚫림 (극한 O · 불연속)
            </button>
            <button
              type="button"
              onClick={() => setScenario('continuous')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                scenario === 'continuous' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              구멍 채움 (극한 O · 연속)
            </button>
            <button
              type="button"
              onClick={() => setScenario('jump')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                scenario === 'jump' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              단차 점프 (극한 X · 불연속)
            </button>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200"
          role="img"
          aria-label="함수의 좌극한 우극한 및 연속성 그래프"
        >
          {/* Grid */}
          {[0, 1, 2, 3, 4, 5].map((gx) => (
            <line
              key={`gx-${gx}`}
              x1={toX(gx)}
              y1={15}
              x2={toX(gx)}
              y2={H - 15}
              stroke={gx === 0 ? '#475569' : '#e2e8f0'}
              strokeWidth={gx === 0 ? 1.5 : 1}
            />
          ))}
          {[0, 1, 2, 3, 4, 5].map((gy) => (
            <line
              key={`gy-${gy}`}
              x1={30}
              y1={toY(gy)}
              x2={W - 15}
              y2={toY(gy)}
              stroke={gy === 0 ? '#475569' : '#e2e8f0'}
              strokeWidth={gy === 0 ? 1.5 : 1}
            />
          ))}

          {/* Target line x = 2 */}
          <line x1={toX(2)} y1={20} x2={toX(2)} y2={toY(0)} stroke="#94a3b8" strokeDasharray="5 5" strokeWidth={1.5} />
          <text x={toX(2) - 12} y={toY(0) + 20} className="text-[12px] font-semibold fill-slate-700">
            x = 2
          </text>

          {/* Left branch */}
          <line x1={toX(0.2)} y1={toY(evalF(0.2))} x2={toX(1.96)} y2={toY(leftLim)} stroke="#1d4ed8" strokeWidth={3} />
          {/* Right branch */}
          <line x1={toX(2.04)} y1={toY(rightLim)} x2={toX(4.6)} y2={toY(evalF(4.6))} stroke="#1d4ed8" strokeWidth={3} />

          {/* Hollow/Filled dots at x=2 */}
          {scenario === 'hole' && (
            <>
              <circle cx={toX(2)} cy={toY(3)} r={6} fill="#f8fafc" stroke="#1d4ed8" strokeWidth={2.5} />
              <circle cx={toX(2)} cy={toY(fAt2)} r={6} fill="#dc2626" stroke="#ffffff" strokeWidth={1.5} />
              <text x={toX(2) + 10} y={toY(fAt2) + 4} className="text-[12px] font-semibold fill-red-700">
                f(2) = 4.5
              </text>
            </>
          )}
          {scenario === 'continuous' && (
            <>
              <circle cx={toX(2)} cy={toY(3)} r={6.5} fill="#047857" stroke="#ffffff" strokeWidth={2} />
              <text x={toX(2) + 10} y={toY(3) + 18} className="text-[12px] font-semibold fill-emerald-800">
                f(2) = 3 (이어짐)
              </text>
            </>
          )}
          {scenario === 'jump' && (
            <>
              <circle cx={toX(2)} cy={toY(2)} r={6} fill="#f8fafc" stroke="#1d4ed8" strokeWidth={2.5} />
              <circle cx={toX(2)} cy={toY(4)} r={6} fill="#1d4ed8" stroke="#ffffff" strokeWidth={1.5} />
              <text x={toX(2) - 85} y={toY(2) + 4} className="text-[12px] font-semibold fill-slate-700">
                좌극한 = 2
              </text>
              <text x={toX(2) + 10} y={toY(4) - 8} className="text-[12px] font-semibold fill-blue-800">
                우극한 = 4
              </text>
            </>
          )}

          {/* Moving probe point */}
          <line x1={toX(xProbe)} y1={toY(0)} x2={toX(xProbe)} y2={toY(probeY)} stroke="#0f172a" strokeDasharray="3 3" strokeWidth={1.5} />
          <circle cx={toX(xProbe)} cy={toY(probeY)} r={6.5} fill="#0f172a" stroke="#ffffff" strokeWidth={2} />
          <text x={toX(xProbe) + 10} y={toY(probeY) - 10} className="text-[12px] font-mono font-semibold fill-slate-900 tabular-nums">
            ({xProbe.toFixed(2)}, {probeY.toFixed(2)})
          </text>
        </svg>
      </div>

      {/* Controls */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-1.5 text-sm font-semibold text-slate-800">
              <label htmlFor="limit-x">접근 위치 x 이동</label>
              <span className="font-mono text-blue-700 tabular-nums">x = {xProbe.toFixed(2)}</span>
            </div>
            <input
              id="limit-x"
              type="range"
              min={0.5}
              max={3.5}
              step={0.05}
              value={xProbe}
              onChange={(e) => setXProbe(parseFloat(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
            <div className="flex gap-2 mt-2">
              <button
                type="button"
                onClick={() => setXProbe(1.9)}
                className="px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700"
              >
                왼쪽 가까이 (1.90)
              </button>
              <button
                type="button"
                onClick={() => setXProbe(2.1)}
                className="px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700"
              >
                오른쪽 가까이 (2.10)
              </button>
            </div>
          </div>

          <div className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3">
            현재 접근 방향: <strong className="text-slate-900">{sideLabel}</strong>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-600">
              좌극한 <MathFormula math="\lim_{x\to 2^-} f(x)" />
            </span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">{leftLim.toFixed(1)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">
              우극한 <MathFormula math="\lim_{x\to 2^+} f(x)" />
            </span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">{rightLim.toFixed(1)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">
              함숫값 <MathFormula math="f(2)" />
            </span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">{fAt2.toFixed(1)}</span>
          </div>

          <div className="pt-2.5 border-t border-slate-200 space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="font-medium text-slate-700">극한값 존재 여부</span>
              <span className={`font-semibold ${limitExists ? 'text-emerald-700' : 'text-red-700'}`}>
                {limitExists ? '✓ 존재함 (좌=우)' : '✕ 존재 안 함 (좌≠우)'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-medium text-slate-700">x=2 에서 연속성</span>
              <span className={`font-semibold ${isContinuous ? 'text-emerald-700' : 'text-red-700'}`}>
                {isContinuous ? '✓ 연속 (극한값=함숫값)' : '✕ 불연속'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. 미분계수와 접선의 기울기 시뮬레이터                                         */
/* -------------------------------------------------------------------------- */
export const DerivativeSimulator: React.FC = () => {
  const [x0, setX0] = useState<number>(1.0);
  const [dx, setDx] = useState<number>(1.5);
  const [playing, setPlaying] = useState<boolean>(false);

  // f(x) = 0.4 x^2 + 0.5
  const f = (x: number) => 0.4 * x * x + 0.5;
  const fPrime = (x: number) => 0.8 * x;

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setDx((prev) => {
        if (prev <= 0.04) {
          setPlaying(false);
          return 0.02;
        }
        return Math.max(0.02, +(prev - 0.04).toFixed(2));
      });
    }, 45);
    return () => window.clearInterval(id);
  }, [playing]);

  const x1 = x0 + dx;
  const y0 = f(x0);
  const y1 = f(x1);
  const avgSlope = (y1 - y0) / dx;
  const instSlope = fPrime(x0);

  const W = 540;
  const H = 350;
  const scaleX = 85;
  const scaleY = 46;
  const ox = 150;
  const oy = 300;
  const toX = (x: number) => ox + x * scaleX;
  const toY = (y: number) => oy - y * scaleY;

  const buildCurve = () => {
    const pts: string[] = [];
    for (let x = -1.6; x <= 4.3; x += 0.1) {
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(f(x)).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  // Tangent line endpoints around x0
  const tLeftX = x0 - 1.5;
  const tRightX = x0 + 1.5;
  const tLeftY = y0 + instSlope * (tLeftX - x0);
  const tRightY = y0 + instSlope * (tRightX - x0);

  // Secant line extended
  const sLeftX = x0 - 0.8;
  const sRightX = x1 + 0.8;
  const sLeftY = y0 + avgSlope * (sLeftX - x0);
  const sRightY = y0 + avgSlope * (sRightX - x0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-4 text-xs font-medium text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-amber-600 inline-block" />
              할선 (평균변화율)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-blue-700 inline-block" />
              접선 (미분계수)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (dx <= 0.05) setDx(1.8);
                setPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {playing ? '일시정지' : 'Δx → 0 자동 축소'}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setX0(1.0);
                setDx(1.5);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              초기화
            </button>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200"
          role="img"
          aria-label="평균변화율에서 순간변화율 접선으로 수렴하는 그래프"
        >
          {[-1, 0, 1, 2, 3, 4].map((gx) => (
            <line
              key={`dx-${gx}`}
              x1={toX(gx)}
              y1={10}
              x2={toX(gx)}
              y2={H - 10}
              stroke={gx === 0 ? '#475569' : '#e2e8f0'}
              strokeWidth={gx === 0 ? 1.5 : 1}
            />
          ))}
          {[0, 1, 2, 3, 4, 5, 6].map((gy) => (
            <line
              key={`dy-${gy}`}
              x1={15}
              y1={toY(gy)}
              x2={W - 15}
              y2={toY(gy)}
              stroke={gy === 0 ? '#475569' : '#e2e8f0'}
              strokeWidth={gy === 0 ? 1.5 : 1}
            />
          ))}

          {/* Curve f(x) */}
          <path d={buildCurve()} fill="none" stroke="#0f172a" strokeWidth={2.5} />

          {/* Tangent Line */}
          <line x1={toX(tLeftX)} y1={toY(tLeftY)} x2={toX(tRightX)} y2={toY(tRightY)} stroke="#1d4ed8" strokeWidth={2.5} strokeDasharray="5 4" />

          {/* Secant Line */}
          <line x1={toX(sLeftX)} y1={toY(sLeftY)} x2={toX(sRightX)} y2={toY(sRightY)} stroke="#d97706" strokeWidth={2.5} />

          {/* Δx, Δy triangle */}
          <line x1={toX(x0)} y1={toY(y0)} x2={toX(x1)} y2={toY(y0)} stroke="#64748b" strokeWidth={1.5} strokeDasharray="3 3" />
          <line x1={toX(x1)} y1={toY(y0)} x2={toX(x1)} y2={toY(y1)} stroke="#64748b" strokeWidth={1.5} strokeDasharray="3 3" />

          {/* Points P and Q */}
          <circle cx={toX(x0)} cy={toY(y0)} r={6} fill="#1d4ed8" stroke="#ffffff" strokeWidth={2} />
          <text x={toX(x0) - 22} y={toY(y0) - 10} className="text-[12px] font-bold fill-blue-800">
            P
          </text>

          <circle cx={toX(x1)} cy={toY(y1)} r={6} fill="#d97706" stroke="#ffffff" strokeWidth={2} />
          <text x={toX(x1) + 8} y={toY(y1) - 8} className="text-[12px] font-bold fill-amber-700">
            Q
          </text>
        </svg>
      </div>

      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-1.5 text-sm font-semibold text-slate-800">
              <label htmlFor="der-x0">기준점 P 위치 x₀</label>
              <span className="font-mono text-blue-700 tabular-nums">x₀ = {x0.toFixed(1)}</span>
            </div>
            <input
              id="der-x0"
              type="range"
              min={-0.5}
              max={2.2}
              step={0.1}
              value={x0}
              onChange={(e) => setX0(parseFloat(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1.5 text-sm font-semibold text-slate-800">
              <label htmlFor="der-dx">두 점 사이 간격 Δx</label>
              <span className="font-mono text-amber-700 tabular-nums">Δx = {dx.toFixed(2)}</span>
            </div>
            <input
              id="der-dx"
              type="range"
              min={0.02}
              max={2.0}
              step={0.02}
              value={dx}
              onChange={(e) => {
                setPlaying(false);
                setDx(parseFloat(e.target.value));
              }}
              className="w-full accent-amber-600 cursor-pointer"
            />
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5 text-sm">
          <div className="text-xs font-semibold text-slate-500">기울기 비교 (f(x) = 0.4x² + 0.5)</div>
          <div className="flex justify-between">
            <span className="text-amber-800 font-medium">평균변화율 (PQ 기울기)</span>
            <span className="font-mono font-semibold text-amber-900 tabular-nums">{avgSlope.toFixed(3)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-blue-800 font-medium">순간변화율 f&apos;(x₀) (접선)</span>
            <span className="font-mono font-semibold text-blue-900 tabular-nums">{instSlope.toFixed(3)}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-slate-200">
            <span className="text-slate-600">기울기 오차</span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              {Math.abs(avgSlope - instSlope).toFixed(3)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. 정적분과 리만 합(넓이) 시뮬레이터                                          */
/* -------------------------------------------------------------------------- */
export const IntegralSimulator: React.FC = () => {
  const [nRect, setNRect] = useState<number>(6);
  const [upperB, setUpperB] = useState<number>(4.0);
  const a = 0.5;

  // f(x) = -0.35*(x - 2.5)^2 + 3.8
  const f = (x: number) => -0.35 * (x - 2.5) * (x - 2.5) + 3.8;
  // Antiderivative F(x) = -0.35/3 * (x - 2.5)^3 + 3.8x
  const F = (x: number) => (-0.35 / 3) * Math.pow(x - 2.5, 3) + 3.8 * x;

  const exactArea = F(upperB) - F(a);
  const dx = (upperB - a) / nRect;
  const rects = Array.from({length: nRect}, (_, i) => {
    const xMid = a + (i + 0.5) * dx;
    return {x: a + i * dx, w: dx, h: f(xMid)};
  });
  const approxArea = rects.reduce((acc, r) => acc + r.w * r.h, 0);

  const W = 540;
  const H = 340;
  const scaleX = 88;
  const scaleY = 55;
  const ox = 55;
  const oy = 290;
  const toX = (x: number) => ox + x * scaleX;
  const toY = (y: number) => oy - y * scaleY;

  const buildCurve = () => {
    const pts: string[] = [];
    for (let x = 0; x <= 5.2; x += 0.1) {
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(f(x)).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-3 text-sm font-medium text-slate-700">
          <span>
            구간 [{a}, {upperB.toFixed(1)}] 을 {nRect}개 직사각형으로 분할
          </span>
          <span className="font-mono text-xs text-slate-500 tabular-nums">Δx = {dx.toFixed(3)}</span>
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200"
          role="img"
          aria-label="정적분 직사각형 분할 근사 그래프"
        >
          {[0, 1, 2, 3, 4, 5].map((gx) => (
            <line
              key={`ix-${gx}`}
              x1={toX(gx)}
              y1={15}
              x2={toX(gx)}
              y2={H - 15}
              stroke={gx === 0 ? '#475569' : '#e2e8f0'}
              strokeWidth={gx === 0 ? 1.5 : 1}
            />
          ))}
          {[0, 1, 2, 3, 4].map((gy) => (
            <line
              key={`iy-${gy}`}
              x1={20}
              y1={toY(gy)}
              x2={W - 15}
              y2={toY(gy)}
              stroke={gy === 0 ? '#475569' : '#e2e8f0'}
              strokeWidth={gy === 0 ? 1.5 : 1}
            />
          ))}

          {/* Rectangles */}
          {rects.map((r, i) => (
            <rect
              key={i}
              x={toX(r.x)}
              y={toY(r.h)}
              width={r.w * scaleX}
              height={r.h * scaleY}
              fill="rgba(29, 78, 216, 0.22)"
              stroke="#1d4ed8"
              strokeWidth={nRect > 30 ? 0.6 : 1.2}
            />
          ))}

          {/* Curve */}
          <path d={buildCurve()} fill="none" stroke="#0f172a" strokeWidth={2.5} />

          <text x={toX(a) - 6} y={toY(0) + 18} className="text-[12px] font-mono fill-slate-700">
            a={a}
          </text>
          <text x={toX(upperB) - 10} y={toY(0) + 18} className="text-[12px] font-mono fill-blue-800 font-semibold">
            b={upperB.toFixed(1)}
          </text>
        </svg>
      </div>

      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-1.5 text-sm font-semibold text-slate-800">
              <label htmlFor="int-n">직사각형 개수 n</label>
              <span className="font-mono text-blue-700 tabular-nums">n = {nRect}개</span>
            </div>
            <input
              id="int-n"
              type="range"
              min={3}
              max={60}
              step={1}
              value={nRect}
              onChange={(e) => setNRect(parseInt(e.target.value, 10))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1.5 text-sm font-semibold text-slate-800">
              <label htmlFor="int-b">적분 끝점 b</label>
              <span className="font-mono text-slate-800 tabular-nums">b = {upperB.toFixed(1)}</span>
            </div>
            <input
              id="int-b"
              type="range"
              min={1.5}
              max={4.8}
              step={0.1}
              value={upperB}
              onChange={(e) => setUpperB(parseFloat(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-600">직사각형 넓이 합 (근사)</span>
            <span className="font-mono font-semibold text-blue-800 tabular-nums">{approxArea.toFixed(4)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">
              정확한 정적분 <MathFormula math="\int_a^b f(x)dx" />
            </span>
            <span className="font-mono font-semibold text-emerald-800 tabular-nums">{exactArea.toFixed(4)}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-slate-200">
            <span className="text-slate-600">오차</span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              {Math.abs(approxArea - exactArea).toFixed(5)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
