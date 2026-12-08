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
    label: 'ระยะวิ่งจริงทางไกล',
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
  const [visualMode, setVisualMode] = useState<
    'parking' | 'side' | 'simulators' | 'chargerCost' | 'clearance' | 'bars'
  >('parking');
  const [selectedHumanCm, setSelectedHumanCm] = useState<160 | 175 | 185>(175);
  const [monthlyKm, setMonthlyKm] = useState<number>(1500);

  if (cars.length === 0) return null;

  const parsed = cars.map((car, index) => ({
    car,
    metrics: parseEVMetrics(car),
    color: CAR_SERIES_COLORS[index % CAR_SERIES_COLORS.length],
  }));

  const maxClearance = Math.max(...parsed.map((p) => p.metrics.groundClearanceMm), 200);
  const maxHeight = Math.max(...parsed.map((p) => p.metrics.heightMm), 1800);

  const renderSideHeightCard = ({
    car,
    metrics,
    color,
  }: {
    car: EnrichedEVModel;
    metrics: ParsedEVMetrics;
    color: (typeof CAR_SERIES_COLORS)[number];
  }) => {
    // Uniform 1:1 scale in px/mm: 5000mm bay = 220px => 0.044 px/mm
    const scale = 0.044;
    const groundY = 136;
    const bayLeftX = 36;
    const bayW = BAY_LENGTH_MM * scale; // 220px = 5,000 mm

    const carL = metrics.lengthMm * scale;
    const carH = metrics.heightMm * scale;
    const clearancePx = Math.max(4, metrics.groundClearanceMm * scale);
    const wbPx = metrics.wheelbaseMm * scale;

    const carStartX = bayLeftX + 6;
    const bodyBottomY = groundY - clearancePx;
    const roofTopY = groundY - carH;

    // Interactive person height (160 / 175 / 185 cm) standing at left
    const personHeightMm = selectedHumanCm * 10;
    const personH = personHeightMm * scale;
    const personTopY = groundY - personH;
    const personX = 18;

    // 2.10 m (2,100 mm) low condo/mall ceiling bar
    const ceilingHeightMm = 2100;
    const ceilingY = groundY - ceilingHeightMm * scale; // ~43.6px

    // Wheel geometry (~680mm diameter => r ~ 15px)
    const wheelR = Math.min(15.5, Math.max(12, carH * 0.21));
    const wheelCenterY = groundY - wheelR;
    const overhangTotal = Math.max(24, carL - wbPx);
    const frontOverhang = overhangTotal * 0.48;
    const frontWheelX = carStartX + frontOverhang;
    const rearWheelX = Math.min(carStartX + carL - 14, frontWheelX + wbPx);

    // Body silhouette profile adapted by bodyType (Sedan/Fastback vs SUV/MPV vs Pickup)
    const isPickup = /Pickup/i.test(car.bodyType);
    const isMPVOrBoxy = /MPV|Boxy|Off-Road/i.test(car.bodyType);
    const isSedanOrCoupe = /Sedan|Fastback|Coupe/i.test(car.bodyType);

    const hoodY = roofTopY + (carH - clearancePx) * (isSedanOrCoupe ? 0.46 : 0.38);
    const hoodEndX = carStartX + carL * (isMPVOrBoxy ? 0.2 : 0.27);
    const windshieldTopX = carStartX + carL * (isMPVOrBoxy ? 0.31 : isSedanOrCoupe ? 0.43 : 0.38);
    const roofRearX =
      carStartX +
      carL * (isPickup ? 0.64 : isMPVOrBoxy ? 0.92 : isSedanOrCoupe ? 0.72 : 0.85);
    const rearDeckY =
      roofTopY + (carH - clearancePx) * (isPickup ? 0.42 : isSedanOrCoupe ? 0.36 : 0.22);
    const carEndX = carStartX + carL;

    const silhouettePath = isPickup
      ? `M ${carStartX} ${bodyBottomY - 3}
         L ${carStartX} ${hoodY + 5}
         Q ${carStartX + 4} ${hoodY} ${hoodEndX} ${hoodY - 2}
         L ${windshieldTopX} ${roofTopY}
         L ${roofRearX} ${roofTopY}
         L ${roofRearX + 4} ${rearDeckY}
         L ${carEndX - 3} ${rearDeckY}
         L ${carEndX} ${bodyBottomY - 3} Z`
      : `M ${carStartX} ${bodyBottomY - 3}
         L ${carStartX} ${hoodY + 5}
         Q ${carStartX + 4} ${hoodY} ${hoodEndX} ${hoodY - 2}
         L ${windshieldTopX} ${roofTopY}
         L ${roofRearX} ${roofTopY}
         L ${carEndX - 4} ${rearDeckY}
         L ${carEndX} ${bodyBottomY - 3} Z`;

    const heightDiffPersonCm = Math.round((metrics.heightMm - personHeightMm) / 10);
    const headEaseLabel =
      metrics.heightMm >= 1660
        ? { label: 'ทรงสูงโปร่ง ก้าวขึ้น-ลงสบาย ไม่ต้องก้มหัว', cls: 'text-emerald-700' }
        : metrics.heightMm >= 1560
          ? { label: 'ความสูงกำลังดี ลุก-นั่งง่าย', cls: 'text-[#1E3A8A]' }
          : { label: 'ทรงสปอร์ตจุดศูนย์ถ่วงต่ำ ต้องย่อตัวก้าวขึ้นรถ', cls: 'text-[#B45309]' };

    return (
      <div
        key={`side-${car.id}`}
        className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 flex flex-col justify-between"
      >
        <div>
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <h3 className={`text-sm font-bold leading-snug ${color.text}`}>{car.name}</h3>
              <p className="text-[11px] text-slate-500">{car.bodyType}</p>
            </div>
            <span className="text-xs font-extrabold text-[#0F172A] tabular-nums shrink-0 bg-white border border-slate-200 px-2 py-0.5 rounded-md">
              สูง {metrics.heightMm.toLocaleString()} มม. ({(metrics.heightMm / 1000).toFixed(2)} ม.)
            </span>
          </div>

          <div className="flex justify-center my-1">
            <svg
              viewBox="0 0 296 168"
              className="w-full h-auto select-none"
              role="img"
              aria-label={`แผนภาพด้านข้างเทียบความสูง ${car.name} สูง ${metrics.heightMm} มม. ยาว ${metrics.lengthMm} มม. ใต้ท้อง ${metrics.groundClearanceMm} มม. เทียบคนสูง 175 ซม.`}
            >
              {/* 2.10m Parking Ceiling Line */}
              <line
                x1={8}
                y1={ceilingY}
                x2={288}
                y2={ceilingY}
                stroke="#94A3B8"
                strokeWidth={1}
                strokeDasharray="4 3"
              />
              <text x={286} y={ceilingY - 4} textAnchor="end" fontSize="8.5" fill="#64748B" fontWeight="600">
                เพดานที่จอดเตี้ย 2.10 ม.
              </text>

              {/* 1.75m Human Reference Line */}
              <line
                x1={personX}
                y1={personTopY}
                x2={275}
                y2={personTopY}
                stroke="#CBD5E1"
                strokeWidth={0.8}
                strokeDasharray="2 3"
              />

              {/* Ground Road Surface */}
              <line x1={6} y1={groundY} x2={288} y2={groundY} stroke="#475569" strokeWidth={1.6} />

              {/* 5.00m Bay Length Reference Ticks on Ground */}
              <line x1={bayLeftX} y1={groundY - 4} x2={bayLeftX} y2={groundY + 5} stroke="#64748B" strokeWidth={1.2} />
              <line
                x1={bayLeftX + bayW}
                y1={groundY - 4}
                x2={bayLeftX + bayW}
                y2={groundY + 5}
                stroke="#64748B"
                strokeWidth={1.2}
              />

              {/* 175 cm Standing Adult Silhouette */}
              <circle cx={personX} cy={personTopY + 5.5} r={5} fill="#64748B" />
              <rect x={personX - 4.5} y={personTopY + 12} width={9} height={28} rx={4} fill="#64748B" />
              <line
                x1={personX - 2.2}
                y1={personTopY + 40}
                x2={personX - 2.5}
                y2={groundY}
                stroke="#64748B"
                strokeWidth={3.2}
                strokeLinecap="round"
              />
              <line
                x1={personX + 2.2}
                y1={personTopY + 40}
                x2={personX + 2.5}
                y2={groundY}
                stroke="#64748B"
                strokeWidth={3.2}
                strokeLinecap="round"
              />
              <text x={personX} y={personTopY - 4} textAnchor="middle" fontSize="8" fill="#475569" fontWeight="700">
                {selectedHumanCm} ซม.
              </text>

              {/* Speed Bump under car center for Ground Clearance reference */}
              <path
                d={`M ${(frontWheelX + rearWheelX) / 2 - 11} ${groundY} Q ${(frontWheelX + rearWheelX) / 2} ${groundY - 4.4 * 2} ${(frontWheelX + rearWheelX) / 2 + 11} ${groundY} Z`}
                fill="#F59E0B"
                opacity={0.75}
              />

              {/* Car Side Body Silhouette */}
              <path
                d={silhouettePath}
                fill={color.fill}
                stroke={color.stroke}
                strokeWidth={2}
                strokeLinejoin="round"
              />

              {/* Side Window Greenhouse */}
              <path
                d={`M ${hoodEndX + 7} ${hoodY - 2}
                   L ${windshieldTopX + 2} ${roofTopY + 4}
                   L ${roofRearX - 5} ${roofTopY + 4}
                   L ${roofRearX - 1} ${hoodY - 2} Z`}
                fill="#FFFFFF"
                fillOpacity={0.78}
                stroke={color.stroke}
                strokeWidth={1}
              />

              {/* Front & Rear Wheels (facing left) */}
              <circle
                cx={frontWheelX}
                cy={wheelCenterY}
                r={wheelR}
                fill="#1E293B"
                stroke="#FFFFFF"
                strokeWidth={1.5}
              />
              <circle cx={frontWheelX} cy={wheelCenterY} r={wheelR * 0.52} fill="#CBD5E1" />

              <circle
                cx={rearWheelX}
                cy={wheelCenterY}
                r={wheelR}
                fill="#1E293B"
                stroke="#FFFFFF"
                strokeWidth={1.5}
              />
              <circle cx={rearWheelX} cy={wheelCenterY} r={wheelR * 0.52} fill="#CBD5E1" />

              {/* Roof Height Callout Line & Dimension */}
              <line
                x1={roofTopY ? Math.min(carEndX + 10, 268) : 250}
                y1={roofTopY}
                x2={Math.min(carEndX + 10, 268)}
                y2={groundY}
                stroke={color.stroke}
                strokeWidth={1.3}
              />
              <line
                x1={windshieldTopX}
                y1={roofTopY}
                x2={Math.min(carEndX + 14, 272)}
                y2={roofTopY}
                stroke={color.stroke}
                strokeWidth={1}
                strokeDasharray="3 2"
              />
              <text
                x={(windshieldTopX + roofRearX) / 2}
                y={roofTopY - 5}
                textAnchor="middle"
                fontSize="9.5"
                fill={color.stroke}
                fontWeight="800"
              >
                สูง {metrics.heightMm.toLocaleString()} มม. ({(metrics.heightMm / 1000).toFixed(2)} ม.)
              </text>

              {/* Wheelbase & Total Length Callout below ground */}
              <line
                x1={frontWheelX}
                y1={groundY + 11}
                x2={rearWheelX}
                y2={groundY + 11}
                stroke={color.stroke}
                strokeWidth={1.2}
              />
              <circle cx={frontWheelX} cy={groundY + 11} r={2} fill={color.stroke} />
              <circle cx={rearWheelX} cy={groundY + 11} r={2} fill={color.stroke} />
              <text
                x={(frontWheelX + rearWheelX) / 2}
                y={groundY + 23}
                textAnchor="middle"
                fontSize="8.5"
                fill="#334155"
                fontWeight="700"
              >
                ฐานล้อ {metrics.wheelbaseMm.toLocaleString()} มม. · ยาวรวม {(metrics.lengthMm / 1000).toFixed(2)} ม.
              </text>
            </svg>
          </div>
        </div>

        {/* Side-view practical breakdown */}
        <div className="pt-3 border-t border-slate-200 space-y-1.5 text-xs tabular-nums">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">ความสูงรถเทียบคนสูง {selectedHumanCm} ซม.</span>
            <span className="font-bold text-[#0F172A]">
              {heightDiffPersonCm >= 0
                ? `รถสูงกว่าคน +${heightDiffPersonCm} ซม.`
                : `รถเตี้ยกว่าศีรษะคน ${Math.abs(heightDiffPersonCm)} ซม.`}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">ความสูงฝาท้ายตอนเปิดสุด / ใต้ท้อง</span>
            <span className="font-bold text-[#1E3A8A]">
              ฝาท้าย ~{(car.deep30Audit.simMetrics.tailgateOpenHeightMm / 1000).toFixed(2)} ม. · ใต้ท้อง {metrics.groundClearanceMm} มม.
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">การก้าวขึ้น-ลง &amp; ทัศนวิสัย</span>
            <span className={`font-semibold text-right ${headEaseLabel.cls}`}>{headEaseLabel.label}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* Section Header + Mode Switcher */}
      <div className="px-5 py-4 bg-[#F8FAFC] border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
            แผนภาพเทียบขนาดตัวรถจริง · จำลองวงเลี้ยว/ทางลาด/จัดของ · เวลาและค่าไฟชาร์จต่อครั้ง
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            แปลงตัวเลขมิลลิเมตรและกิโลวัตต์ให้เห็นภาพจริง: เทียบความสูงด้านข้าง ช่องจอด 2.5×5.0 ม. วงเลี้ยวถนน 2 เลน และเวลา/ค่าไฟชาร์จต่อครั้ง
          </p>
        </div>

        <div className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto overflow-x-auto max-w-full">
          {[
            { id: 'parking' as const, label: 'มุมข้างความสูง + ช่องจอด' },
            { id: 'chargerCost' as const, label: 'ตู้ไฟชาร์จบ้าน & ค่าไฟต่อครั้ง' },
            { id: 'simulators' as const, label: 'กลับรถ 2 เลน · ทางลาด · จัดของ' },
            { id: 'side' as const, label: 'เทียบความสูง (160/175/185 ซม.)' },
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

      {/* Mode 1: Combined Top-Down Parking Bay + Side-View Height Scale Comparison */}
      {visualMode === 'parking' && (
        <div className="p-5 space-y-6">
          {/* Sub-block A: Side-View Height & Profile Scale Comparison */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span className="font-semibold text-[#0F172A]">
                1) มุมมองด้านข้าง (Side-View Height &amp; Profile): เทียบความสูงตัวรถจริงกับคนและเพดานจอดรถ 2.10 ม.
              </span>
              <div className="inline-flex items-center gap-1.5">
                <span>เลือกความสูงคนเทียบ:</span>
                {([160, 175, 185] as const).map((cm) => (
                  <button
                    key={cm}
                    type="button"
                    onClick={() => setSelectedHumanCm(cm)}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold cursor-pointer ${
                      selectedHumanCm === cm
                        ? 'bg-[#1E3A8A] text-white'
                        : 'bg-slate-100 text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    {cm} ซม.
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`grid gap-4 ${
                parsed.length === 1
                  ? 'grid-cols-1 max-w-lg'
                  : parsed.length === 2
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : parsed.length === 3
                      ? 'grid-cols-1 sm:grid-cols-3'
                      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
              }`}
            >
              {parsed.map((item) => renderSideHeightCard(item))}
            </div>
          </div>

          {/* Sub-block B: Top-Down Parking Bay Scale Comparison */}
          <div className="pt-4 border-t border-slate-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span className="font-semibold text-[#0F172A]">
                2) มุมมองด้านบน (Top-Down Parking Bay): เทียบกรอบช่องจอดมาตรฐานห้างในไทย{' '}
                <strong className="text-[#1E3A8A] tabular-nums">กว้าง 2.50 ม. × ยาว 5.00 ม.</strong>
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
                // Uniform scale: 0.044 px/mm => 2500mm = 110px wide, 5000mm = 220px tall
                const scale = 0.044;
                const bayW = BAY_WIDTH_MM * scale; // 110
                const bayH = BAY_LENGTH_MM * scale; // 220
                const bayX = (220 - bayW) / 2; // 55
                const bayY = 30;

                const carW = metrics.widthMm * scale;
                const carL = metrics.lengthMm * scale;
                const carX = 110 - carW / 2;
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

          {/* Sub-block C: Home Wallbox Price, Power Output (kW) & Per-Charge Cost Summary */}
          <div className="pt-4 border-t border-slate-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#0F172A]">
                3) ตู้ไฟชาร์จที่บ้านราคาเท่าไหร่ · จ่ายไฟได้กี่ kW · ชาร์จต่อครั้งราคาเท่าไหร่ (คำนวณตามความจุแบตจริง)
              </span>
              <button
                type="button"
                onClick={() => setVisualMode('chargerCost')}
                className="font-bold text-[#1E3A8A] hover:underline cursor-pointer"
              >
                เปิดเครื่องคำนวณค่าไฟรายเดือนแบบละเอียด →
              </button>
            </div>

            <div
              className={`grid gap-4 ${
                parsed.length === 1
                  ? 'grid-cols-1'
                  : parsed.length === 2
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : parsed.length === 3
                      ? 'grid-cols-1 sm:grid-cols-3'
                      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
              }`}
            >
              {parsed.map(({ car, color }) => {
                const hc = car.deep30Audit.homeCharging;
                return (
                  <div
                    key={`hc-quick-${car.id}`}
                    className="bg-amber-50/40 border border-amber-200/80 rounded-xl p-4 space-y-2.5 text-xs tabular-nums"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className={`text-sm font-bold ${color.text}`}>{car.name}</h3>
                      <span className="px-2 py-0.5 rounded bg-white border border-amber-200 font-extrabold text-[#B45309] shrink-0">
                        แบต {hc.batteryKwh} kWh · รับไฟ AC {hc.carMaxAcKw} kW
                      </span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-white border border-slate-200 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">ชาร์จบ้าน 20–80% (มิเตอร์ TOU):</span>
                        <span className="text-sm font-extrabold text-emerald-700">
                          ~{hc.cost20To80TouBaht} บาท/ครั้ง ({hc.daily20To80HoursAc} ชม.)
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">ชาร์จเต็ม 0–100% (มิเตอร์ TOU):</span>
                        <span className="font-bold text-[#0F172A]">
                          ~{hc.costFullChargeTouBaht} บาท/ครั้ง ({hc.fullChargeHoursAc} ชม.)
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">ชาร์จเต็ม 0–100% (มิเตอร์บ้านปกติ):</span>
                        <span className="font-semibold text-slate-700">~{hc.costFullChargeNormalBaht} บาท/ครั้ง</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">ชาร์จตู้ DC ปั๊มนอกบ้าน (20–80%):</span>
                        <span className="font-semibold text-[#B45309]">~{hc.cost20To80PublicDcBaht} บาท/ครั้ง</span>
                      </div>
                      <div className="pt-1 border-t border-slate-100 flex items-center justify-between gap-2">
                        <span className="text-slate-500">ต้นทุนค่าไฟวิ่งจริง (TOU):</span>
                        <span className="font-extrabold text-[#1E3A8A]">กิโลเมตรละ ~{hc.costPerKmTouBaht} บาท</span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-700 leading-relaxed">
                      <strong className="text-[#0F172A]">ราคาตู้ไฟชาร์จบ้าน (Wallbox) &amp; เบรกเกอร์:</strong>{' '}
                      {hc.wallboxHardwareAndInstallPriceText}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Mode 1B: Dedicated Side-View Height Comparison with 160/175/185 cm switcher */}
      {visualMode === 'side' && (
        <div className="p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              แผนภาพด้านข้างสเกล 1:1 เทียบความสูงตัวรถจริงกับ <strong className="text-[#0F172A]">คนสูง {selectedHumanCm} ซม.</strong> และ <strong className="text-[#0F172A]">เพดานอาคารจอดรถ 2.10 ม.</strong>
            </span>
            <div className="inline-flex items-center gap-1.5">
              <span>เปลี่ยนส่วนสูงคนเทียบ:</span>
              {([160, 175, 185] as const).map((cm) => (
                <button
                  key={cm}
                  type="button"
                  onClick={() => setSelectedHumanCm(cm)}
                  className={`px-2.5 py-1 rounded text-xs font-bold cursor-pointer ${
                    selectedHumanCm === cm
                      ? 'bg-[#1E3A8A] text-white'
                      : 'bg-slate-100 text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {cm} ซม.
                </button>
              ))}
            </div>
          </div>

          <div
            className={`grid gap-4 ${
              parsed.length === 1
                ? 'grid-cols-1 max-w-lg'
                : parsed.length === 2
                  ? 'grid-cols-1 sm:grid-cols-2'
                  : parsed.length === 3
                    ? 'grid-cols-1 sm:grid-cols-3'
                    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {parsed.map((item) => renderSideHeightCard(item))}
          </div>
        </div>
      )}

      {/* Mode 1C: Home Wallbox Price, Power Output (kW/A) & Per-Charge Electricity Cost Calculator */}
      {visualMode === 'chargerCost' && (
        <div className="p-5 space-y-5">
          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
                เจาะลึกค่าตู้ไฟชาร์จที่บ้าน · กำลังไฟที่จ่ายได้ (kW) · ค่าไฟชาร์จต่อครั้ง &amp; รายเดือน
              </h3>
              <p className="text-xs text-slate-600">
                คิดรวมค่าสูญเสียพลังงานตอนแปลงไฟ AC→DC (~8%) + ค่า Ft และภาษีมูลค่าเพิ่ม 7% ตามอัตราค่าไฟจริงในไทยปี 2026
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 shrink-0 text-xs">
              <label htmlFor="monthly-km-slider" className="font-semibold text-slate-700 whitespace-nowrap">
                ระยะทางขับต่อเดือน: <strong className="text-[#1E3A8A] tabular-nums">{monthlyKm.toLocaleString()} กม./เดือน</strong>
              </label>
              <input
                id="monthly-km-slider"
                type="range"
                min={500}
                max={4000}
                step={250}
                value={monthlyKm}
                onChange={(e) => setMonthlyKm(Number(e.target.value))}
                className="w-40 accent-[#1E3A8A] cursor-pointer"
              />
            </div>
          </div>

          <div
            className={`grid gap-4 ${
              parsed.length === 1
                ? 'grid-cols-1'
                : parsed.length === 2
                  ? 'grid-cols-1 lg:grid-cols-2'
                  : 'grid-cols-1 lg:grid-cols-2'
            }`}
          >
            {parsed.map(({ car, color }) => {
              const hc = car.deep30Audit.homeCharging;
              const monthlyTouBaht = Math.round(monthlyKm * hc.costPerKmTouBaht);
              const monthlyNormalBaht = Math.round(monthlyKm * hc.costPerKmNormalBaht);
              const monthlyGasCarBaht = Math.round(monthlyKm * 3.1); // ~11.5 km/L @ 35.5 THB/L
              const monthlySavingsBaht = Math.max(0, monthlyGasCarBaht - monthlyTouBaht);

              return (
                <div
                  key={`hc-full-${car.id}`}
                  className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4 text-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-slate-200">
                    <div>
                      <h4 className={`text-base font-extrabold ${color.text}`}>{car.name}</h4>
                      <p className="text-slate-500 mt-0.5">
                        ความจุแบตเตอรี่ <strong className="text-[#0F172A]">{hc.batteryKwh} kWh</strong> · ตัวรถรับไฟบ้าน AC สูงสุด{' '}
                        <strong className="text-[#1E3A8A]">{hc.carMaxAcKw} kW</strong>
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-md font-bold ${
                        hc.isWallboxIncludedFree
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-amber-50 text-[#B45309] border border-amber-200'
                      }`}
                    >
                      {hc.isWallboxIncludedFree ? 'แถมฟรี Wallbox 7 kW พร้อมติดตั้ง' : 'ต้องซื้อ/ติด Wallbox แยก'}
                    </span>
                  </div>

                  {/* 1. Wallbox Price & Power Output */}
                  <div className="space-y-2">
                    <p className="font-bold text-[#0F172A]">
                      1) ราคาเครื่องชาร์จ Wallbox และตู้ไฟเบรกเกอร์ที่บ้าน:
                    </p>
                    <p className="text-slate-700 leading-relaxed">{hc.wallboxHardwareAndInstallPriceText}</p>
                    <p className="text-slate-600 leading-relaxed">{hc.electricalCabinetAndMeterSetupCostText}</p>
                    <p className="font-semibold text-[#1E3A8A] leading-relaxed">
                      กำลังไฟที่จ่ายได้ &amp; เวลาชาร์จ: {hc.wallboxOutputSpec}
                    </p>
                  </div>

                  {/* 2. Per-Charge Cost Table */}
                  <div className="bg-white border border-slate-200 rounded-lg overflow-hidden tabular-nums">
                    <div className="px-3 py-2 bg-slate-100 border-b border-slate-200 font-bold text-[#0F172A] flex justify-between">
                      <span>2) ค่าไฟในการชาร์จต่อ 1 ครั้ง (แบต {hc.batteryKwh} kWh)</span>
                      <span>ชาร์จ 20–80% / ชาร์จเต็ม 0–100%</span>
                    </div>
                    <div className="divide-y divide-slate-100 p-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <span className="font-bold text-emerald-800">ไฟบ้าน มิเตอร์ TOU (ช่วง Off-Peak 22:00–09:00)</span>
                          <span className="block text-[11px] text-slate-500">เฉลี่ย ~3.10 บ./หน่วย (รวม Ft + VAT + Loss 8%)</span>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-extrabold text-emerald-700">
                            ~{hc.cost20To80TouBaht} บ.
                          </span>{' '}
                          <span className="text-slate-500">/ เต็ม ~{hc.costFullChargeTouBaht} บ.</span>
                        </div>
                      </div>

                      <div className="pt-2 flex items-center justify-between gap-2">
                        <div>
                          <span className="font-bold text-[#0F172A]">ไฟบ้าน มิเตอร์ปกติ (อัตราก้าวหน้าทั่วไป)</span>
                          <span className="block text-[11px] text-slate-500">เฉลี่ย ~4.55 บ./หน่วย (รวม Ft + VAT + Loss 8%)</span>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-bold text-[#0F172A]">
                            ~{hc.cost20To80NormalBaht} บ.
                          </span>{' '}
                          <span className="text-slate-500">/ เต็ม ~{hc.costFullChargeNormalBaht} บ.</span>
                        </div>
                      </div>

                      <div className="pt-2 flex items-center justify-between gap-2">
                        <div>
                          <span className="font-bold text-[#B45309]">ตู้ชาร์จเร็ว DC ตามปั๊ม/ห้างนอกบ้าน</span>
                          <span className="block text-[11px] text-slate-500">เฉลี่ย ~7.90 บ./หน่วย</span>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-bold text-[#B45309]">
                            ~{hc.cost20To80PublicDcBaht} บ.
                          </span>{' '}
                          <span className="text-slate-500">/ เต็ม ~{hc.costFullChargePublicDcBaht} บ.</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 3. Monthly Cost & Savings vs Gasoline */}
                  <div className="p-3 rounded-lg bg-emerald-50/60 border border-emerald-200/80 flex flex-wrap items-center justify-between gap-2 tabular-nums">
                    <div>
                      <span className="font-bold text-emerald-900">
                        วิ่ง {monthlyKm.toLocaleString()} กม./เดือน จ่ายค่าไฟบ้านเพียง:
                      </span>
                      <span className="block text-[11px] text-emerald-800">
                        (ตกกิโลเมตรละ {hc.costPerKmTouBaht} บ. บนมิเตอร์ TOU หรือ {hc.costPerKmNormalBaht} บ. บนมิเตอร์ปกติ)
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-base font-extrabold text-emerald-800">
                        ~{monthlyTouBaht.toLocaleString()} บ./เดือน (TOU)
                      </span>
                      <span className="block text-[11px] font-semibold text-emerald-700">
                        ประหยัดกว่าค่าน้ำมัน ~{monthlySavingsBaht.toLocaleString()} บ./เดือน (มิเตอร์ปกติ ~{monthlyNormalBaht.toLocaleString()} บ.)
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Mode 1D: U-Turn 2-Lane Road, Ramp Angle, Tailgate Height & Real Cargo Tetris Simulators */}
      {visualMode === 'simulators' && (
        <div className="p-5 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {parsed.map(({ car, metrics, color }) => {
              const sim = car.deep30Audit.simMetrics;
              const turnM = metrics.turningRadiusM ?? 5.4;
              const uTurnClearedOneGo = turnM <= 5.25;

              return (
                <div
                  key={`sim-${car.id}`}
                  className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 space-y-4 text-xs"
                >
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
                    <h3 className={`text-sm sm:text-base font-extrabold ${color.text}`}>{car.name}</h3>
                    <span className="font-bold text-[#0F172A] tabular-nums">
                      วงเลี้ยว {turnM} ม. · ใต้ท้อง {metrics.groundClearanceMm} มม.
                    </span>
                  </div>

                  {/* Visual U-Turn & Ramp SVG */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Left SVG: 2-Lane Road U-Turn */}
                    <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1.5">
                      <p className="font-bold text-[#0F172A]">1) จำลองกลับรถถนน 2 เลนไทย (กว้าง 11 ม.)</p>
                      <svg viewBox="0 0 200 115" className="w-full h-auto select-none">
                        {/* 2-Lane Road Background */}
                        <rect x={10} y={14} width={180} height={86} rx={4} fill="#F1F5F9" stroke="#64748B" strokeWidth={1.5} />
                        {/* Center Lane Divider */}
                        <line x1={10} y1={57} x2={155} y2={57} stroke="#F59E0B" strokeWidth={1.8} strokeDasharray="6 4" />
                        {/* U-Turn Arc based on turningRadiusM */}
                        {(() => {
                          const arcSpanPx = Math.min(82, Math.max(46, Math.round((sim.uTurnRoadWidthNeededM / 12.5) * 78)));
                          const endY = 82 - arcSpanPx;
                          return (
                            <>
                              <path
                                d={`M 55 82 L 125 82 A ${arcSpanPx / 2} ${arcSpanPx / 2} 0 0 0 125 ${endY} L 65 ${endY}`}
                                fill="none"
                                stroke={uTurnClearedOneGo ? '#047857' : '#D97706'}
                                strokeWidth={2.5}
                                strokeDasharray="4 2"
                              />
                              <circle cx={125} cy={endY} r={4} fill={uTurnClearedOneGo ? '#047857' : '#D97706'} />
                            </>
                          );
                        })()}
                        <text x={18} y={27} fontSize="8.5" fill="#334155" fontWeight="700">
                          ใช้ความกว้างถนน ~{sim.uTurnRoadWidthNeededM} ม.
                        </text>
                        <text
                          x={18}
                          y={95}
                          fontSize="8.5"
                          fill={uTurnClearedOneGo ? '#047857' : '#B45309'}
                          fontWeight="700"
                        >
                          {uTurnClearedOneGo ? '✓ เลี้ยวกลับรถพ้นในทีเดียว' : '⚠ ซอยแคบต้องถอยแก้ 1 จังหวะ'}
                        </text>
                      </svg>
                      <p className="text-[11px] text-slate-600 leading-snug">{sim.uTurnTwoLaneVerdict}</p>
                    </div>

                    {/* Right SVG: Mall Ramp Angle & Tailgate Ceiling Height */}
                    <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1.5">
                      <p className="font-bold text-[#0F172A]">2) ทางลาดห้างชัน &amp; ความสูงฝาท้ายเปิดสุด</p>
                      <svg viewBox="0 0 200 115" className="w-full h-auto select-none">
                        {/* Low Condo Pipe Ceiling at 2.00m */}
                        <line x1={10} y1={20} x2={190} y2={20} stroke="#DC2626" strokeWidth={1.2} strokeDasharray="4 3" />
                        <text x={186} y={15} textAnchor="end" fontSize="8" fill="#DC2626" fontWeight="700">
                          ท่อเพดานคอนโดเตี้ย 2.00 ม.
                        </text>
                        {/* Ramp Slope */}
                        <path d="M 10 92 L 95 92 L 185 64" fill="none" stroke="#475569" strokeWidth={2} />
                        {/* Car on Ramp Crest */}
                        <rect
                          x={62}
                          y={54}
                          width={64}
                          height={24}
                          rx={5}
                          transform="rotate(-9 94 66)"
                          fill={color.fill}
                          stroke={color.stroke}
                          strokeWidth={1.8}
                        />
                        <text x={14} y={40} fontSize="8.5" fill="#0F172A" fontWeight="700">
                          มุมปะทะ ~{sim.approachAngleEstDeg}° · มุมคร่อม ~{sim.breakoverAngleEstDeg}°
                        </text>
                        <text x={14} y={53} fontSize="8.5" fill="#1E3A8A" fontWeight="700">
                          ฝาท้ายเปิดสูงสุด ~{(sim.tailgateOpenHeightMm / 1000).toFixed(2)} ม.
                        </text>
                        <text x={14} y={107} fontSize="8.5" fill="#B45309" fontWeight="700">
                          ความเสี่ยงขูดทางลาด: {sim.rampScrapeRiskLevel}
                        </text>
                      </svg>
                      <p className="text-[11px] text-slate-600 leading-snug">
                        ลุยน้ำรอระบายได้สูงสุด ~{sim.wadingDepthCm} ซม. · ฝาท้ายเปิดสุดสูง {(sim.tailgateOpenHeightMm / 1000).toFixed(2)} ม.
                      </p>
                    </div>
                  </div>

                  {/* Cargo Tetris & Ownership Quick Facts */}
                  <div className="p-3 rounded-lg bg-white border border-slate-200 space-y-1.5">
                    <p className="font-bold text-[#1E3A8A]">
                      3) การจัดวางสัมภาระท้ายรถจริง (ไม่พับเบาะหลัง) &amp; ค่าดูแลรักษา:
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      • <strong>จัดกระเป๋าเดินทางจริง:</strong> ใส่กระเป๋าใหญ่ 28&quot; ได้ <strong>{sim.fits28InchSuitcases} ใบ</strong> + กระเป๋า 20&quot; ได้ <strong>{sim.fits20InchSuitcases} ใบ</strong> ({sim.fitsStrollerAndGolfBag})
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      • <strong>ค่ายาง &amp; ประกันชั้น 1:</strong> {sim.tireSizeAndSetPrice} · {sim.insuranceYear1Range}
                    </p>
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
