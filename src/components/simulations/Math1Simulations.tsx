import React, {useEffect, useState} from 'react';
import {Pause, Play, RotateCcw} from 'lucide-react';
import {MathFormula} from '../MathText';

/* -------------------------------------------------------------------------- */
/* 1. 지수함수와 로그함수 시뮬레이터                                              */
/* -------------------------------------------------------------------------- */
export const ExpLogSimulator: React.FC = () => {
  const [base, setBase] = useState<number>(2.0);
  const [probeX, setProbeX] = useState<number>(1.5);
  const [showSymmetry, setShowSymmetry] = useState<boolean>(true);

  const safeBase = Math.abs(base - 1) < 0.12 ? (base >= 1 ? 1.2 : 0.8) : base;
  const expY = Math.pow(safeBase, probeX);

  const W = 560;
  const H = 380;
  const minC = -4;
  const maxC = 6;
  const scale = 36;
  const ox = 210;
  const oy = 240;

  const toX = (x: number) => ox + x * scale;
  const toY = (y: number) => oy - y * scale;

  const buildExpPath = () => {
    const pts: string[] = [];
    for (let x = -4.5; x <= 6.2; x += 0.1) {
      const y = Math.pow(safeBase, x);
      if (y > -5 && y < 7.2) {
        pts.push(`${pts.length === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
      }
    }
    return pts.join(' ');
  };

  const buildLogPath = () => {
    const pts: string[] = [];
    for (let t = -4.5; t <= 6.2; t += 0.1) {
      const x = Math.pow(safeBase, t);
      const y = t;
      if (x > 0.02 && x < 9.5 && y > -4.5 && y < 6.5) {
        pts.push(`${pts.length === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
      }
    }
    return pts.join(' ');
  };

  const gridLines = [];
  for (let i = minC; i <= 8; i++) {
    gridLines.push(i);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-4 text-sm font-medium text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-blue-700 inline-block" />
              지수 <MathFormula math="y=a^x" />
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-emerald-700 inline-block" />
              로그 <MathFormula math="y=\log_a x" />
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowSymmetry((s) => !s)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              showSymmetry
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            {showSymmetry ? 'y = x 대칭선 숨기기' : 'y = x 대칭선 보기'}
          </button>
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200"
          role="img"
          aria-label="지수함수와 로그함수 역함수 대칭 그래프"
        >
          {/* Grid */}
          {gridLines.map((i) => (
            <g key={i}>
              <line
                x1={toX(i)}
                y1={0}
                x2={toX(i)}
                y2={H}
                stroke={i === 0 ? '#475569' : '#e2e8f0'}
                strokeWidth={i === 0 ? 1.5 : 1}
              />
              {i >= -3 && i <= 6 && (
                <line
                  x1={0}
                  y1={toY(i)}
                  x2={W}
                  y2={toY(i)}
                  stroke={i === 0 ? '#475569' : '#e2e8f0'}
                  strokeWidth={i === 0 ? 1.5 : 1}
                />
              )}
            </g>
          ))}

          {/* Symmetry y = x */}
          {showSymmetry && (
            <line
              x1={toX(-4)}
              y1={toY(-4)}
              x2={toX(6)}
              y2={toY(6)}
              stroke="#94a3b8"
              strokeWidth={1.5}
              strokeDasharray="6 5"
            />
          )}

          {/* Curves */}
          <path d={buildExpPath()} fill="none" stroke="#1d4ed8" strokeWidth={3} />
          <path d={buildLogPath()} fill="none" stroke="#047857" strokeWidth={3} />

          {/* Reflected points */}
          {expY <= 6.5 && expY >= -3.5 && (
            <>
              {showSymmetry && (
                <line
                  x1={toX(probeX)}
                  y1={toY(expY)}
                  x2={toX(expY)}
                  y2={toY(probeX)}
                  stroke="#64748b"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                />
              )}
              <circle cx={toX(probeX)} cy={toY(expY)} r={6} fill="#1d4ed8" stroke="#ffffff" strokeWidth={2} />
              <text
                x={toX(probeX) + 10}
                y={toY(expY) - 8}
                className="text-[12px] font-semibold fill-blue-800 tabular-nums"
              >
                ({probeX.toFixed(1)}, {expY.toFixed(2)})
              </text>

              <circle cx={toX(expY)} cy={toY(probeX)} r={6} fill="#047857" stroke="#ffffff" strokeWidth={2} />
              <text
                x={toX(expY) + 10}
                y={toY(probeX) + 16}
                className="text-[12px] font-semibold fill-emerald-800 tabular-nums"
              >
                ({expY.toFixed(2)}, {probeX.toFixed(1)})
              </text>
            </>
          )}

          {/* Fixed anchor points */}
          <circle cx={toX(0)} cy={toY(1)} r={4} fill="#1e293b" />
          <text x={toX(0) - 36} y={toY(1) - 8} className="text-[11px] fill-slate-700 font-medium">
            (0, 1)
          </text>
          <circle cx={toX(1)} cy={toY(0)} r={4} fill="#1e293b" />
          <text x={toX(1) - 6} y={toY(0) + 18} className="text-[11px] fill-slate-700 font-medium">
            (1, 0)
          </text>
        </svg>
      </div>

      {/* Controls & Live Readout */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-5">
        <div className="space-y-5">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="exp-base" className="text-sm font-semibold text-slate-800">
                밑 <MathFormula math="a" /> 조절
              </label>
              <span className="font-mono text-sm font-semibold text-blue-700 tabular-nums">
                a = {safeBase.toFixed(1)} ({safeBase > 1 ? '증가' : '감소'})
              </span>
            </div>
            <input
              id="exp-base"
              type="range"
              min={0.3}
              max={3.5}
              step={0.1}
              value={base}
              onChange={(e) => setBase(parseFloat(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0.3 (감소함수)</span>
              <span>1.0 제외</span>
              <span>3.5 (급격히 증가)</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="exp-probe" className="text-sm font-semibold text-slate-800">
                입력값 <MathFormula math="x_0" /> 이동
              </label>
              <span className="font-mono text-sm font-semibold text-slate-800 tabular-nums">
                x₀ = {probeX.toFixed(1)}
              </span>
            </div>
            <input
              id="exp-probe"
              type="range"
              min={-2.0}
              max={2.4}
              step={0.1}
              value={probeX}
              onChange={(e) => setProbeX(parseFloat(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
          <div className="text-xs font-semibold text-slate-500">실시간 좌표 대칭 확인</div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-blue-800 font-medium">지수함수 위의 점</span>
            <span className="font-mono font-semibold text-blue-900 tabular-nums">
              ({probeX.toFixed(1)}, {expY.toFixed(2)})
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-emerald-800 font-medium">로그함수 위의 점</span>
            <span className="font-mono font-semibold text-emerald-900 tabular-nums">
              ({expY.toFixed(2)}, {probeX.toFixed(1)})
            </span>
          </div>
          <div className="pt-2 border-t border-slate-200 text-sm text-slate-700 leading-relaxed">
            <MathFormula
              math={`${safeBase.toFixed(1)}^{${probeX.toFixed(1)}} = ${expY.toFixed(2)} \\iff \\log_{${safeBase.toFixed(1)}} ${expY.toFixed(2)} = ${probeX.toFixed(1)}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. 삼각함수 단위원 + sin / cos / tan 그래프 정확한 기하 연결 시뮬레이터         */
/* -------------------------------------------------------------------------- */
export const TrigGraphSimulator: React.FC = () => {
  const [trigFn, setTrigFn] = useState<'sin' | 'cos' | 'tan'>('sin');
  const [deg, setDeg] = useState<number>(45);
  const [amp, setAmp] = useState<number>(1.0);
  const [freq, setFreq] = useState<number>(1.0);
  const [playing, setPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setDeg((prev) => (prev + 2) % 360);
    }, 30);
    return () => window.clearInterval(id);
  }, [playing]);

  const rad = (deg * Math.PI) / 180;
  // Angle used on the circle matches B*theta so the circle point directly maps to f(Bx)
  const effectiveRad = freq * rad;
  const sinVal = Math.sin(effectiveRad);
  const cosVal = Math.cos(effectiveRad);
  const isTanAsymptote = Math.abs(cosVal) < 0.04;
  const tanVal = isTanAsymptote ? (sinVal >= 0 ? 99 : -99) : Math.tan(effectiveRad);

  const curFnVal =
    trigFn === 'sin'
      ? amp * sinVal
      : trigFn === 'cos'
        ? amp * cosVal
        : amp * tanVal;

  // Exact 1:1 vertical pixel scale between circle and wave!
  const unitPx = 62;
  const cx = 110;
  const cy = 185;
  // For sin and cos, scaling radius to amp * unitPx keeps horizontal projection exact for ANY A!
  // For tan, keep unit circle r = unitPx so the tangent line x = 1 stays clearly inside the view.
  const circleR = trigFn === 'tan' ? unitPx : unitPx * amp;

  const px = cx + circleR * cosVal;
  const py = cy - circleR * sinVal;

  const waveStartX = 245;
  const waveWidth = 295;

  const evalWave = (th: number) => {
    if (trigFn === 'sin') return amp * Math.sin(freq * th);
    if (trigFn === 'cos') return amp * Math.cos(freq * th);
    const c = Math.cos(freq * th);
    if (Math.abs(c) < 0.045) return null;
    const t = amp * Math.tan(freq * th);
    return Math.abs(t) > 2.6 ? null : t;
  };

  const buildWaveSegments = () => {
    const paths: string[] = [];
    let currentPts: string[] = [];
    for (let d = 0; d <= 360; d += 2) {
      const th = (d * Math.PI) / 180;
      const val = evalWave(th);
      if (val === null) {
        if (currentPts.length > 1) paths.push(currentPts.join(' '));
        currentPts = [];
      } else {
        const wx = waveStartX + (d / 360) * waveWidth;
        const wy = cy - val * unitPx;
        currentPts.push(`${currentPts.length === 0 ? 'M' : 'L'} ${wx.toFixed(1)} ${wy.toFixed(1)}`);
      }
    }
    if (currentPts.length > 1) paths.push(currentPts.join(' '));
    return paths;
  };

  const curWaveX = waveStartX + (deg / 360) * waveWidth;
  const clampedWaveY = Math.max(-2.5, Math.min(2.5, curFnVal));
  const curWaveY = cy - clampedWaveY * unitPx;

  // Tangent line intersection point (1, tan(effectiveRad)) on x = cx + unitPx
  const tanIntersectY = cy - Math.max(-2.5, Math.min(2.5, tanVal)) * unitPx;

  // Arc path for angle wedge inside circle
  const arcR = 22;
  const arcEndX = cx + arcR * Math.cos(effectiveRad);
  const arcEndY = cy - arcR * Math.sin(effectiveRad);
  const normEffDeg = (((freq * deg) % 360) + 360) % 360;
  const largeArc = normEffDeg > 180 ? 1 : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="inline-flex p-1 bg-slate-100 rounded-lg">
            {(
              [
                {id: 'sin', label: 'sin (세로 높이)'},
                {id: 'cos', label: 'cos (가로 좌표)'},
                {id: 'tan', label: 'tan (접선 길이)'},
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setTrigFn(tab.id);
                  if (tab.id === 'tan') setAmp(1.0);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  trigFn === tab.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {playing ? '일시정지' : '회전 재생'}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setDeg(45);
                setAmp(1.0);
                setFreq(1.0);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              초기화
            </button>
          </div>
        </div>

        <svg
          viewBox="0 0 560 370"
          className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200"
          role="img"
          aria-label="단위원과 사인 코사인 탄젠트 그래프 기하 연결 시뮬레이션"
        >
          {/* Horizontal reference lines y = +1, -1 aligned across BOTH circle & wave */}
          <line x1={20} y1={cy - unitPx} x2={545} y2={cy - unitPx} stroke="#e2e8f0" strokeWidth={1} strokeDasharray="3 3" />
          <line x1={20} y1={cy + unitPx} x2={545} y2={cy + unitPx} stroke="#e2e8f0" strokeWidth={1} strokeDasharray="3 3" />
          <text x={232} y={cy - unitPx + 4} className="text-[10px] font-mono fill-slate-500">1</text>
          <text x={227} y={cy + unitPx + 4} className="text-[10px] font-mono fill-slate-500">-1</text>

          {/* Circle Axes */}
          <line x1={20} y1={cy} x2={205} y2={cy} stroke="#94a3b8" strokeWidth={1.2} />
          <line x1={cx} y1={30} x2={cx} y2={335} stroke="#94a3b8" strokeWidth={1.2} />
          <circle cx={cx} cy={cy} r={circleR} fill="none" stroke="#334155" strokeWidth={2} />

          {/* Angle wedge */}
          {normEffDeg > 2 && normEffDeg < 358 && (
            <path
              d={`M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${largeArc} 0 ${arcEndX.toFixed(1)} ${arcEndY.toFixed(1)}`}
              fill="none"
              stroke="#64748b"
              strokeWidth={1.5}
            />
          )}

          {/* Triangle components inside circle */}
          <line x1={cx} y1={cy} x2={px} y2={py} stroke="#0f172a" strokeWidth={2.2} />
          <line
            x1={cx}
            y1={cy}
            x2={px}
            y2={cy}
            stroke="#047857"
            strokeWidth={trigFn === 'cos' ? 3.5 : 1.8}
            strokeOpacity={trigFn === 'cos' ? 1 : 0.45}
          />
          <line
            x1={px}
            y1={cy}
            x2={px}
            y2={py}
            stroke="#1d4ed8"
            strokeWidth={trigFn === 'sin' ? 3.5 : 1.8}
            strokeOpacity={trigFn === 'sin' ? 1 : 0.45}
          />

          {/* Mode-specific exact geometric bridge! */}
          {trigFn === 'sin' && (
            <line
              x1={px}
              y1={py}
              x2={curWaveX}
              y2={curWaveY}
              stroke="#3b82f6"
              strokeWidth={1.6}
              strokeDasharray="4 4"
            />
          )}

          {trigFn === 'cos' && (
            <>
              {/* Transfer horizontal cos segment onto vertical axis at x=cx */}
              <line
                x1={cx}
                y1={cy}
                x2={cx}
                y2={cy - circleR * cosVal}
                stroke="#047857"
                strokeWidth={3}
                strokeDasharray="2 2"
              />
              <path
                d={`M ${px.toFixed(1)} ${cy} A ${(Math.abs(px - cx)).toFixed(1)} ${(Math.abs(px - cx)).toFixed(1)} 0 0 ${cosVal >= 0 ? 0 : 1} ${cx} ${(cy - circleR * cosVal).toFixed(1)}`}
                fill="none"
                stroke="#10b981"
                strokeWidth={1.3}
                strokeDasharray="3 3"
              />
              <circle cx={cx} cy={cy - circleR * cosVal} r={4} fill="#047857" />
              <line
                x1={cx}
                y1={cy - circleR * cosVal}
                x2={curWaveX}
                y2={curWaveY}
                stroke="#10b981"
                strokeWidth={1.6}
                strokeDasharray="4 4"
              />
            </>
          )}

          {trigFn === 'tan' && (
            <>
              {/* Tangent line x = cx + unitPx */}
              <line x1={cx + unitPx} y1={25} x2={cx + unitPx} y2={345} stroke="#d97706" strokeWidth={1.5} strokeDasharray="4 3" />
              {!isTanAsymptote && (
                <>
                  {/* Ray from origin through P to tangent line */}
                  <line
                    x1={cx}
                    y1={cy}
                    x2={cx + unitPx}
                    y2={tanIntersectY}
                    stroke="#64748b"
                    strokeWidth={1.5}
                    strokeDasharray="3 3"
                  />
                  {/* Exact tangent segment on x = 1 */}
                  <line
                    x1={cx + unitPx}
                    y1={cy}
                    x2={cx + unitPx}
                    y2={tanIntersectY}
                    stroke="#d97706"
                    strokeWidth={3.5}
                  />
                  <circle cx={cx + unitPx} cy={tanIntersectY} r={4.5} fill="#d97706" />
                  {Math.abs(tanVal) <= 2.5 && (
                    <line
                      x1={cx + unitPx}
                      y1={tanIntersectY}
                      x2={curWaveX}
                      y2={curWaveY}
                      stroke="#f59e0b"
                      strokeWidth={1.6}
                      strokeDasharray="4 4"
                    />
                  )}
                </>
              )}
            </>
          )}

          <circle cx={px} cy={py} r={5.5} fill="#0f172a" stroke="#ffffff" strokeWidth={2} />

          {/* Wave Axes */}
          <line x1={waveStartX} y1={cy} x2={waveStartX + waveWidth + 10} y2={cy} stroke="#94a3b8" strokeWidth={1.2} />
          <line x1={waveStartX} y1={25} x2={waveStartX} y2={345} stroke="#94a3b8" strokeWidth={1.2} />

          {/* Ticks: pi/2, pi, 3pi/2, 2pi */}
          {[
            {frac: 0.25, label: 'π/2'},
            {frac: 0.5, label: 'π'},
            {frac: 0.75, label: '3π/2'},
            {frac: 1.0, label: '2π'},
          ].map((tk) => (
            <g key={tk.label}>
              <line
                x1={waveStartX + waveWidth * tk.frac}
                y1={cy - 4}
                x2={waveStartX + waveWidth * tk.frac}
                y2={cy + 4}
                stroke="#475569"
                strokeWidth={1.5}
              />
              <text
                x={waveStartX + waveWidth * tk.frac}
                y={cy + 18}
                textAnchor="middle"
                className="text-[11px] fill-slate-600 font-medium"
              >
                {tk.label}
              </text>
            </g>
          ))}

          {/* Tangent Asymptotes at cos(Bx) = 0 */}
          {trigFn === 'tan' &&
            [0.5, 1.5, 2.5, 3.5].map((k) => {
              const xFrac = k / (2 * freq);
              if (xFrac > 1.02) return null;
              const ax = waveStartX + xFrac * waveWidth;
              return (
                <line
                  key={`asym-${k}`}
                  x1={ax}
                  y1={25}
                  x2={ax}
                  y2={345}
                  stroke="#fca5a5"
                  strokeWidth={1.2}
                  strokeDasharray="4 4"
                />
              );
            })}

          {/* Wave Curve Segments */}
          {buildWaveSegments().map((dStr, i) => (
            <path
              key={i}
              d={dStr}
              fill="none"
              stroke={trigFn === 'sin' ? '#1d4ed8' : trigFn === 'cos' ? '#047857' : '#d97706'}
              strokeWidth={3}
            />
          ))}

          {/* Current Point on Wave */}
          {!(trigFn === 'tan' && (isTanAsymptote || Math.abs(tanVal) > 2.5)) && (
            <>
              <line
                x1={curWaveX}
                y1={cy}
                x2={curWaveX}
                y2={curWaveY}
                stroke={trigFn === 'sin' ? '#1d4ed8' : trigFn === 'cos' ? '#047857' : '#d97706'}
                strokeWidth={2}
                strokeDasharray="3 3"
              />
              <circle
                cx={curWaveX}
                cy={curWaveY}
                r={6}
                fill={trigFn === 'sin' ? '#1d4ed8' : trigFn === 'cos' ? '#047857' : '#d97706'}
                stroke="#ffffff"
                strokeWidth={2}
              />
            </>
          )}

          <text x={cx} y={356} textAnchor="middle" className="text-[12px] font-semibold fill-slate-700">
            {trigFn === 'tan' ? '단위원 (r=1) & 접선 x=1' : `반지름 r = ${amp.toFixed(1)} 인 원`}
          </text>
          <text x={waveStartX + waveWidth / 2} y={356} textAnchor="middle" className="text-[12px] font-semibold fill-slate-700">
            y = {amp !== 1 && trigFn !== 'tan' ? `${amp.toFixed(1)}` : ''}
            {trigFn}({freq === 1 ? 'x' : `${freq.toFixed(1)}x`})
          </text>
        </svg>
      </div>

      {/* Controls */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="trig-deg" className="text-sm font-semibold text-slate-800">
                각도 <MathFormula math="\theta" />
              </label>
              <span className="font-mono text-sm font-semibold text-blue-700 tabular-nums">
                {deg}° ({(deg / 180).toFixed(2)}π rad)
              </span>
            </div>
            <input
              id="trig-deg"
              type="range"
              min={0}
              max={360}
              step={1}
              value={deg}
              onChange={(e) => {
                setPlaying(false);
                setDeg(parseInt(e.target.value, 10));
              }}
              className="w-full accent-blue-700 cursor-pointer"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {[0, 30, 45, 60, 90, 135, 180, 270].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setDeg(preset);
                  }}
                  className={`px-2.5 py-1 text-xs font-mono rounded-md border transition-colors ${
                    deg === preset
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {preset}°
                </button>
              ))}
            </div>
          </div>

          {trigFn !== 'tan' && (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="trig-amp" className="text-sm font-semibold text-slate-800">
                  진폭 (원 반지름) <MathFormula math="A" />
                </label>
                <span className="font-mono text-sm font-semibold text-slate-800 tabular-nums">
                  A = {amp.toFixed(1)}
                </span>
              </div>
              <input
                id="trig-amp"
                type="range"
                min={0.5}
                max={1.5}
                step={0.1}
                value={amp}
                onChange={(e) => setAmp(parseFloat(e.target.value))}
                className="w-full accent-blue-700 cursor-pointer"
              />
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="trig-freq" className="text-sm font-semibold text-slate-800">
                각속도 <MathFormula math="B" /> (주기: {((trigFn === 'tan' ? 1 : 2) / freq).toFixed(2)}π)
              </label>
              <span className="font-mono text-sm font-semibold text-slate-800 tabular-nums">
                B = {freq.toFixed(1)}
              </span>
            </div>
            <input
              id="trig-freq"
              type="range"
              min={0.5}
              max={2.0}
              step={0.5}
              value={freq}
              onChange={(e) => setFreq(parseFloat(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-blue-800 font-medium">세로 높이 sin({(freq * deg).toFixed(0)}°)</span>
            <span className="font-mono font-semibold text-blue-900 tabular-nums">{sinVal.toFixed(3)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-emerald-800 font-medium">가로 위치 cos({(freq * deg).toFixed(0)}°)</span>
            <span className="font-mono font-semibold text-emerald-900 tabular-nums">{cosVal.toFixed(3)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-amber-800 font-medium">접선 길이 tan({(freq * deg).toFixed(0)}°)</span>
            <span className="font-mono font-semibold text-amber-900 tabular-nums">
              {isTanAsymptote ? '정의 안 됨 (점근선)' : tanVal.toFixed(3)}
            </span>
          </div>
          <div className="pt-2 border-t border-slate-200 text-xs text-slate-600 leading-relaxed">
            {trigFn === 'sin' &&
              '원 위 점의 세로 높이가 점선을 따라 그대로 사인 그래프의 높이가 됩니다.'}
            {trigFn === 'cos' &&
              '원 위 점의 가로 좌표(초록 막대)를 90° 세워서 옮기면 코사인 그래프의 높이가 됩니다.'}
            {trigFn === 'tan' &&
              'x=1 접선과 원점 직선이 만나는 주황색 세로 길이가 탄젠트 값이며, 90°·270°에서는 평행해져서 무한대로 발산합니다.'}
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. 등차수열과 등비수열 시각화 시뮬레이터                                       */
/* -------------------------------------------------------------------------- */
export const SequencesSimulator: React.FC = () => {
  const [mode, setMode] = useState<'arith' | 'geom'>('arith');
  const [a1, setA1] = useState<number>(2);
  const [stepParam, setStepParam] = useState<number>(2); // d for arith, r for geom
  const [nCount, setNCount] = useState<number>(6);
  const [showGaussMirror, setShowGaussMirror] = useState<boolean>(true);

  const terms = Array.from({length: nCount}, (_, i) =>
    mode === 'arith' ? a1 + i * stepParam : a1 * Math.pow(stepParam, i),
  );
  const sum = terms.reduce((acc, v) => acc + v, 0);
  const maxTerm = Math.max(...terms, 1);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="inline-flex p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setMode('arith');
                setStepParam(2);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                mode === 'arith' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              등차수열 (일정한 차 +d)
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('geom');
                setStepParam(2);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                mode === 'geom' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              등비수열 (일정한 비 ×r)
            </button>
          </div>

          {mode === 'arith' && (
            <button
              type="button"
              onClick={() => setShowGaussMirror((m) => !m)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                showGaussMirror
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {showGaussMirror ? '뒤집어 붙인 합 끄기' : '뒤집어 붙여 직사각형 보기'}
            </button>
          )}
        </div>

        {/* Bar Visual Canvas */}
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 min-h-[290px] flex flex-col justify-end">
          <div className="flex items-end gap-2.5 h-56">
            {terms.map((val, idx) => {
              const mirrorVal = terms[terms.length - 1 - idx];
              const denom = mode === 'arith' && showGaussMirror ? a1 + terms[terms.length - 1] : maxTerm;
              const hPct = Math.min(100, Math.max(4, (val / Math.max(denom, 1)) * 100));
              const mPct = Math.min(100 - hPct, Math.max(0, (mirrorVal / Math.max(denom, 1)) * 100));

              return (
                <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end">
                  <div className="w-full max-w-[56px] flex flex-col-reverse h-full justify-start">
                    <div
                      style={{height: `${hPct}%`}}
                      className="w-full bg-blue-700 rounded-t-sm flex items-center justify-center text-[11px] font-mono font-semibold text-white tabular-nums transition-all duration-150"
                    >
                      {val % 1 === 0 ? val : val.toFixed(1)}
                    </div>
                    {mode === 'arith' && showGaussMirror && (
                      <div
                        style={{height: `${mPct}%`}}
                        className="w-full bg-sky-200 border border-sky-400 border-b-0 rounded-t-sm flex items-center justify-center text-[11px] font-mono font-semibold text-sky-900 tabular-nums transition-all duration-150"
                      >
                        {mirrorVal % 1 === 0 ? mirrorVal : mirrorVal.toFixed(1)}
                      </div>
                    )}
                  </div>
                  <span className="mt-2 text-xs font-mono text-slate-600 tabular-nums">
                    a{idx + 1}
                  </span>
                </div>
              );
            })}
          </div>
          {mode === 'arith' && showGaussMirror && (
            <p className="mt-3 text-xs text-slate-600 text-center">
              파란 계단(원래 수열) + 하늘색 계단(거꾸로 뒤집은 수열) = 모든 세로줄 높이{' '}
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {a1} + {terms[terms.length - 1]} = {a1 + terms[terms.length - 1]}
              </span>
              로 균일한 직사각형!
            </p>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-1.5 text-sm font-semibold text-slate-800">
              <label htmlFor="seq-a1">첫째항 a₁</label>
              <span className="font-mono text-blue-700 tabular-nums">a₁ = {a1}</span>
            </div>
            <input
              id="seq-a1"
              type="range"
              min={1}
              max={6}
              step={1}
              value={a1}
              onChange={(e) => setA1(parseInt(e.target.value, 10))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1.5 text-sm font-semibold text-slate-800">
              <label htmlFor="seq-step">
                {mode === 'arith' ? '공차 d (더하는 값)' : '공비 r (곱하는 배율)'}
              </label>
              <span className="font-mono text-blue-700 tabular-nums">
                {mode === 'arith' ? `d = ${stepParam}` : `r = ${stepParam}`}
              </span>
            </div>
            <input
              id="seq-step"
              type="range"
              min={mode === 'arith' ? 1 : 1.5}
              max={mode === 'arith' ? 5 : 3}
              step={mode === 'arith' ? 1 : 0.5}
              value={stepParam}
              onChange={(e) => setStepParam(parseFloat(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1.5 text-sm font-semibold text-slate-800">
              <label htmlFor="seq-n">항의 개수 n</label>
              <span className="font-mono text-slate-800 tabular-nums">n = {nCount}개</span>
            </div>
            <input
              id="seq-n"
              type="range"
              min={3}
              max={8}
              step={1}
              value={nCount}
              onChange={(e) => setNCount(parseInt(e.target.value, 10))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-600">마지막 항 aₙ</span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              {terms[terms.length - 1].toFixed(mode === 'geom' && stepParam % 1 !== 0 ? 2 : 0)}
            </span>
          </div>
          <div className="flex justify-between pt-2 border-t border-slate-200">
            <span className="text-blue-800 font-semibold">총합 Sₙ</span>
            <span className="font-mono text-base font-bold text-blue-800 tabular-nums">
              {sum.toFixed(mode === 'geom' && stepParam % 1 !== 0 ? 2 : 0)}
            </span>
          </div>
          <div className="pt-1 text-slate-700">
            {mode === 'arith' ? (
              <MathFormula
                math={`S_${nCount} = \\frac{${nCount}(${a1} + ${terms[terms.length - 1]})}{2} = ${sum}`}
              />
            ) : (
              <MathFormula
                math={`S_${nCount} = \\frac{${a1}(${stepParam}^{${nCount}} - 1)}{${stepParam} - 1} = ${sum.toFixed(1)}`}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
