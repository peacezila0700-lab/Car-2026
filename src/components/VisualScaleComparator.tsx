import { useState } from 'react';
import { formatTHB } from '../data/evData';
import type { EnrichedEVModel } from '../data/evEnrichment';
import { parseEVMetrics, type ParsedEVMetrics } from '../data/evMetrics';

interface VisualScaleComparatorProps {
  cars: EnrichedEVModel[];
}

const CAR_SERIES_COLORS = [
  { stroke: '#1E3A8A', fill: 'rgba(30, 58, 138, 0.14)', bar: '#1E3A8A', text: 'text-[#1E3A8A]' },
  { stroke: '#B45309', fill: 'rgba(217, 119, 6, 0.15)', bar: '#D97706', text: 'text-[#B45309]' },
  { stroke: '#0F766E', fill: 'rgba(15, 118, 110, 0.14)', bar: '#0F766E', text: 'text-[#0F766E]' },
  { stroke: '#4338CA', fill: 'rgba(67, 56, 202, 0.14)', bar: '#4338CA', text: 'text-[#4338CA]' },
];

// Standard Thai shopping-mall parking bay: 2,500 mm wide × 5,000 mm long
const BAY_WIDTH_MM = 2500;
const BAY_LENGTH_MM = 5000;

interface SpecBarMetric {
  id: string;
  label: string;
  unit: string;
  better: 'higher' | 'lower';
  winLabel: string;
  getValue: (m: ParsedEVMetrics) => number | null;
  format: (v: number) => string;
}

const SPEC_BAR_METRICS: SpecBarMetric[] = [
  {
    id: 'price',
    label: 'ราคาเริ่มต้นโปรโมชัน',
    unit: 'บาท',
    better: 'lower',
    winLabel: 'ประหยัดสุด',
    getValue: (m) => m.minPromoPrice,
    format: (v) => formatTHB(v),
  },
  {
    id: 'range',
    label: 'ระยะทางวิ่งจริงทางไกล',
    unit: 'กม.',
    better: 'higher',
    winLabel: 'วิ่งไกลสุด',
    getValue: (m) => m.realHighwayRangeKm,
    format: (v) => `~${v} กม.`,
  },
  {
    id: 'battery',
    label: 'ความจุแบตเตอรี่สูงสุด',
    unit: 'kWh',
    better: 'higher',
    winLabel: 'แบตใหญ่สุด',
    getValue: (m) => m.batteryKwh,
    format: (v) => `${v} kWh`,
  },
  {
    id: 'dc',
    label: 'ความเร็วชาร์จเร็ว DC',
    unit: 'kW',
    better: 'higher',
    winLabel: 'ชาร์จไวสุด',
    getValue: (m) => (m.supportsDcFastCharge ? m.maxDcKw : 0),
    format: (v) => (v > 0 ? `${v} kW` : 'ไม่มี DC'),
  },
  {
    id: 'power',
    label: 'พละกำลังมอเตอร์สูงสุด',
    unit: 'แรงม้า',
    better: 'higher',
    winLabel: 'แรงสุด',
    getValue: (m) => m.horsepower,
    format: (v) => `${v} hp`,
  },
  {
    id: 'clearance',
    label: 'ความสูงใต้ท้องรถ',
    unit: 'มม.',
    better: 'higher',
    winLabel: 'ลุยน้ำดีสุด',
    getValue: (m) => m.groundClearanceMm,
    format: (v) => `${v} มม.`,
  },
  {
    id: 'trunk',
    label: 'พื้นที่เก็บสัมภาระท้ายรถ',
    unit: 'ลิตร',
    better: 'higher',
    winLabel: 'จุเยอะสุด',
    getValue: (m) => m.trunkLiters,
    format: (v) => `${v.toLocaleString('th-TH')} ลิตร`,
  },
];

export function VisualScaleComparator({ cars }: VisualScaleComparatorProps) {
  const [visualMode, setVisualMode] = useState<'parking' | 'clearance' | 'bars'>('parking');

  if (cars.length === 0) return null;

  const parsed = cars.map((car, index) => ({
    car,
    metrics: parseEVMetrics(car),
    color: CAR_SERIES_COLORS[index % CAR_SERIES_COLORS.length],
  }));

  const maxClearance = Math.max(...parsed.map((p) => p.metrics.groundClearanceMm), 200);
  const maxHeight = Math.max(...parsed.map((p) => p.metrics.heightMm), 1800);

  return (
    <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* Section Header + Mode Switcher */}
      <div className="px-5 py-4 bg-[#F8FAFC] border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
            แผนภาพเทียบขนาดตัวรถจริง &amp; กราฟแท่งสเปคหลัก
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            แปลงตัวเลขมิลลิเมตรและสเปคให้เห็นภาพจริง เทียบกับช่องจอดห้างไทย 2.50 × 5.00 ม. และระดับลูกระนาด/น้ำรอระบาย
          </p>
        </div>

        <div className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg self-start sm:self-auto overflow-x-auto max-w-full">
          {[
            { id: 'parking' as const, label: 'ช่องจอดจริง (กว้าง×ยาว)' },
            { id: 'clearance' as const, label: 'ใต้ท้องรถ & ท้ายรถ' },
            { id: 'bars' as const, label: 'กราฟแท่ง & ผู้ชนะ' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setVisualMode(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                visualMode === tab.id
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mode 1: Top-Down Parking Bay Scale Comparison */}
      {visualMode === 'parking' && (
        <div className="p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              สเกล 1:1 เท่ากันทุกคัน เทียบกรอบช่องจอดมาตรฐานห้างในไทย <strong className="text-[#0F172A] tabular-nums">กว้าง 2.50 ม. × ยาว 5.00 ม.</strong>
            </span>
            <span className="tabular-nums">
              ระยะเปิดประตูข้างละ = (250 ซม. − ความกว้างรถ) ÷ 2
            </span>
          </div>

          <div
            className={`grid gap-4 ${
              parsed.length === 1
                ? 'grid-cols-1 max-w-sm'
                : parsed.length === 2
                  ? 'grid-cols-1 sm:grid-cols-2'
                  : parsed.length === 3
                    ? 'grid-cols-1 sm:grid-cols-3'
                    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {parsed.map(({ car, metrics, color }) => {
              // SVG coordinate system: viewBox 0 0 220 310
              // Bay rectangle centered: x=35..185 (width 150px = 2500mm => 0.06 px/mm)
              // Bay length: y=26..276 (height 250px = 5000mm => 0.05 px/mm? No! MUST use uniform px/mm!)
              // Uniform scale: 0.044 px/mm => 2500mm = 110px wide, 5000mm = 220px tall!
              const scale = 0.044;
              const bayW = BAY_WIDTH_MM * scale; // 110
              const bayH = BAY_LENGTH_MM * scale; // 220
              const bayX = (220 - bayW) / 2; // 55
              const bayY = 30;

              const carW = metrics.widthMm * scale;
              const carL = metrics.lengthMm * scale;
              const carX = 110 - carW / 2;
              // Align front bumper near wheel stopper (bayY + 14)
              const carY = bayY + 14;
              const mirrorW = 7;

              const sideClearanceCm = Math.round((BAY_WIDTH_MM - metrics.widthMm) / 20);
              const lengthDiffCm = Math.round((BAY_LENGTH_MM - metrics.lengthMm) / 10);
              const overhangsBay = lengthDiffCm < 0;

              const doorEase =
                sideClearanceCm >= 38
                  ? { label: 'เปิดประตูสบาย', cls: 'text-emerald-700' }
                  : sideClearanceCm >= 32
                    ? { label: 'พอดีช่องจอด', cls: 'text-[#1E3A8A]' }
                    : { label: 'ช่องแคบต้องระวัง', cls: 'text-[#B45309]' };

              return (
                <div
                  key={car.id}
                  className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className={`text-sm font-bold leading-snug ${color.text}`}>{car.name}</h3>
                    </div>

                    <div className="flex justify-center my-1">
                      <svg
                        viewBox="0 0 220 288"
                        className="w-full max-w-[200px] h-auto select-none"
                        role="img"
                        aria-label={`แผนภาพขนาด ${car.name} กว้าง ${metrics.widthMm} มม. ยาว ${metrics.lengthMm} มม. เทียบช่องจอด 2.5 x 5.0 ม.`}
                      >
                        {/* Parking Bay Asphalt */}
                        <rect
                          x={bayX}
                          y={bayY}
                          width={bayW}
                          height={bayH}
                          rx={4}
                          fill="#FFFFFF"
                          stroke="#94A3B8"
                          strokeWidth={1.5}
                          strokeDasharray="6 4"
                        />

                        {/* Wheel stopper bar */}
                        <rect
                          x={bayX + 16}
                          y={bayY + 8}
                          width={bayW - 32}
                          height={4}
                          rx={2}
                          fill="#F59E0B"
                          opacity={0.7}
                        />

                        {/* Bay Width dimension label */}
                        <line x1={bayX} y1={18} x2={bayX + bayW} y2={18} stroke="#64748B" strokeWidth={1} />
                        <line x1={bayX} y1={14} x2={bayX} y2={22} stroke="#64748B" strokeWidth={1} />
                        <line x1={bayX + bayW} y1={14} x2={bayX + bayW} y2={22} stroke="#64748B" strokeWidth={1} />
                        <text x={110} y={13} textAnchor="middle" fontSize="9.5" fill="#475569" fontWeight="600">
                          ช่องจอด 2.50 ม.
                        </text>

                        {/* Bay Length dimension label */}
                        <line x1={bayX - 12} y1={bayY} x2={bayX - 12} y2={bayY + bayH} stroke="#64748B" strokeWidth={1} />
                        <text
                          x={bayX - 18}
                          y={bayY + bayH / 2}
                          textAnchor="middle"
                          fontSize="9.5"
                          fill="#475569"
                          fontWeight="600"
                          transform={`rotate(-90 ${bayX - 18} ${bayY + bayH / 2})`}
                        >
                          5.00 ม.
                        </text>

                        {/* Side Mirrors */}
                        <rect
                          x={carX - mirrorW + 1}
                          y={carY + carL * 0.27}
                          width={mirrorW}
                          height={10}
                          rx={3}
                          fill={color.stroke}
                          opacity={0.75}
                        />
                        <rect
                          x={carX + carW - 1}
                          y={carY + carL * 0.27}
                          width={mirrorW}
                          height={10}
                          rx={3}
                          fill={color.stroke}
                          opacity={0.75}
                        />

                        {/* Vehicle Top-Down Body */}
                        <rect
                          x={carX}
                          y={carY}
                          width={carW}
                          height={carL}
                          rx={Math.min(16, carW * 0.2)}
                          fill={color.fill}
                          stroke={color.stroke}
                          strokeWidth={2}
                        />

                        {/* Front Windshield */}
                        <path
                          d={`M ${carX + carW * 0.14} ${carY + carL * 0.24} Q ${110} ${carY + carL * 0.19} ${carX + carW * 0.86} ${carY + carL * 0.24} L ${carX + carW * 0.8} ${carY + carL * 0.37} L ${carX + carW * 0.2} ${carY + carL * 0.37} Z`}
                          fill={color.stroke}
                          opacity={0.22}
                        />

                        {/* Cabin Roof */}
                        <rect
                          x={carX + carW * 0.18}
                          y={carY + carL * 0.38}
                          width={carW * 0.64}
                          height={carL * 0.34}
                          rx={5}
                          fill="#FFFFFF"
                          fillOpacity={0.55}
                          stroke={color.stroke}
                          strokeWidth={0.9}
                          strokeOpacity={0.5}
                        />

                        {/* Rear Glass */}
                        <path
                          d={`M ${carX + carW * 0.2} ${carY + carL * 0.74} L ${carX + carW * 0.8} ${carY + carL * 0.74} L ${carX + carW * 0.85} ${carY + carL * 0.86} Q ${110} ${carY + carL * 0.89} ${carX + carW * 0.15} ${carY + carL * 0.86} Z`}
                          fill={color.stroke}
                          opacity={0.2}
                        />

                        {/* Car Width & Length callouts inside roof */}
                        <text
                          x={110}
                          y={carY + carL * 0.53}
                          textAnchor="middle"
                          fontSize="9.5"
                          fill={color.stroke}
                          fontWeight="700"
                        >
                          {(metrics.lengthMm / 1000).toFixed(2)} ม.
                        </text>
                        <text
                          x={110}
                          y={carY + carL * 0.63}
                          textAnchor="middle"
                          fontSize="8.5"
                          fill="#334155"
                          fontWeight="600"
                        >
                          กว้าง {(metrics.widthMm / 1000).toFixed(2)} ม.
                        </text>

                        {/* Side door clearance arrows */}
                        <text x={bayX + bayW + 6} y={carY + carL * 0.55} fontSize="9" fill="#475569" fontWeight="600">
                          +{sideClearanceCm}ซม.
                        </text>

                        {/* Overhang warning marker if > 5.0m */}
                        {overhangsBay && (
                          <text
                            x={110}
                            y={Math.min(282, carY + carL + 13)}
                            textAnchor="middle"
                            fontSize="9"
                            fill="#DC2626"
                            fontWeight="700"
                          >
                            ยาวเลยเส้นช่อง +{Math.abs(lengthDiffCm)} ซม.
                          </text>
                        )}
                      </svg>
                    </div>
                  </div>

                  {/* Practical human-readable takeaways */}
                  <div className="pt-3 border-t border-slate-200 space-y-1.5 text-xs tabular-nums">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">กว้าง × ยาว × สูง</span>
                      <span className="font-semibold text-[#0F172A]">
                        {metrics.widthMm.toLocaleString()} × {metrics.lengthMm.toLocaleString()} × {metrics.heightMm.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">เหลือเปิดประตูข้างละ</span>
                      <span className={`font-bold ${doorEase.cls}`}>
                        {sideClearanceCm} ซม. · {doorEase.label}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">เทียบความยาวช่อง 5 ม.</span>
                      <span className={`font-semibold ${overhangsBay ? 'text-red-600' : 'text-slate-700'}`}>
                        {overhangsBay
                          ? `ยาวเกินช่อง ${Math.abs(lengthDiffCm)} ซม.`
                          : `เหลือระยะหน้า-หลัง ${lengthDiffCm} ซม.`}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">ฐานล้อ / วงเลี้ยว</span>
                      <span className="font-medium text-slate-700">
                        {metrics.wheelbaseMm.toLocaleString()} มม. / {metrics.turningRadiusM ? `${metrics.turningRadiusM} ม.` : '—'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Mode 2: Ground Clearance & Trunk Luggage Visual */}
      {visualMode === 'clearance' && (
        <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Ground Clearance vs Thai speed bump & flood curb */}
          <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-[#0F172A]">
                เทียบความสูงใต้ท้องรถ (Ground Clearance) กับถนนเมืองไทย
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                เส้นประสีส้ม = ลูกระนาดมาตรฐาน (~100 มม.) · เส้นประสีฟ้า = ขอบฟุตบาท / น้ำรอระบาย (~150 มม.)
              </p>
            </div>

            <div className="relative pt-4 pb-2">
              <div className="space-y-4">
                {parsed.map(({ car, metrics, color }) => {
                  const pct = Math.min(100, Math.round((metrics.groundClearanceMm / Math.max(maxClearance, 225)) * 100));
                  const bumpLinePct = Math.round((100 / Math.max(maxClearance, 225)) * 100);
                  const floodLinePct = Math.round((150 / Math.max(maxClearance, 225)) * 100);
                  const clearanceStatus =
                    metrics.groundClearanceMm >= 165
                      ? { label: 'สูงโปร่ง ลุยน้ำรอระบายมั่นใจ', cls: 'text-emerald-700' }
                      : metrics.groundClearanceMm >= 145
                        ? { label: 'กำลังดี ผ่านลูกระนาดสบาย', cls: 'text-[#1E3A8A]' }
                        : { label: 'ค่อนข้างเตี้ย ควรชะลอลูกระนาดสูง', cls: 'text-[#B45309]' };

                  return (
                    <div key={car.id} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2 text-xs">
                        <span className={`font-bold ${color.text}`}>{car.name}</span>
                        <span className="tabular-nums font-bold text-[#0F172A]">
                          {metrics.groundClearanceMm} มม.{' '}
                          <span className="font-normal text-slate-500">
                            (สูงรวม {(metrics.heightMm / 1000).toFixed(2)} ม.)
                          </span>
                        </span>
                      </div>

                      <div className="relative h-7 bg-white border border-slate-200 rounded-md overflow-hidden">
                        {/* Reference vertical markers */}
                        <div
                          className="absolute inset-y-0 border-l border-dashed border-amber-500 z-10 pointer-events-none"
                          style={{ left: `${bumpLinePct}%` }}
                          title="ลูกระนาด 100 มม."
                        />
                        <div
                          className="absolute inset-y-0 border-l border-dashed border-sky-600 z-10 pointer-events-none"
                          style={{ left: `${floodLinePct}%` }}
                          title="น้ำรอระบาย/ฟุตบาท 150 มม."
                        />
                        <div
                          className="h-full transition-all duration-300 flex items-center justify-end pr-2"
                          style={{ width: `${pct}%`, backgroundColor: color.bar }}
                        >
                          <span className="text-[11px] font-bold text-white tabular-nums">
                            {metrics.groundClearanceMm} มม.
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px]">
                        <span className={`font-medium ${clearanceStatus.cls}`}>{clearanceStatus.label}</span>
                        <span className="text-slate-400 tabular-nums">
                          สูงรวมคิดเป็น {Math.round((metrics.heightMm / maxHeight) * 100)}% ของคันสูงสุด
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-x-5 gap-y-1 text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 border-t-2 border-dashed border-amber-500" />
                  ลูกระนาดทั่วไป 100 มม.
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 border-t-2 border-dashed border-sky-600" />
                  ฟุตบาท / น้ำรอระบาย 150 มม.
                </span>
              </div>
            </div>
          </div>

          {/* Trunk Luggage Capacity & Turning Radius */}
          <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-[#0F172A]">
                ความจุท้ายรถ (เทียบจำนวนกระเป๋าเดินทาง 20 นิ้ว) &amp; วงเลี้ยว
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                ประมาณการจำนวนกระเป๋า Cabin 20 นิ้วที่วางได้แบบไม่พับเบาะหลัง พร้อมเปรียบเทียบความคล่องตัวในซอยแคบ
              </p>
            </div>

            <div className="space-y-4">
              {parsed.map(({ car, metrics, color }) => {
                const maxTrunk = Math.max(...parsed.map((p) => p.metrics.trunkLiters ?? 0), 500);
                const trunkPct = metrics.trunkLiters
                  ? Math.max(8, Math.round((metrics.trunkLiters / maxTrunk) * 100))
                  : 0;
                const bags = metrics.carryOnBags20Inch ?? 0;

                return (
                  <div key={car.id} className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className={`font-bold ${color.text}`}>{car.name}</span>
                      <span className="tabular-nums font-bold text-[#0F172A]">
                        {metrics.trunkLiters ? `${metrics.trunkLiters.toLocaleString('th-TH')} ลิตร` : 'ไม่ระบุลิตร'}
                        {metrics.trunkFoldedLiters ? (
                          <span className="font-normal text-slate-500">
                            {' '}
                            (พับเบาะ {metrics.trunkFoldedLiters.toLocaleString('th-TH')} ล.)
                          </span>
                        ) : null}
                      </span>
                    </div>

                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${trunkPct}%`, backgroundColor: color.bar }}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] pt-0.5">
                      <div className="flex items-center gap-1.5 text-slate-600">
                        <span>เทียบกระเป๋า 20&quot;:</span>
                        {bags > 0 ? (
                          <span className="inline-flex items-center gap-0.5 font-semibold text-[#0F172A]">
                            {Array.from({ length: Math.min(bags, 8) }).map((_, i) => (
                              <span
                                key={i}
                                className="inline-block w-2.5 h-3.5 rounded-[2px] border"
                                style={{
                                  borderColor: color.stroke,
                                  backgroundColor: color.fill,
                                }}
                                aria-hidden="true"
                              />
                            ))}
                            <span className="ml-1 tabular-nums">~{bags} ใบ</span>
                          </span>
                        ) : (
                          <span className="text-amber-700 font-medium">วางได้เฉพาะถุงของเล็กๆ (ต้องพับเบาะ)</span>
                        )}
                      </div>

                      <span className="text-slate-500 tabular-nums">
                        วงเลี้ยว:{' '}
                        <strong className="text-[#0F172A]">
                          {metrics.turningRadiusM ? `${metrics.turningRadiusM} ม.` : '—'}
                        </strong>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Mode 3: 7-Axis Spec Bars + Automatic Winner Highlights */}
      {visualMode === 'bars' && (
        <div className="p-5 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SPEC_BAR_METRICS.map((spec) => {
              const entries = parsed.map((p) => ({
                ...p,
                val: spec.getValue(p.metrics),
              }));
              const numericVals = entries
                .map((e) => e.val)
                .filter((v): v is number => v !== null && (spec.id !== 'dc' || v > 0));

              const bestVal =
                numericVals.length > 0
                  ? spec.better === 'higher'
                    ? Math.max(...numericVals)
                    : Math.min(...numericVals)
                  : null;
              const maxVal = numericVals.length > 0 ? Math.max(...numericVals) : 1;

              return (
                <div
                  key={spec.id}
                  className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 space-y-3"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-xs sm:text-sm font-bold text-[#0F172A]">{spec.label}</h3>
                    <span className="text-[11px] text-slate-500">
                      {spec.better === 'lower' ? 'ค่าน้อยกว่าได้เปรียบ' : 'ค่าสูงกว่าได้เปรียบ'}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {entries.map(({ car, val, color }) => {
                      const isWinner =
                        cars.length > 1 &&
                        bestVal !== null &&
                        val !== null &&
                        val === bestVal &&
                        !(spec.id === 'dc' && val === 0);

                      const widthPct =
                        val === null || val === 0
                          ? 0
                          : spec.better === 'higher'
                            ? Math.max(10, Math.round((val / maxVal) * 100))
                            : Math.max(15, Math.round(((bestVal ?? val) / val) * 100));

                      return (
                        <div key={car.id} className="space-y-1">
                          <div className="flex items-baseline justify-between gap-2 text-xs">
                            <span className="font-semibold text-slate-700 truncate">{car.name}</span>
                            <span className="tabular-nums shrink-0 flex items-center gap-1.5">
                              {isWinner && (
                                <span className="text-[11px] font-bold text-emerald-700">
                                  ★ {spec.winLabel}
                                </span>
                              )}
                              <strong className={isWinner ? 'text-emerald-800' : 'text-[#0F172A]'}>
                                {val !== null ? spec.format(val) : '—'}
                              </strong>
                            </span>
                          </div>
                          <div className="h-2 bg-white border border-slate-200/80 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{
                                width: `${widthPct}%`,
                                backgroundColor: isWinner ? '#047857' : color.bar,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
