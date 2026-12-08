import { useState } from 'react';
import { Check, Ruler, Users, X } from 'lucide-react';
import type { EnrichedEVModel } from '../data/evEnrichment';
import { parseEVMetrics } from '../data/evMetrics';
import { getCabinSpaceMetrics, type CabinSpaceMetrics } from '../utils/evSummary';

interface CabinSpaceComparatorProps {
  cars: EnrichedEVModel[];
}

type PassengerHeight = 160 | 175 | 185;
type ViewMode = 'side' | 'topdown';

const CAR_ACCENTS = ['#1E3A8A', '#047857', '#B45309', '#6D28D9'];

function SideCrossSectionSvg({
  metrics,
  passengerHeight,
  accent,
}: {
  metrics: CabinSpaceMetrics;
  passengerHeight: PassengerHeight;
  accent: string;
}) {
  const headroom = metrics.headroomCmByHeight[passengerHeight];
  const kneeRoom =
    passengerHeight === 160
      ? metrics.rearKneeRoomCm + 4
      : passengerHeight === 185
        ? Math.max(8, metrics.rearKneeRoomCm - 3)
        : metrics.rearKneeRoomCm;

  // Map real cm values to clean SVG coordinates (viewBox 400 x 215)
  const floorY = 164;
  // Roof Y: higher headroom = higher ceiling
  const roofY = Math.max(24, Math.min(54, 52 - (headroom - 6) * 1.4));
  // Cushion height: 29..35 cm -> 30..42 px above floor
  const cushionHeightPx = Math.round(28 + (metrics.seatCushionHeightCm - 28) * 1.8);
  const cushionTopY = floorY - cushionHeightPx;

  // Passenger scale by height
  const torsoLen = passengerHeight === 160 ? 50 : passengerHeight === 175 ? 58 : 65;
  const headRadius = 11;
  const hipX = 296;
  const hipY = cushionTopY - 8;
  const shoulderX = 312;
  const shoulderY = hipY - torsoLen;
  const headCx = 307;
  const headCy = Math.max(roofY + headRadius + 4, shoulderY - headRadius - 4);

  // Knee position (high floor = slightly higher knee)
  const kneeRaise = metrics.seatCushionHeightCm <= 30 ? 8 : 2;
  const kneeX = 234;
  const kneeY = hipY - kneeRaise;

  // Front seatback X depends on kneeRoom (more knee room -> front seat further left)
  const kneeGapPx = Math.max(28, Math.min(84, Math.round(kneeRoom * 2.5)));
  const frontBackX = Math.max(106, kneeX - kneeGapPx);

  // Foot position
  const ankleX = metrics.canTuckFeetUnderFrontSeat ? frontBackX - 8 : Math.max(frontBackX + 12, kneeX - 18);
  const ankleY = floorY - 5;

  // Front seat base clearance
  const frontRailBottomY = metrics.canTuckFeetUnderFrontSeat ? floorY - 19 : floorY - 5;

  return (
    <svg
      viewBox="0 0 400 215"
      className="w-full h-auto block select-none rounded-xl border border-slate-200/80 bg-[#F8FAFC]"
      role="img"
      aria-label={`ภาพตัดขวางท่านั่งเบาะหลังสำหรับคนสูง ${passengerHeight} ซม.`}
    >
      <defs>
        <pattern id={`grid-side-${accent.replace('#', '')}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" strokeWidth="0.6" />
        </pattern>
        <pattern id="battery-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#CBD5E1" strokeWidth="1.5" />
        </pattern>
      </defs>

      <rect width="400" height="215" fill={`url(#grid-side-${accent.replace('#', '')})`} />

      {/* Cabin outer ceiling & rear slope */}
      <path
        d={`M 36 ${roofY + 26} Q 68 ${roofY} 118 ${roofY} L 328 ${roofY} Q 358 ${roofY + 4} 374 ${roofY + 34} L 374 ${floorY} L 36 ${floorY} Z`}
        fill="#FFFFFF"
        fillOpacity="0.88"
        stroke="#94A3B8"
        strokeWidth="1.6"
      />

      {/* Floor line + Underfloor EV battery pack */}
      <rect
        x="48"
        y={floorY}
        width="314"
        height="18"
        rx="4"
        fill="url(#battery-hatch)"
        stroke="#94A3B8"
        strokeWidth="1.2"
      />
      <text x="205" y={floorY + 12.5} textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">
        ชุดแบตเตอรี่ใต้พื้นรถ ({metrics.isFlatFloor ? 'พื้นเรียบ' : 'มีสันกลางเตี้ย'})
      </text>

      {/* Front Seat (Left) */}
      <g>
        {/* Front seat cushion */}
        <path
          d={`M ${frontBackX - 58} ${floorY - 34} L ${frontBackX - 10} ${floorY - 34} Q ${frontBackX - 2} ${floorY - 34} ${frontBackX - 2} ${floorY - 24} L ${frontBackX - 2} ${frontRailBottomY} L ${frontBackX - 54} ${frontRailBottomY} Z`}
          fill="#E2E8F0"
          stroke="#64748B"
          strokeWidth="1.4"
        />
        {/* Front seatback */}
        <path
          d={`M ${frontBackX - 16} ${floorY - 34} L ${frontBackX - 4} ${roofY + 34} Q ${frontBackX} ${roofY + 28} ${frontBackX + 8} ${roofY + 32} L ${frontBackX + 2} ${floorY - 28} Z`}
          fill="#CBD5E1"
          stroke="#64748B"
          strokeWidth="1.4"
        />
        {/* Front seat rail legs */}
        <line x1={frontBackX - 46} y1={frontRailBottomY} x2={frontBackX - 46} y2={floorY} stroke="#64748B" strokeWidth="2.5" />
        {!metrics.canTuckFeetUnderFrontSeat && (
          <line x1={frontBackX - 8} y1={frontRailBottomY} x2={frontBackX - 8} y2={floorY} stroke="#64748B" strokeWidth="2.5" />
        )}
        <text x={frontBackX - 30} y={floorY - 40} textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748B">
          เบาะหน้า
        </text>
      </g>

      {/* Rear Seat Bench (Right) */}
      <g>
        {/* Rear seat base */}
        <rect
          x="252"
          y={cushionTopY}
          width="94"
          height={cushionHeightPx}
          rx="6"
          fill="#E2E8F0"
          stroke="#64748B"
          strokeWidth="1.4"
        />
        {/* Rear seat backrest */}
        <path
          d={`M 326 ${cushionTopY} L 344 ${roofY + 24} Q 352 ${roofY + 22} 356 ${roofY + 30} L 346 ${cushionTopY + 10} Z`}
          fill="#CBD5E1"
          stroke="#64748B"
          strokeWidth="1.4"
        />
        {/* Cushion height callout */}
        <line x1="358" y1={cushionTopY} x2="358" y2={floorY} stroke="#64748B" strokeWidth="1" strokeDasharray="2 2" />
        <text x="362" y={(cushionTopY + floorY) / 2 + 3} fontSize="8.5" fontWeight="700" fill="#475569">
          {metrics.seatCushionHeightCm} ซม.
        </text>
      </g>

      {/* Seated Passenger Silhouette (scaled to 160 / 175 / 185 cm) */}
      <g stroke={accent} strokeLinecap="round" strokeLinejoin="round">
        {/* Head */}
        <circle cx={headCx} cy={headCy} r={headRadius} fill={accent} fillOpacity="0.16" strokeWidth="2.2" />
        {/* Torso */}
        <line x1={shoulderX} y1={shoulderY} x2={hipX} y2={hipY} strokeWidth="7" strokeOpacity="0.24" />
        <line x1={shoulderX} y1={shoulderY} x2={hipX} y2={hipY} strokeWidth="2.4" />
        {/* Thigh */}
        <line x1={hipX} y1={hipY} x2={kneeX} y2={kneeY} strokeWidth="6.5" strokeOpacity="0.24" />
        <line x1={hipX} y1={hipY} x2={kneeX} y2={kneeY} strokeWidth="2.4" />
        {/* Shin */}
        <line x1={kneeX} y1={kneeY} x2={ankleX + 12} y2={ankleY} strokeWidth="5.5" strokeOpacity="0.24" />
        <line x1={kneeX} y1={kneeY} x2={ankleX + 12} y2={ankleY} strokeWidth="2.4" />
        {/* Foot */}
        <line x1={ankleX + 12} y1={ankleY} x2={ankleX - 10} y2={ankleY} strokeWidth="4" />
      </g>

      {/* DIMENSION 1: Headroom vertical callout */}
      <g>
        <line x1={headCx} y1={roofY + 1} x2={headCx} y2={headCy - headRadius - 1} stroke="#047857" strokeWidth="1.6" />
        <line x1={headCx - 4} y1={roofY + 2} x2={headCx + 4} y2={roofY + 2} stroke="#047857" strokeWidth="1.4" />
        <line x1={headCx - 4} y1={headCy - headRadius - 1} x2={headCx + 4} y2={headCy - headRadius - 1} stroke="#047857" strokeWidth="1.4" />
        <rect x={headCx - 78} y={Math.max(4, roofY - 14)} width="74" height="17" rx="4" fill="#ECFDF5" stroke="#047857" strokeWidth="1" />
        <text x={headCx - 41} y={Math.max(15.5, roofY - 2.5)} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#065F46">
          เหนือหัว ~{headroom} ซม.
        </text>
      </g>

      {/* DIMENSION 2: Knee clearance horizontal callout */}
      <g>
        <line x1={frontBackX + 5} y1={kneeY - 22} x2={kneeX} y2={kneeY - 22} stroke={accent} strokeWidth="1.8" />
        <line x1={frontBackX + 5} y1={kneeY - 27} x2={frontBackX + 5} y2={kneeY - 17} stroke={accent} strokeWidth="1.6" />
        <line x1={kneeX} y1={kneeY - 27} x2={kneeX} y2={kneeY - 17} stroke={accent} strokeWidth="1.6" />
        <rect
          x={(frontBackX + 5 + kneeX) / 2 - 40}
          y={kneeY - 43}
          width="80"
          height="17"
          rx="4"
          fill="#EFF6FF"
          stroke={accent}
          strokeWidth="1"
        />
        <text
          x={(frontBackX + 5 + kneeX) / 2}
          y={kneeY - 31.5}
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="800"
          fill={accent}
        >
          เข่าเหลือ ~{kneeRoom} ซม.
        </text>
      </g>

      {/* DIMENSION 3: Rear Legroom & Toe tuck callouts */}
      <g>
        <rect
          x="36"
          y="189"
          width="116"
          height="19"
          rx="4"
          fill="#EFF6FF"
          stroke={accent}
          strokeWidth="1"
        />
        <text x="94" y="201.5" textAnchor="middle" fontSize="9.2" fontWeight="800" fill={accent}>
          วางขาหลัง ~{metrics.rearLegroomCm} ซม.
        </text>

        <rect
          x="158"
          y="189"
          width="116"
          height="19"
          rx="4"
          fill={metrics.canTuckFeetUnderFrontSeat ? '#ECFDF5' : '#FFFBEB'}
          stroke={metrics.canTuckFeetUnderFrontSeat ? '#10B981' : '#F59E0B'}
          strokeWidth="1"
        />
        <text
          x="216"
          y="201.5"
          textAnchor="middle"
          fontSize="9"
          fontWeight="800"
          fill={metrics.canTuckFeetUnderFrontSeat ? '#065F46' : '#92400E'}
        >
          {metrics.canTuckFeetUnderFrontSeat ? 'สอดปลายเท้าได้' : 'ช่องสอดเท้าตื้น'}
        </text>

        <rect x="280" y="189" width="94" height="19" rx="4" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
        <text x="327" y="201.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#334155">
          คนสูง {passengerHeight} ซม.
        </text>
      </g>
    </svg>
  );
}

function TopDownFootwellSvg({
  metrics,
  accent,
  isTwoRearSeats,
}: {
  metrics: CabinSpaceMetrics;
  accent: string;
  isTwoRearSeats: boolean;
}) {
  // Scale cabin width visually between 118..156 cm -> SVG width 220..310 px
  const normalizedW = Math.max(0, Math.min(1, (metrics.footwellWidthCm - 115) / 45));
  const cabinW = Math.round(224 + normalizedW * 88);
  const cabinX = Math.round((400 - cabinW) / 2);
  const cabinRight = cabinX + cabinW;

  // Footwell depth scaled 24..46 cm -> 46..74 px
  const normalizedD = Math.max(0, Math.min(1, (metrics.footwellDepthCm - 22) / 26));
  const footwellDepthPx = Math.round(46 + normalizedD * 28);

  const frontSeatTop = 28;
  const frontSeatH = 44;
  const footwellTop = frontSeatTop + frontSeatH + 4;
  const footwellBottom = footwellTop + footwellDepthPx;
  const rearSeatTop = footwellBottom + 4;
  const rearSeatH = 40;

  const frontSeatW = Math.round((cabinW - 38) / 2);

  return (
    <svg
      viewBox="0 0 400 215"
      className="w-full h-auto block select-none rounded-xl border border-slate-200/80 bg-[#F8FAFC]"
      role="img"
      aria-label={`ผังที่วางเท้าด้านบน กว้าง ${metrics.footwellWidthCm} ซม. ลึก ${metrics.footwellDepthCm} ซม.`}
    >
      <defs>
        <pattern id={`grid-top-${accent.replace('#', '')}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" strokeWidth="0.6" />
        </pattern>
      </defs>

      <rect width="400" height="215" fill={`url(#grid-top-${accent.replace('#', '')})`} />

      {/* Outer Cabin Interior Frame */}
      <rect
        x={cabinX}
        y="16"
        width={cabinW}
        height={rearSeatTop + rearSeatH - 6}
        rx="16"
        fill="#FFFFFF"
        stroke="#64748B"
        strokeWidth="1.8"
      />

      {/* Front Left Passenger Seat */}
      <rect
        x={cabinX + 10}
        y={frontSeatTop}
        width={frontSeatW}
        height={frontSeatH}
        rx="8"
        fill="#E2E8F0"
        stroke="#64748B"
        strokeWidth="1.3"
      />
      <text x={cabinX + 10 + frontSeatW / 2} y={frontSeatTop + 25} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">
        คนนั่งหน้า
      </text>

      {/* Center Console between front seats */}
      <rect
        x={200 - 11}
        y={frontSeatTop + 2}
        width="22"
        height={frontSeatH - 2}
        rx="5"
        fill="#CBD5E1"
        stroke="#64748B"
        strokeWidth="1.1"
      />

      {/* Front Right Driver Seat (RHD Thailand) */}
      <rect
        x={cabinRight - 10 - frontSeatW}
        y={frontSeatTop}
        width={frontSeatW}
        height={frontSeatH}
        rx="8"
        fill="#E2E8F0"
        stroke="#64748B"
        strokeWidth="1.3"
      />
      <text
        x={cabinRight - 10 - frontSeatW / 2}
        y={frontSeatTop + 25}
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="700"
        fill="#475569"
      >
        คนขับ (ขวา)
      </text>

      {/* Rear Footwell Shaded Zone */}
      <rect
        x={cabinX + 8}
        y={footwellTop}
        width={cabinW - 16}
        height={footwellDepthPx}
        rx="6"
        fill={accent}
        fillOpacity="0.11"
        stroke={accent}
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />

      {/* Center Tunnel Indicator if NOT flat floor */}
      {!metrics.isFlatFloor && (
        <rect
          x="188"
          y={footwellTop + 2}
          width="24"
          height={footwellDepthPx - 4}
          rx="4"
          fill="#FDE68A"
          fillOpacity="0.7"
          stroke="#D97706"
          strokeWidth="1"
          strokeDasharray="3 2"
        />
      )}

      {/* Footwell Width Arrow */}
      <line
        x1={cabinX + 12}
        y1={footwellTop + footwellDepthPx / 2}
        x2={cabinRight - 12}
        y2={footwellTop + footwellDepthPx / 2}
        stroke={accent}
        strokeWidth="1.6"
      />
      <line
        x1={cabinX + 12}
        y1={footwellTop + footwellDepthPx / 2 - 5}
        x2={cabinX + 12}
        y2={footwellTop + footwellDepthPx / 2 + 5}
        stroke={accent}
        strokeWidth="1.6"
      />
      <line
        x1={cabinRight - 12}
        y1={footwellTop + footwellDepthPx / 2 - 5}
        x2={cabinRight - 12}
        y2={footwellTop + footwellDepthPx / 2 + 5}
        stroke={accent}
        strokeWidth="1.6"
      />
      <rect
        x="130"
        y={footwellTop + footwellDepthPx / 2 - 11}
        width="140"
        height="22"
        rx="5"
        fill="#FFFFFF"
        stroke={accent}
        strokeWidth="1.2"
      />
      <text
        x="200"
        y={footwellTop + footwellDepthPx / 2 + 3.5}
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="800"
        fill={accent}
      >
        กว้างที่วางเท้า ~{metrics.footwellWidthCm} ซม.
      </text>

      {/* Footwell Depth Callout (Right Side Outside Frame) */}
      <line
        x1={cabinRight + 10}
        y1={footwellTop}
        x2={cabinRight + 10}
        y2={footwellBottom}
        stroke="#047857"
        strokeWidth="1.6"
      />
      <line x1={cabinRight + 6} y1={footwellTop} x2={cabinRight + 14} y2={footwellTop} stroke="#047857" strokeWidth="1.5" />
      <line x1={cabinRight + 6} y1={footwellBottom} x2={cabinRight + 14} y2={footwellBottom} stroke="#047857" strokeWidth="1.5" />
      <text
        x={Math.min(394, cabinRight + 16)}
        y={footwellTop + footwellDepthPx / 2 - 2}
        fontSize="9"
        fontWeight="800"
        fill="#065F46"
      >
        ลึก
      </text>
      <text
        x={Math.min(394, cabinRight + 16)}
        y={footwellTop + footwellDepthPx / 2 + 10}
        fontSize="9.5"
        fontWeight="800"
        fill="#065F46"
      >
        {metrics.footwellDepthCm} ซม.
      </text>

      {/* Rear Bench */}
      <rect
        x={cabinX + 10}
        y={rearSeatTop}
        width={cabinW - 20}
        height={rearSeatH}
        rx="9"
        fill="#E2E8F0"
        stroke="#64748B"
        strokeWidth="1.3"
      />
      {/* Seat cushions dividers (2 or 3 seats) */}
      {isTwoRearSeats ? (
        <line x1="200" y1={rearSeatTop + 4} x2="200" y2={rearSeatTop + rearSeatH - 4} stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 2" />
      ) : (
        <>
          <line
            x1={cabinX + 10 + (cabinW - 20) / 3}
            y1={rearSeatTop + 4}
            x2={cabinX + 10 + (cabinW - 20) / 3}
            y2={rearSeatTop + rearSeatH - 4}
            stroke="#94A3B8"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
          <line
            x1={cabinX + 10 + ((cabinW - 20) * 2) / 3}
            y1={rearSeatTop + 4}
            x2={cabinX + 10 + ((cabinW - 20) * 2) / 3}
            y2={rearSeatTop + rearSeatH - 4}
            stroke="#94A3B8"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
        </>
      )}
      <text x="200" y={rearSeatTop + 24} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#334155">
        {isTwoRearSeats ? 'เบาะหลัง 2 ที่นั่ง' : 'เบาะหลัง 3 ที่นั่ง'} · {metrics.isFlatFloor ? 'พื้นเรียบ 100%' : 'มีสันกลางเตี้ย'}
      </text>
    </svg>
  );
}

export function CabinSpaceComparator({ cars }: CabinSpaceComparatorProps) {
  const [passengerHeight, setPassengerHeight] = useState<PassengerHeight>(175);
  const [viewMode, setViewMode] = useState<ViewMode>('side');

  if (cars.length === 0) return null;

  const entries = cars.map((car, index) => ({
    car,
    metrics: getCabinSpaceMetrics(car),
    rawMetrics: parseEVMetrics(car),
    accent: CAR_ACCENTS[index % CAR_ACCENTS.length],
  }));

  const isMulti = entries.length > 1;

  // Winners when comparing 2+ cars
  const widestFootwell = isMulti
    ? entries.reduce((best, cur) =>
        cur.metrics.footwellWidthCm > best.metrics.footwellWidthCm ? cur : best
      )
    : null;
  const longestKneeRoom = isMulti
    ? entries.reduce((best, cur) =>
        cur.metrics.rearKneeRoomCm > best.metrics.rearKneeRoomCm ? cur : best
      )
    : null;
  const highestHeadroom = isMulti
    ? entries.reduce((best, cur) =>
        cur.metrics.headroomCmByHeight[passengerHeight] >
        best.metrics.headroomCmByHeight[passengerHeight]
          ? cur
          : best
      )
    : null;

  return (
    <section className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 space-y-5">
      {/* Header + Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A] mb-1">
            <Ruler className="w-4 h-4" />
            <span>ผังจำลองพื้นที่ภายในห้องโดยสาร</span>
          </div>
          <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
            {isMulti
              ? `เทียบพื้นที่วางเท้าและท่านั่งเบาะหลัง (${entries.length} รุ่น)`
              : 'พื้นที่วางเท้าเบาะหลัง · ระยะเข่า · เหนือหัว และท่านั่งจริง'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            คำนวณจากระยะฐานล้อ ความกว้าง-สูงตัวถังจริง และลักษณะพื้นแบตเตอรี่ของรถแต่ละรุ่น
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* View Mode Toggle */}
          <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200/80">
            <button
              type="button"
              onClick={() => setViewMode('side')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'side'
                  ? 'bg-[#0F172A] text-white'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              ภาพตัดขวางท่านั่ง
            </button>
            <button
              type="button"
              onClick={() => setViewMode('topdown')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'topdown'
                  ? 'bg-[#0F172A] text-white'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              ผังที่วางเท้าด้านบน
            </button>
          </div>

          {/* Passenger Height Selector */}
          <div className="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200/80 tabular-nums">
            <span className="px-2 text-[11px] font-bold text-slate-500 hidden sm:inline">
              คนนั่งสูง:
            </span>
            {([160, 175, 185] as const).map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setPassengerHeight(h)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  passengerHeight === h
                    ? 'bg-[#1E3A8A] text-white'
                    : 'text-slate-700 hover:bg-white'
                }`}
              >
                {h} ซม.
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Multi-Car Quick Winner Strip */}
      {isMulti && widestFootwell && longestKneeRoom && highestHeadroom && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs tabular-nums">
          <div>
            <span className="text-slate-500 block">ที่วางเท้ากว้างสุด</span>
            <span className="font-extrabold text-[#0F172A]">
              {widestFootwell.car.name}{' '}
              <span className="text-[#1E3A8A]">(~{widestFootwell.metrics.footwellWidthCm} ซม.)</span>
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">พื้นที่วางขาหลังยาวสุด (Legroom)</span>
            <span className="font-extrabold text-[#0F172A]">
              {longestKneeRoom.car.name}{' '}
              <span className="text-emerald-700">
                (~{longestKneeRoom.metrics.rearLegroomCm} ซม. · เข่า ~{longestKneeRoom.metrics.rearKneeRoomCm} ซม.)
              </span>
            </span>
          </div>
          <div>
            <span className="text-slate-500 block">เหนือหัวโปร่งสุด (คนสูง {passengerHeight} ซม.)</span>
            <span className="font-extrabold text-[#0F172A]">
              {highestHeadroom.car.name}{' '}
              <span className="text-amber-700">
                (~{highestHeadroom.metrics.headroomCmByHeight[passengerHeight]} ซม.)
              </span>
            </span>
          </div>
        </div>
      )}

      {/* Diagrams Grid */}
      <div className={`grid grid-cols-1 ${isMulti ? 'lg:grid-cols-2' : ''} gap-5`}>
        {entries.map(({ car, metrics, rawMetrics, accent }) => {
          const isTwoRearSeats = /4 ที่นั่ง/.test(car.dimensions.seating) || rawMetrics.lengthMm < 3800;
          const headroom = metrics.headroomCmByHeight[passengerHeight];
          const kneeAtHeight =
            passengerHeight === 160
              ? metrics.rearKneeRoomCm + 4
              : passengerHeight === 185
                ? Math.max(8, metrics.rearKneeRoomCm - 3)
                : metrics.rearKneeRoomCm;

          return (
            <div
              key={car.id}
              className="rounded-xl border border-slate-200/90 bg-white p-4 space-y-3.5"
            >
              {/* Model Title Row */}
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-xs font-bold" style={{ color: accent }}>
                    {car.brand}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#0F172A] truncate">
                    {car.name}
                  </h3>
                </div>
                <span className="text-xs font-semibold text-slate-500 tabular-nums">
                  ฐานล้อ {(rawMetrics.wheelbaseMm / 1000).toFixed(2)} ม. · กว้าง {(rawMetrics.widthMm / 1000).toFixed(2)} ม. · สูง {(rawMetrics.heightMm / 1000).toFixed(2)} ม.
                </span>
              </div>

              {/* Blueprint SVG */}
              <div className={isMulti ? '' : 'max-w-2xl mx-auto'}>
                {viewMode === 'side' ? (
                  <SideCrossSectionSvg
                    metrics={metrics}
                    passengerHeight={passengerHeight}
                    accent={accent}
                  />
                ) : (
                  <TopDownFootwellSvg
                    metrics={metrics}
                    accent={accent}
                    isTwoRearSeats={isTwoRearSeats}
                  />
                )}
              </div>

              {/* Crisp 4-Cell Measurement Readout */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs tabular-nums">
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70">
                  <div className="text-slate-500">ความยาววางขาหลัง (Legroom)</div>
                  <div className="font-extrabold text-[#1E3A8A] mt-0.5">
                    ~{metrics.rearLegroomCm} ซม. (เข่า ~{kneeAtHeight})
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70">
                  <div className="text-slate-500">ที่วางเท้ากว้าง × ลึก</div>
                  <div className="font-extrabold text-[#0F172A] mt-0.5">
                    {metrics.footwellWidthCm} × {metrics.footwellDepthCm} ซม.
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70">
                  <div className="text-slate-500">เหนือหัว ({passengerHeight}) / เบาะสูง</div>
                  <div className="font-extrabold text-[#0F172A] mt-0.5">
                    ~{headroom} ซม. · เบาะ {metrics.seatCushionHeightCm} ซม.
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70">
                  <div className="text-slate-500">สอดเท้าใต้เบาะหน้า</div>
                  <div
                    className={`font-extrabold mt-0.5 inline-flex items-center gap-1 ${
                      metrics.canTuckFeetUnderFrontSeat ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {metrics.canTuckFeetUnderFrontSeat ? (
                      <>
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        <span>มีช่องสอดได้</span>
                      </>
                    ) : (
                      <>
                        <X className="w-3.5 h-3.5 shrink-0" />
                        <span>ช่องตื้น</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Practical Sitting Verdict */}
              <div className="p-3 rounded-lg bg-slate-50/90 border border-slate-200/70 space-y-1 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                <div className="flex items-start gap-2">
                  <Users className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#0F172A]">คนสูง {passengerHeight} ซม.: </strong>
                    {metrics.verdictByHeight[passengerHeight]}
                  </div>
                </div>
                <div className="pl-6 text-slate-600">
                  <strong className="text-slate-800">ท่านั่ง &amp; ความกว้างเบาะหลัง: </strong>
                  {metrics.kneePostureLabel} · {metrics.rearShoulderVerdict}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
