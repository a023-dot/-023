import React, {useRef, useState} from 'react';
import {RotateCcw} from 'lucide-react';
import {MathFormula} from '../MathText';

/* -------------------------------------------------------------------------- */
/* 7. 사인법칙 & 코사인법칙 (외접원 위 삼각형 꼭짓점 직접 드래그!)                   */
/* -------------------------------------------------------------------------- */
export const LawSinCosSimulator: React.FC = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  // Angles in degrees on circumcircle (radius R = 135px -> displayed as R = 5.0 units)
  const [anglesDeg, setAnglesDeg] = useState<[number, number, number]>([250, 30, 145]);
  const [draggingIdx, setDraggingIdx] = useState<number | null>(null);
  const [showDiameterHint, setShowDiameterHint] = useState<boolean>(false);

  const cx = 270;
  const cy = 185;
  const rPx = 135;
  const rUnit = 5.0; // Real unit radius R = 5

  const pts = anglesDeg.map((deg) => {
    const rad = (deg * Math.PI) / 180;
    return {
      x: cx + rPx * Math.cos(rad),
      y: cy - rPx * Math.sin(rad),
    };
  });

  const distPx = (p1: {x: number; y: number}, p2: {x: number; y: number}) =>
    Math.hypot(p1.x - p2.x, p1.y - p2.y);

  const aLen = (distPx(pts[1], pts[2]) / rPx) * rUnit;
  const bLen = (distPx(pts[0], pts[2]) / rPx) * rUnit;
  const cLen = (distPx(pts[0], pts[1]) / rPx) * rUnit;

  const clampCos = (v: number) => Math.max(-1, Math.min(1, v));
  const angA = (Math.acos(clampCos((bLen * bLen + cLen * cLen - aLen * aLen) / (2 * bLen * cLen))) * 180) / Math.PI;
  const angB = (Math.acos(clampCos((aLen * aLen + cLen * cLen - bLen * bLen) / (2 * aLen * cLen))) * 180) / Math.PI;
  const angC = Math.max(0, 180 - angA - angB);

  const sinA = Math.sin((angA * Math.PI) / 180);
  const ratio2R = sinA > 0.02 ? aLen / sinA : 2 * rUnit;

  // Diameter opposite point for visual proof of inscribed angle = 90 deg
  const bRad = (anglesDeg[1] * Math.PI) / 180;
  const aPrime = {
    x: cx - rPx * Math.cos(bRad),
    y: cy + rPx * Math.sin(bRad),
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (draggingIdx === null || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * 540;
    const sy = ((e.clientY - rect.top) / rect.height) * 370;
    let deg = (Math.atan2(cy - sy, sx - cx) * 180) / Math.PI;
    if (deg < 0) deg += 360;
    setAnglesDeg((prev) => {
      const next = [...prev] as [number, number, number];
      next[draggingIdx] = Math.round(deg);
      return next;
    });
  };

  const labels = ['A', 'B', 'C'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-sm font-medium text-slate-700">
            원 위의 점 A, B, C를 직접 드래그해 보세요
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowDiameterHint((s) => !s)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                showDiameterHint
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {showDiameterHint ? '지름 보조선 숨기기' : '왜 a/sinA = 2R 일까?'}
            </button>
            <button
              type="button"
              onClick={() => setAnglesDeg([250, 30, 145])}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              초기화
            </button>
          </div>
        </div>

        <svg
          ref={svgRef}
          viewBox="0 0 540 370"
          className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200 touch-none select-none"
          onPointerMove={handlePointerMove}
          onPointerUp={() => setDraggingIdx(null)}
          onPointerLeave={() => setDraggingIdx(null)}
          role="img"
          aria-label="외접원 위 드래그 가능한 삼각형 사인법칙 코사인법칙 시뮬레이터"
        >
          {/* Circumcircle */}
          <circle cx={cx} cy={cy} r={rPx} fill="none" stroke="#94a3b8" strokeWidth={1.75} strokeDasharray="5 4" />
          <circle cx={cx} cy={cy} r={3.5} fill="#64748b" />
          <text x={cx + 8} y={cy + 4} className="text-[11px] fill-slate-500 font-medium">
            외심 O (R=5)
          </text>

          {/* Optional Diameter Hint */}
          {showDiameterHint && (
            <g>
              <line x1={pts[1].x} y1={pts[1].y} x2={aPrime.x} y2={aPrime.y} stroke="#047857" strokeWidth={2} strokeDasharray="4 3" />
              <line x1={aPrime.x} y1={aPrime.y} x2={pts[2].x} y2={pts[2].y} stroke="#047857" strokeWidth={2} strokeDasharray="4 3" />
              <circle cx={aPrime.x} cy={aPrime.y} r={5} fill="#047857" />
              <text x={aPrime.x + 8} y={aPrime.y + 14} className="text-[12px] font-bold fill-emerald-800">
                A&apos; (원주각 같음, ∠C=90°)
              </text>
            </g>
          )}

          {/* Triangle Fill & Edges */}
          <polygon
            points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
            fill="rgba(29, 78, 216, 0.08)"
            stroke="#1d4ed8"
            strokeWidth={2.5}
          />

          {/* Side Labels */}
          <text x={(pts[1].x + pts[2].x) / 2 + 8} y={(pts[1].y + pts[2].y) / 2 - 4} className="text-[12px] font-mono font-bold fill-blue-900 tabular-nums">
            a={aLen.toFixed(1)}
          </text>
          <text x={(pts[0].x + pts[2].x) / 2 - 36} y={(pts[0].y + pts[2].y) / 2} className="text-[12px] font-mono font-bold fill-slate-700 tabular-nums">
            b={bLen.toFixed(1)}
          </text>
          <text x={(pts[0].x + pts[1].x) / 2 + 6} y={(pts[0].y + pts[1].y) / 2 + 16} className="text-[12px] font-mono font-bold fill-slate-700 tabular-nums">
            c={cLen.toFixed(1)}
          </text>

          {/* Draggable Vertices */}
          {pts.map((p, idx) => {
            const rad = (anglesDeg[idx] * Math.PI) / 180;
            const lx = p.x + 20 * Math.cos(rad);
            const ly = p.y - 20 * Math.sin(rad);
            return (
              <g
                key={idx}
                className="cursor-grab active:cursor-grabbing"
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setDraggingIdx(idx);
                }}
              >
                <circle cx={p.x} cy={p.y} r={16} fill="transparent" />
                <circle cx={p.x} cy={p.y} r={7.5} fill="#1d4ed8" stroke="#ffffff" strokeWidth={2.5} />
                <text x={lx - 5} y={ly + 4} className="text-[14px] font-bold fill-slate-900">
                  {labels[idx]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live Formula Verification */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5 text-sm">
          <div className="text-xs font-semibold text-slate-500">1. 사인법칙 실시간 검증 (R = 5.0 고정)</div>
          <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs tabular-nums">
            <div className="bg-white border border-slate-200 rounded p-2">
              <div className="text-slate-500">∠A</div>
              <div className="font-bold text-slate-900">{angA.toFixed(1)}°</div>
            </div>
            <div className="bg-white border border-slate-200 rounded p-2">
              <div className="text-slate-500">∠B</div>
              <div className="font-bold text-slate-900">{angB.toFixed(1)}°</div>
            </div>
            <div className="bg-white border border-slate-200 rounded p-2">
              <div className="text-slate-500">∠C</div>
              <div className="font-bold text-slate-900">{angC.toFixed(1)}°</div>
            </div>
          </div>
          <div className="pt-2 flex items-center justify-between">
            <span className="font-medium text-blue-800">
              <MathFormula math="\frac{a}{\sin A}" /> 계산 결과
            </span>
            <span className="font-mono text-base font-bold text-blue-800 tabular-nums">
              {ratio2R.toFixed(2)} = 2R (10.0)
            </span>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-sm">
          <div className="text-xs font-semibold text-slate-500">2. 코사인법칙 실시간 검증</div>
          <div className="text-slate-800">
            <MathFormula math="c^2 = a^2 + b^2 - 2ab\cos C" />
          </div>
          <div className="flex justify-between font-mono text-xs tabular-nums pt-1">
            <span className="text-slate-600">좌변 c²</span>
            <span className="font-bold text-slate-900">{(cLen * cLen).toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-mono text-xs tabular-nums">
            <span className="text-slate-600">우변 a² + b² - 2ab cosC</span>
            <span className="font-bold text-emerald-800">
              {(aLen * aLen + bLen * bLen - 2 * aLen * bLen * Math.cos((angC * Math.PI) / 180)).toFixed(2)}
            </span>
          </div>
          <p className="text-xs text-slate-600 pt-1">
            {Math.abs(angC - 90) < 3
              ? '∠C ≈ 90°! cos90° = 0 이므로 피타고라스 정리와 똑같아졌습니다.'
              : angC > 90
                ? '∠C가 둔각(>90°)이면 cosC가 음수라 값이 더해집니다.'
                : '∠C가 예각(<90°)이면 2ab cosC만큼 빠집니다.'}
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 8. 이차곡선: 포물선 · 타원 · 쌍곡선 거리 정의 시뮬레이터                       */
/* -------------------------------------------------------------------------- */
export const ConicsSimulator: React.FC = () => {
  const [conic, setConic] = useState<'parabola' | 'ellipse' | 'hyperbola'>('ellipse');
  const [paramT, setParamT] = useState<number>(42); // angle or y-parameter

  const W = 540;
  const H = 350;
  const cx = 270;
  const cy = 175;
  const scale = 34;
  const toX = (x: number) => cx + x * scale;
  const toY = (y: number) => cy - y * scale;

  // Curve specific geometry
  // Parabola: y^2 = 4px with p = 1.5 -> x = y^2 / 6, Focus (1.5, 0), Directrix x = -1.5
  const pVal = 1.5;
  // Ellipse: x^2/16 + y^2/9 = 1 -> a = 4, b = 3, c = sqrt(7) ≈ 2.646
  const ea = 4;
  const eb = 3;
  const ec = Math.sqrt(ea * ea - eb * eb);
  // Hyperbola: x^2/4 - y^2/5 = 1 -> a = 2, b = sqrt(5) ≈ 2.236, c = 3
  const ha = 2;
  const hb = Math.sqrt(5);
  const hc = 3;

  let px = 0;
  let py = 0;
  if (conic === 'parabola') {
    py = ((paramT - 50) / 50) * 3.8;
    px = (py * py) / (4 * pVal);
  } else if (conic === 'ellipse') {
    const th = (paramT / 100) * 2 * Math.PI;
    px = ea * Math.cos(th);
    py = eb * Math.sin(th);
  } else {
    const u = ((paramT - 50) / 50) * 1.15;
    px = ha * Math.cosh(u);
    py = hb * Math.sinh(u);
  }

  const pfDist =
    conic === 'parabola'
      ? Math.hypot(px - pVal, py)
      : conic === 'ellipse'
        ? Math.hypot(px - ec, py)
        : Math.hypot(px - hc, py);

  const secondDist =
    conic === 'parabola'
      ? px - -pVal
      : conic === 'ellipse'
        ? Math.hypot(px + ec, py)
        : Math.hypot(px + hc, py);

  const buildParabola = () => {
    const pts: string[] = [];
    for (let y = -4.2; y <= 4.2; y += 0.15) {
      const x = (y * y) / (4 * pVal);
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const buildHyperbolaBranch = (sign: 1 | -1) => {
    const pts: string[] = [];
    for (let u = -1.35; u <= 1.35; u += 0.08) {
      const x = sign * ha * Math.cosh(u);
      const y = hb * Math.sinh(u);
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="inline-flex p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setConic('parabola');
                setParamT(72);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                conic === 'parabola' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              포물선 (거리 같음)
            </button>
            <button
              type="button"
              onClick={() => {
                setConic('ellipse');
                setParamT(16);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                conic === 'ellipse' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              타원 (거리 합 일정)
            </button>
            <button
              type="button"
              onClick={() => {
                setConic('hyperbola');
                setParamT(76);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                conic === 'hyperbola' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              쌍곡선 (거리 차 일정)
            </button>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200"
          role="img"
          aria-label="이차곡선 초점 거리 정의 시뮬레이션"
        >
          {/* Axes */}
          <line x1={15} y1={cy} x2={W - 15} y2={cy} stroke="#cbd5e1" strokeWidth={1.5} />
          <line x1={cx} y1={15} x2={cx} y2={H - 15} stroke="#cbd5e1" strokeWidth={1.5} />

          {conic === 'parabola' && (
            <>
              {/* Directrix x = -p */}
              <line x1={toX(-pVal)} y1={20} x2={toX(-pVal)} y2={H - 20} stroke="#d97706" strokeWidth={2} strokeDasharray="6 4" />
              <text x={toX(-pVal) - 52} y={36} className="text-[11px] font-semibold fill-amber-700">
                준선 x=-1.5
              </text>
              <path d={buildParabola()} fill="none" stroke="#1d4ed8" strokeWidth={3} />
              {/* Segments PF and PH */}
              <line x1={toX(px)} y1={toY(py)} x2={toX(pVal)} y2={toY(py)} stroke="#047857" strokeWidth={2.5} />
              <line x1={toX(px)} y1={toY(py)} x2={toX(-pVal)} y2={toY(py)} stroke="#d97706" strokeWidth={2.5} />
              <circle cx={toX(-pVal)} cy={toY(py)} r={4.5} fill="#d97706" />
              <text x={toX(-pVal) - 18} y={toY(py) - 8} className="text-[12px] font-bold fill-amber-700">
                H
              </text>
              <circle cx={toX(pVal)} cy={cy} r={5} fill="#047857" />
              <text x={toX(pVal) - 4} y={cy + 18} className="text-[12px] font-bold fill-emerald-800">
                F(1.5,0)
              </text>
            </>
          )}

          {conic === 'ellipse' && (
            <>
              <ellipse cx={cx} cy={cy} rx={ea * scale} ry={eb * scale} fill="rgba(29, 78, 216, 0.05)" stroke="#1d4ed8" strokeWidth={3} />
              <line x1={toX(px)} y1={toY(py)} x2={toX(ec)} y2={cy} stroke="#047857" strokeWidth={2.5} />
              <line x1={toX(px)} y1={toY(py)} x2={toX(-ec)} y2={cy} stroke="#d97706" strokeWidth={2.5} />
              <circle cx={toX(ec)} cy={cy} r={5} fill="#047857" />
              <text x={toX(ec) - 5} y={cy + 18} className="text-[12px] font-bold fill-emerald-800">
                F
              </text>
              <circle cx={toX(-ec)} cy={cy} r={5} fill="#d97706" />
              <text x={toX(-ec) - 8} y={cy + 18} className="text-[12px] font-bold fill-amber-700">
                F&apos;
              </text>
            </>
          )}

          {conic === 'hyperbola' && (
            <>
              {/* Asymptotes */}
              <line
                x1={toX(-5)}
                y1={toY((-hb / ha) * -5)}
                x2={toX(5)}
                y2={toY((-hb / ha) * 5)}
                stroke="#cbd5e1"
                strokeWidth={1.2}
                strokeDasharray="4 4"
              />
              <line
                x1={toX(-5)}
                y1={toY((hb / ha) * -5)}
                x2={toX(5)}
                y2={toY((hb / ha) * 5)}
                stroke="#cbd5e1"
                strokeWidth={1.2}
                strokeDasharray="4 4"
              />
              <path d={buildHyperbolaBranch(1)} fill="none" stroke="#1d4ed8" strokeWidth={3} />
              <path d={buildHyperbolaBranch(-1)} fill="none" stroke="#1d4ed8" strokeWidth={3} />
              <line x1={toX(px)} y1={toY(py)} x2={toX(hc)} y2={cy} stroke="#047857" strokeWidth={2.5} />
              <line x1={toX(px)} y1={toY(py)} x2={toX(-hc)} y2={cy} stroke="#d97706" strokeWidth={2.5} />
              <circle cx={toX(hc)} cy={cy} r={5} fill="#047857" />
              <text x={toX(hc) - 4} y={cy + 18} className="text-[12px] font-bold fill-emerald-800">
                F
              </text>
              <circle cx={toX(-hc)} cy={cy} r={5} fill="#d97706" />
              <text x={toX(-hc) - 8} y={cy + 18} className="text-[12px] font-bold fill-amber-700">
                F&apos;
              </text>
            </>
          )}

          {/* Moving Point P */}
          <circle cx={toX(px)} cy={toY(py)} r={7} fill="#1d4ed8" stroke="#ffffff" strokeWidth={2} />
          <text x={toX(px) + 10} y={toY(py) - 8} className="text-[13px] font-bold fill-slate-900">
            P({px.toFixed(1)}, {py.toFixed(1)})
          </text>
        </svg>
      </div>

      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-1.5 text-sm font-semibold text-slate-800">
              <label htmlFor="conic-t">곡선 위의 점 P 이동</label>
              <span className="font-mono text-blue-700 tabular-nums">
                ({px.toFixed(2)}, {py.toFixed(2)})
              </span>
            </div>
            <input
              id="conic-t"
              type="range"
              min={4}
              max={96}
              step={1}
              value={paramT}
              onChange={(e) => setParamT(parseInt(e.target.value, 10))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>

          <div className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3">
            {conic === 'parabola' && <MathFormula math="y^2 = 6x \quad (p = 1.5)" />}
            {conic === 'ellipse' && <MathFormula math="\frac{x^2}{4^2} + \frac{y^2}{3^2} = 1 \quad (2a = 8)" />}
            {conic === 'hyperbola' && <MathFormula math="\frac{x^2}{2^2} - \frac{y^2}{5} = 1 \quad (2a = 4)" />}
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5 text-sm">
          <div className="flex justify-between">
            <span className="text-emerald-800 font-medium">초점까지 거리 PF</span>
            <span className="font-mono font-semibold text-emerald-900 tabular-nums">{pfDist.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-amber-800 font-medium">
              {conic === 'parabola' ? '준선까지 수직 거리 PH' : "다른 초점 거리 PF'"}
            </span>
            <span className="font-mono font-semibold text-amber-900 tabular-nums">{secondDist.toFixed(2)}</span>
          </div>
          <div className="pt-2.5 border-t border-slate-200 flex justify-between items-center">
            <span className="font-semibold text-slate-800">
              {conic === 'parabola' ? '두 거리 차이 |PF - PH|' : conic === 'ellipse' ? "거리의 합 PF + PF'" : "거리의 차 |PF - PF'|"}
            </span>
            <span className="font-mono text-base font-bold text-blue-800 tabular-nums">
              {conic === 'parabola'
                ? `${Math.abs(pfDist - secondDist).toFixed(2)} (항상 같음!)`
                : conic === 'ellipse'
                  ? `${(pfDist + secondDist).toFixed(2)} (= 2a = 8)`
                  : `${Math.abs(pfDist - secondDist).toFixed(2)} (= 2a = 4)`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 9. 평면벡터와 내적 (정사영과 화살표 드래그 시뮬레이터)                          */
/* -------------------------------------------------------------------------- */
export const VectorsSimulator: React.FC = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [vecA, setVecA] = useState<{x: number; y: number}>({x: 3, y: 3});
  const [vecB, setVecB] = useState<{x: number; y: number}>({x: 4, y: 0});
  const [dragging, setDragging] = useState<'a' | 'b' | null>(null);

  const cx = 270;
  const cy = 185;
  const scale = 38;
  const toX = (x: number) => cx + x * scale;
  const toY = (y: number) => cy - y * scale;

  const magA = Math.hypot(vecA.x, vecA.y);
  const magB = Math.hypot(vecB.x, vecB.y);
  const dot = vecA.x * vecB.x + vecA.y * vecB.y;
  const cosTheta = magA > 0.01 && magB > 0.01 ? Math.max(-1, Math.min(1, dot / (magA * magB))) : 0;
  const thetaDeg = (Math.acos(cosTheta) * 180) / Math.PI;

  // Projection of A onto B
  const bSq = vecB.x * vecB.x + vecB.y * vecB.y;
  const projScale = bSq > 0.01 ? dot / bSq : 0;
  const projPt = {x: projScale * vecB.x, y: projScale * vecB.y};

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * 540;
    const sy = ((e.clientY - rect.top) / rect.height) * 370;
    const gx = Math.max(-6, Math.min(6, Math.round(((sx - cx) / scale) * 2) / 2));
    const gy = Math.max(-4, Math.min(4, Math.round(((cy - sy) / scale) * 2) / 2));
    if (gx === 0 && gy === 0) return;
    if (dragging === 'a') setVecA({x: gx, y: gy});
    else setVecB({x: gx, y: gy});
  };

  const dotState =
    Math.abs(dot) < 0.05
      ? {label: '수직 (θ = 90°, 그림자 없음)', color: 'text-slate-900'}
      : dot > 0
        ? {label: '예각 (같은 방향 성분 → 내적 +)', color: 'text-emerald-800'}
        : {label: '둔각 (반대 방향 성분 → 내적 -)', color: 'text-red-700'};

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-sm font-medium text-slate-700">
            두 벡터 끝점을 0.5 단위로 드래그해 각도와 그림자(정사영)를 보세요
          </span>
          <button
            type="button"
            onClick={() => {
              setVecA({x: 3, y: 3});
              setVecB({x: 4, y: 0});
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            초기화
          </button>
        </div>

        <svg
          ref={svgRef}
          viewBox="0 0 540 370"
          className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200 touch-none select-none"
          onPointerMove={handlePointerMove}
          onPointerUp={() => setDragging(null)}
          onPointerLeave={() => setDragging(null)}
          role="img"
          aria-label="평면벡터 내적과 정사영 드래그 시뮬레이터"
        >
          <defs>
            <marker id="arrow-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
            </marker>
            <marker id="arrow-amber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" />
            </marker>
          </defs>

          {/* Grid */}
          {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((gx) => (
            <line
              key={`vx-${gx}`}
              x1={toX(gx)}
              y1={15}
              x2={toX(gx)}
              y2={H_V}
              stroke={gx === 0 ? '#64748b' : '#e2e8f0'}
              strokeWidth={gx === 0 ? 1.5 : 1}
            />
          ))}
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((gy) => (
            <line
              key={`vy-${gy}`}
              x1={20}
              y1={toY(gy)}
              x2={520}
              y2={toY(gy)}
              stroke={gy === 0 ? '#64748b' : '#e2e8f0'}
              strokeWidth={gy === 0 ? 1.5 : 1}
            />
          ))}

          {/* Projection drop line & shadow segment */}
          <line
            x1={toX(vecA.x)}
            y1={toY(vecA.y)}
            x2={toX(projPt.x)}
            y2={toY(projPt.y)}
            stroke="#64748b"
            strokeWidth={1.5}
            strokeDasharray="4 4"
          />
          <line x1={cx} y1={cy} x2={toX(projPt.x)} y2={toY(projPt.y)} stroke="#047857" strokeWidth={5} strokeOpacity={0.45} />

          {/* Vector B */}
          <line
            x1={cx}
            y1={cy}
            x2={toX(vecB.x)}
            y2={toY(vecB.y)}
            stroke="#d97706"
            strokeWidth={3}
            markerEnd="url(#arrow-amber)"
          />
          {/* Vector A */}
          <line
            x1={cx}
            y1={cy}
            x2={toX(vecA.x)}
            y2={toY(vecA.y)}
            stroke="#1d4ed8"
            strokeWidth={3}
            markerEnd="url(#arrow-blue)"
          />

          {/* Drag Handles */}
          <g
            className="cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setDragging('a');
            }}
          >
            <circle cx={toX(vecA.x)} cy={toY(vecA.y)} r={16} fill="transparent" />
            <circle cx={toX(vecA.x)} cy={toY(vecA.y)} r={6.5} fill="#1d4ed8" stroke="#ffffff" strokeWidth={2} />
            <text x={toX(vecA.x) + 10} y={toY(vecA.y) - 8} className="text-[12px] font-mono font-bold fill-blue-800">
              a({vecA.x}, {vecA.y})
            </text>
          </g>

          <g
            className="cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setDragging('b');
            }}
          >
            <circle cx={toX(vecB.x)} cy={toY(vecB.y)} r={16} fill="transparent" />
            <circle cx={toX(vecB.x)} cy={toY(vecB.y)} r={6.5} fill="#d97706" stroke="#ffffff" strokeWidth={2} />
            <text x={toX(vecB.x) + 10} y={toY(vecB.y) + 16} className="text-[12px] font-mono font-bold fill-amber-800">
              b({vecB.x}, {vecB.y})
            </text>
          </g>
        </svg>
      </div>

      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setVecA({x: 0, y: 3});
                setVecB({x: 4, y: 0});
              }}
              className="px-3 py-1.5 text-xs font-semibold rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700"
            >
              수직(90°) 만들기
            </button>
            <button
              type="button"
              onClick={() => {
                setVecA({x: -3, y: 2});
                setVecB({x: 4, y: 0});
              }}
              className="px-3 py-1.5 text-xs font-semibold rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700"
            >
              둔각(내적 음수) 만들기
            </button>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">벡터 크기 |a|, |b|</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {magA.toFixed(2)}, {magB.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">사잇각 θ</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">{thetaDeg.toFixed(1)}°</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">성분 곱셈 a₁b₁ + a₂b₂</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                ({vecA.x})({vecB.x}) + ({vecA.y})({vecB.y})
              </span>
            </div>
            <div className="pt-2.5 border-t border-slate-200 flex justify-between items-center">
              <span className="font-semibold text-slate-800">
                내적 <MathFormula math="\vec{a}\cdot\vec{b}" />
              </span>
              <span className="font-mono text-lg font-bold text-blue-800 tabular-nums">{dot.toFixed(2)}</span>
            </div>
            <p className={`text-xs font-semibold ${dotState.color}`}>{dotState.label}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const H_V = 355;
