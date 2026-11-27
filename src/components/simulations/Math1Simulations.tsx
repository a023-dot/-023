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
/* 2. 삼각함수 단위원 + 사인 파동 시뮬레이터                                     */
/* -------------------------------------------------------------------------- */
export const TrigGraphSimulator: React.FC = () => {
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
  const sinVal = Math.sin(rad);
  const cosVal = Math.cos(rad);
  const waveY = amp * Math.sin(freq * rad);

  const cx = 115;
  const cy = 180;
  const r = 75;
  const px = cx + r * cosVal;
  const py = cy - r * sinVal;

  const waveStartX = 245;
  const waveWidth = 290;
  const waveScaleY = 55;

  const buildWavePath = () => {
    const pts: string[] = [];
    for (let d = 0; d <= 360; d += 4) {
      const th = (d * Math.PI) / 180;
      const wx = waveStartX + (d / 360) * waveWidth;
      const wy = cy - amp * Math.sin(freq * th) * waveScaleY;
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${wx.toFixed(1)} ${wy.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const curWaveX = waveStartX + (deg / 360) * waveWidth;
  const curWaveY = cy - waveY * waveScaleY;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="text-sm font-medium text-slate-700">
            단위원의 세로 높이(<MathFormula math="\sin\theta" />) → 파동 그래프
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
          viewBox="0 0 560 360"
          className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200"
          role="img"
          aria-label="단위원과 삼각함수 사인 파동 연결 시뮬레이션"
        >
          {/* Circle Axes */}
          <line x1={25} y1={cy} x2={205} y2={cy} stroke="#94a3b8" strokeWidth={1.2} />
          <line x1={cx} y1={80} x2={cx} y2={280} stroke="#94a3b8" strokeWidth={1.2} />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#334155" strokeWidth={2} />

          {/* Radius & Triangle */}
          <line x1={cx} y1={cy} x2={px} y2={py} stroke="#0f172a" strokeWidth={2.5} />
          <line x1={cx} y1={cy} x2={px} y2={cy} stroke="#047857" strokeWidth={2.5} />
          <line x1={px} y1={cy} x2={px} y2={py} stroke="#1d4ed8" strokeWidth={3} />
          <circle cx={px} cy={py} r={6} fill="#1d4ed8" stroke="#ffffff" strokeWidth={2} />

          {/* Wave Axes */}
          <line x1={waveStartX} y1={cy} x2={waveStartX + waveWidth + 10} y2={cy} stroke="#94a3b8" strokeWidth={1.2} />
          <line x1={waveStartX} y1={45} x2={waveStartX} y2={315} stroke="#94a3b8" strokeWidth={1.2} />

          {/* Guide ticks: pi, 2pi */}
          <line x1={waveStartX + waveWidth / 2} y1={cy - 5} x2={waveStartX + waveWidth / 2} y2={cy + 5} stroke="#475569" strokeWidth={1.5} />
          <text x={waveStartX + waveWidth / 2 - 5} y={cy + 20} className="text-[12px] fill-slate-600 font-medium">
            π
          </text>
          <line x1={waveStartX + waveWidth} y1={cy - 5} x2={waveStartX + waveWidth} y2={cy + 5} stroke="#475569" strokeWidth={1.5} />
          <text x={waveStartX + waveWidth - 9} y={cy + 20} className="text-[12px] fill-slate-600 font-medium">
            2π
          </text>

          {/* Dashed connection when A=1, B=1 */}
          {Math.abs(amp - 1) < 0.05 && Math.abs(freq - 1) < 0.05 && (
            <line x1={px} y1={py} x2={curWaveX} y2={curWaveY} stroke="#93c5fd" strokeWidth={1.5} strokeDasharray="4 4" />
          )}

          {/* Sine wave */}
          <path d={buildWavePath()} fill="none" stroke="#1d4ed8" strokeWidth={3} />
          <line x1={curWaveX} y1={cy} x2={curWaveX} y2={curWaveY} stroke="#1d4ed8" strokeWidth={2} strokeDasharray="3 3" />
          <circle cx={curWaveX} cy={curWaveY} r={6} fill="#1d4ed8" stroke="#ffffff" strokeWidth={2} />

          <text x={cx - 32} y={305} className="text-[12px] font-semibold fill-slate-700">
            단위원 (r = 1)
          </text>
          <text x={waveStartX + 72} y={305} className="text-[12px] font-semibold fill-slate-700">
            y = {amp.toFixed(1)} sin({freq.toFixed(1)}x)
          </text>
        </svg>
      </div>

      {/* Controls */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="trig-deg" className="text-sm font-semibold text-slate-800">
                회전 각도 <MathFormula math="\theta" />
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
              {[30, 45, 60, 90, 150, 210, 300].map((preset) => (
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

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="trig-amp" className="text-sm font-semibold text-slate-800">
                진폭 <MathFormula math="A" /> (최대 높이)
              </label>
              <span className="font-mono text-sm font-semibold text-slate-800 tabular-nums">
                A = {amp.toFixed(1)}
              </span>
            </div>
            <input
              id="trig-amp"
              type="range"
              min={0.5}
              max={2.0}
              step={0.1}
              value={amp}
              onChange={(e) => setAmp(parseFloat(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="trig-freq" className="text-sm font-semibold text-slate-800">
                각속도 <MathFormula math="B" /> (주기: {(2 / freq).toFixed(2)}π)
              </label>
              <span className="font-mono text-sm font-semibold text-slate-800 tabular-nums">
                B = {freq.toFixed(1)}
              </span>
            </div>
            <input
              id="trig-freq"
              type="range"
              min={0.5}
              max={3.0}
              step={0.5}
              value={freq}
              onChange={(e) => setFreq(parseFloat(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-blue-800 font-medium">단위원 높이 sin(θ)</span>
            <span className="font-mono font-semibold text-blue-900 tabular-nums">{sinVal.toFixed(3)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-emerald-800 font-medium">단위원 밑변 cos(θ)</span>
            <span className="font-mono font-semibold text-emerald-900 tabular-nums">{cosVal.toFixed(3)}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-slate-200">
            <span className="text-slate-700 font-medium">파동 y = A sin(Bx) 값</span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">{waveY.toFixed(3)}</span>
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
