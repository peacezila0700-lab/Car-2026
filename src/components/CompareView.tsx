import { useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Eye, Plus, SlidersHorizontal, Trash2, X, ZoomIn } from 'lucide-react';
import { formatTHB, getEVComputedMeta, type EVModel } from '../data/evData';
import { FULL_EV_CATALOG, type EnrichedEVModel } from '../data/evEnrichment';
import { parseEVMetrics } from '../data/evMetrics';
import { SmartCarImage } from './SmartCarImage';
import { TripChargingSimulator } from './TripChargingSimulator';
import { VisualScaleComparator } from './VisualScaleComparator';

interface CompareViewProps {
  compareIds: string[];
  onSetCompareIds: (ids: string[]) => void;
  onOpenDetail: (car: EnrichedEVModel) => void;
  onOpenLightbox: (car: EnrichedEVModel, angleIndex: number) => void;
}

const COMPARE_PRESETS: { label: string; ids: string[] }[] = [
  {
    label: 'ตัวคุ้ม 4 แสน (City/Hatch)',
    ids: ['byd-atto-1', 'geely-ex2', 'byd-dolphin', 'gac-aion-ut'],
  },
  {
    label: 'B-SUV ยอดนิยม 5–7 แสน',
    ids: ['jaecoo-5-ev', 'changan-nevo-q05', 'byd-atto-2', 'mg-s5-ev'],
  },
  {
    label: 'C-SUV ตัวท็อป 7–9 แสน',
    ids: ['byd-atto-3-my2026', 'deepal-s05-bev', 'geely-ex5-my2026', 'gac-aion-v'],
  },
  {
    label: 'เทียบ ORA Good Cat vs คู่แข่ง',
    ids: ['gwm-ora-good-cat-ckd', 'byd-dolphin', 'mg4-electric-my2026', 'gac-aion-ut'],
  },
];

interface CompareRowDef {
  id: string;
  group: string;
  label: string;
  getCompareKey: (car: EnrichedEVModel) => string;
  winDirection?: 'higher' | 'lower';
  winLabel?: string;
  getScore?: (car: EnrichedEVModel) => number | null;
  render: (car: EnrichedEVModel) => React.ReactNode;
}

export function CompareView({
  compareIds,
  onSetCompareIds,
  onOpenDetail,
  onOpenLightbox,
}: CompareViewProps) {
  const [photoAngle, setPhotoAngle] = useState<'front' | 'rear' | 'dashboard' | 'rearSeats' | 'trunkOpen'>('front');
  const [isPhotoBarCompact, setIsPhotoBarCompact] = useState(false);
  const [showDiffOnly, setShowDiffOnly] = useState(false);
  const [addModelId, setAddModelId] = useState('');

  // Keep horizontal scroll perfectly synced between the sticky photo strip and the spec table body
  const stickyScrollRef = useRef<HTMLDivElement>(null);
  const tableScrollRef = useRef<HTMLDivElement>(null);
  const syncingRef = useRef<'sticky' | 'table' | null>(null);

  const handleSyncScroll = (source: 'sticky' | 'table') => {
    if (syncingRef.current && syncingRef.current !== source) return;
    syncingRef.current = source;
    const from = source === 'sticky' ? stickyScrollRef.current : tableScrollRef.current;
    const to = source === 'sticky' ? tableScrollRef.current : stickyScrollRef.current;
    if (from && to) {
      to.scrollLeft = from.scrollLeft;
    }
    requestAnimationFrame(() => {
      syncingRef.current = null;
    });
  };

  const selectedCars = compareIds
    .map((id) => FULL_EV_CATALOG.find((c) => c.id === id))
    .filter((c): c is EnrichedEVModel => Boolean(c));

  const availableToAdd = FULL_EV_CATALOG.filter((c) => !compareIds.includes(c.id));

  const handleAdd = (id: string) => {
    if (!id || compareIds.includes(id) || compareIds.length >= 4) return;
    onSetCompareIds([...compareIds, id]);
    setAddModelId('');
  };

  const handleReplace = (slotIndex: number, newId: string) => {
    if (!newId) return;
    const next = [...compareIds];
    next[slotIndex] = newId;
    onSetCompareIds(next);
  };

  const handleRemove = (id: string) => {
    onSetCompareIds(compareIds.filter((item) => item !== id));
  };

  const angleTabs: {
    id: 'front' | 'rear' | 'dashboard' | 'rearSeats' | 'trunkOpen';
    label: string;
    idx: number;
  }[] = [
    { id: 'front', label: 'ด้านหน้า', idx: 0 },
    { id: 'rear', label: 'ด้านหลัง', idx: 1 },
    { id: 'dashboard', label: 'ห้องโดยสาร', idx: 2 },
    { id: 'rearSeats', label: 'เบาะหลัง', idx: 3 },
    { id: 'trunkOpen', label: 'เปิดท้ายรถ', idx: 4 },
  ];

  const rows: CompareRowDef[] = [
    {
      id: 'prices',
      group: 'ราคาและแหล่งผลิต',
      label: 'ราคาแยกทุกรุ่นย่อย (2026)',
      getCompareKey: (car) => String(parseEVMetrics(car).minPromoPrice),
      winDirection: 'lower',
      winLabel: 'ราคาเริ่มถูกสุด',
      getScore: (car) => parseEVMetrics(car).minPromoPrice,
      render: (car) => (
        <div className="space-y-2 tabular-nums">
          {car.trims.map((trim) => {
            const discount = Math.max(0, trim.listPrice - trim.promoPrice);
            return (
              <div key={trim.name} className="pb-2 border-b border-slate-100 last:border-b-0 last:pb-0">
                <p className="font-bold text-[#0F172A]">{trim.name}</p>
                <p className="text-sm font-extrabold text-[#D97706]">{formatTHB(trim.promoPrice)}</p>
                {discount > 0 && (
                  <p className="text-[11px] text-slate-400 line-through">
                    ป้าย {formatTHB(trim.listPrice)}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      ),
    },
    {
      id: 'body-origin',
      group: 'ราคาและแหล่งผลิต',
      label: 'ประเภทตัวถัง & แหล่งผลิต',
      getCompareKey: (car) => `${car.bodyType}|${car.origin}`,
      render: (car) => (
        <div>
          <p className="font-semibold text-[#0F172A]">{car.bodyType}</p>
          <p className="text-slate-600 mt-0.5">{car.origin}</p>
        </div>
      ),
    },
    {
      id: 'service-tier',
      group: 'ราคาและแหล่งผลิต',
      label: 'ระดับความน่าเชื่อถือศูนย์บริการ',
      getCompareKey: (car) => getEVComputedMeta(car).tierLevel,
      render: (car) => {
        const meta = getEVComputedMeta(car);
        const cls =
          meta.tierLevel === 'Tier 1'
            ? 'text-emerald-800'
            : meta.tierLevel === 'Tier 2'
              ? 'text-[#1E3A8A]'
              : meta.tierLevel === 'Tier 3'
                ? 'text-amber-800'
                : 'text-red-700';
        return <span className={`font-semibold ${cls}`}>{car.tier}</span>;
      },
    },
    {
      id: 'dimensions',
      group: 'มิติตัวถังและพื้นที่',
      label: 'กว้าง × ยาว × สูง',
      getCompareKey: (car) => {
        const m = parseEVMetrics(car);
        return `${m.widthMm}x${m.lengthMm}x${m.heightMm}`;
      },
      render: (car) => <span className="tabular-nums">{car.dimensions.w_l_h}</span>,
    },
    {
      id: 'wheelbase-turn',
      group: 'มิติตัวถังและพื้นที่',
      label: 'ระยะฐานล้อ / วงเลี้ยว',
      getCompareKey: (car) => `${car.dimensions.wheelbase}|${car.dimensions.turningRadius}`,
      winDirection: 'lower',
      winLabel: 'วงเลี้ยวแคบสุด',
      getScore: (car) => parseEVMetrics(car).turningRadiusM,
      render: (car) => (
        <span className="tabular-nums">
          ฐานล้อ {car.dimensions.wheelbase} · วงเลี้ยว {car.dimensions.turningRadius}
        </span>
      ),
    },
    {
      id: 'clearance',
      group: 'มิติตัวถังและพื้นที่',
      label: 'ระยะต่ำสุดใต้ท้องรถ',
      getCompareKey: (car) => String(parseEVMetrics(car).groundClearanceMm),
      winDirection: 'higher',
      winLabel: 'ใต้ท้องสูงสุด',
      getScore: (car) => parseEVMetrics(car).groundClearanceMm,
      render: (car) => <span className="tabular-nums">{car.dimensions.groundClearance}</span>,
    },
    {
      id: 'seating',
      group: 'มิติตัวถังและพื้นที่',
      label: 'จำนวนที่นั่ง',
      getCompareKey: (car) => car.dimensions.seating.trim(),
      render: (car) => car.dimensions.seating,
    },
    {
      id: 'drivetrain',
      group: 'สมรรถนะและแบตเตอรี่',
      label: 'ระบบขับเคลื่อน & ช่วงล่าง',
      getCompareKey: (car) => car.powerAndBattery.drivetrain.trim(),
      render: (car) => car.powerAndBattery.drivetrain,
    },
    {
      id: 'power',
      group: 'สมรรถนะและแบตเตอรี่',
      label: 'พละกำลัง / แรงบิด',
      getCompareKey: (car) => car.powerAndBattery.powerTorque.trim(),
      winDirection: 'higher',
      winLabel: 'แรงม้าสูงสุด',
      getScore: (car) => parseEVMetrics(car).horsepower,
      render: (car) => <span className="font-semibold tabular-nums">{car.powerAndBattery.powerTorque}</span>,
    },
    {
      id: 'accel',
      group: 'สมรรถนะและแบตเตอรี่',
      label: 'อัตราเร่ง & ความเร็วสูงสุด',
      getCompareKey: (car) => car.powerAndBattery.accelTopSpeed.trim(),
      winDirection: 'lower',
      winLabel: '0–100 ไวสุด',
      getScore: (car) => parseEVMetrics(car).accel0to100Sec,
      render: (car) => <span className="tabular-nums">{car.powerAndBattery.accelTopSpeed}</span>,
    },
    {
      id: 'battery',
      group: 'สมรรถนะและแบตเตอรี่',
      label: 'ความจุแบตเตอรี่',
      getCompareKey: (car) => String(parseEVMetrics(car).batteryKwh),
      winDirection: 'higher',
      winLabel: 'แบตใหญ่สุด',
      getScore: (car) => parseEVMetrics(car).batteryKwh,
      render: (car) => <span className="tabular-nums">{car.powerAndBattery.battery}</span>,
    },
    {
      id: 'range',
      group: 'สมรรถนะและแบตเตอรี่',
      label: 'ระยะทางวิ่งใช้งานจริง',
      getCompareKey: (car) => String(parseEVMetrics(car).realHighwayRangeKm),
      winDirection: 'higher',
      winLabel: 'วิ่งจริงไกลสุด',
      getScore: (car) => parseEVMetrics(car).realHighwayRangeKm,
      render: (car) => <span className="font-semibold text-[#1E3A8A] tabular-nums">{car.powerAndBattery.realRange}</span>,
    },
    {
      id: 'charging',
      group: 'สมรรถนะและแบตเตอรี่',
      label: 'ความเร็วชาร์จ DC / AC / V2L',
      getCompareKey: (car) => car.powerAndBattery.charging.trim(),
      winDirection: 'higher',
      winLabel: 'ชาร์จ DC ไวสุด',
      getScore: (car) => {
        const m = parseEVMetrics(car);
        return m.supportsDcFastCharge ? m.maxDcKw : null;
      },
      render: (car) => <span className="tabular-nums">{car.powerAndBattery.charging}</span>,
    },
    {
      id: 'rear-seats',
      group: 'เบาะหลัง ท้ายรถ และออปชัน',
      label: 'เบาะหลัง (พับเบาะ/สอดเท้า/แอร์หลัง)',
      getCompareKey: (car) => car.rearAndCargo.rearSeats.trim(),
      render: (car) => car.rearAndCargo.rearSeats,
    },
    {
      id: 'trunk',
      group: 'เบาะหลัง ท้ายรถ และออปชัน',
      label: 'ความจุท้ายรถ',
      getCompareKey: (car) => String(parseEVMetrics(car).trunkLiters ?? car.rearAndCargo.trunkCapacity),
      winDirection: 'higher',
      winLabel: 'จุท้ายเยอะสุด',
      getScore: (car) => parseEVMetrics(car).trunkLiters,
      render: (car) => <span className="tabular-nums">{car.rearAndCargo.trunkCapacity}</span>,
    },
    {
      id: 'tailgate',
      group: 'เบาะหลัง ท้ายรถ และออปชัน',
      label: 'ฝาท้ายไฟฟ้า / ฝากระโปรงหน้า / Frunk',
      getCompareKey: (car) => car.rearAndCargo.tailgateAndHood.trim(),
      render: (car) => car.rearAndCargo.tailgateAndHood,
    },
    {
      id: 'screens',
      group: 'เบาะหลัง ท้ายรถ และออปชัน',
      label: 'จอกลาง & CarPlay / Android Auto',
      getCompareKey: (car) => car.cabinAndTech.screens.trim(),
      render: (car) => car.cabinAndTech.screens,
    },
    {
      id: 'roof',
      group: 'เบาะหลัง ท้ายรถ และออปชัน',
      label: 'หลังคากระจก / ม่านไฟฟ้า / กระจกมองข้าง',
      getCompareKey: (car) => car.cabinAndTech.roofAndMirrors.trim(),
      render: (car) => car.cabinAndTech.roofAndMirrors,
    },
    {
      id: 'seats-steering',
      group: 'เบาะหลัง ท้ายรถ และออปชัน',
      label: 'พวงมาลัย / เบาะไฟฟ้า / เบาะเป่าลม',
      getCompareKey: (car) => car.cabinAndTech.seatsAndSteering.trim(),
      render: (car) => car.cabinAndTech.seatsAndSteering,
    },
    {
      id: 'ports',
      group: 'เบาะหลัง ท้ายรถ และออปชัน',
      label: 'แท่นชาร์จไร้สาย & พอร์ต USB',
      getCompareKey: (car) => car.cabinAndTech.chargingPorts.trim(),
      render: (car) => car.cabinAndTech.chargingPorts,
    },
    {
      id: 'camera-app',
      group: 'เบาะหลัง ท้ายรถ และออปชัน',
      label: 'กล้อง 360° / ถอยจอดอัตโนมัติ / แอป',
      getCompareKey: (car) => car.cabinAndTech.cameraAndApp.trim(),
      render: (car) => car.cabinAndTech.cameraAndApp,
    },
    {
      id: 'pros',
      group: 'รีวิวจากผู้ใช้จริง',
      label: 'ข้อดีจริง',
      getCompareKey: (car) => car.id + '-pros',
      render: (car) => (
        <ul className="space-y-1.5">
          {car.reviewsAndAudit.pros.map((item, idx) => (
            <li key={idx} className="flex gap-1.5">
              <span className="text-emerald-700 font-bold shrink-0">+</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: 'cons',
      group: 'รีวิวจากผู้ใช้จริง',
      label: 'ข้อเสียจริงในไทย',
      getCompareKey: (car) => car.id + '-cons',
      render: (car) => (
        <ul className="space-y-1.5">
          {car.reviewsAndAudit.consThai.map((item, idx) => (
            <li key={idx} className="flex gap-1.5">
              <span className="text-red-600 font-bold shrink-0">−</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ),
    },
  ];

  // Determine differing rows for "Show Differences Only" toggle
  const rowDiffFlags = rows.map((row) => {
    if (selectedCars.length <= 1) return true;
    const keys = new Set(selectedCars.map((car) => row.getCompareKey(car)));
    return keys.size > 1;
  });

  const diffCount = rowDiffFlags.filter(Boolean).length;
  const visibleRows = showDiffOnly ? rows.filter((_, i) => rowDiffFlags[i]) : rows;

  const currentAngleObj = angleTabs.find((t) => t.id === photoAngle) ?? angleTabs[0];

  // Shared fixed column widths so the sticky photo strip aligns pixel-for-pixel with table columns
  const labelColWidth = 190;
  const carColMinWidth = 230;
  const totalTableMinWidth = labelColWidth + selectedCars.length * carColMinWidth;

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
              เปรียบเทียบรถ EV ชนกัน (สูงสุด 4 รุ่น จากทั้งหมด {FULL_EV_CATALOG.length} รุ่น)
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              เทียบขนาดกับช่องจอดจริง กราฟแท่งสเปค แถบรูป 5 มุมแบบเลื่อนตามตอนอ่านสเปค และจำลองเวลาชาร์จทริปต่างจังหวัด
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {compareIds.length < 4 && (
              <select
                value={addModelId}
                onChange={(e) => {
                  const val = e.target.value;
                  setAddModelId(val);
                  if (val) handleAdd(val);
                }}
                aria-label="เลือกรถเพื่อเพิ่มเข้าตารางเปรียบเทียบ"
                className="h-9 px-3 text-xs sm:text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg text-[#0F172A] focus:outline-none focus:border-[#1E3A8A] cursor-pointer"
              >
                <option value="">+ เพิ่มรุ่นรถเข้าตาราง ({compareIds.length}/4)</option>
                {availableToAdd.map((car) => (
                  <option key={car.id} value={car.id}>
                    {car.name} ({new Intl.NumberFormat('th-TH').format(getEVComputedMeta(car).minPromoPrice)} บ.)
                  </option>
                ))}
              </select>
            )}

            {compareIds.length > 0 && (
              <button
                type="button"
                onClick={() => onSetCompareIds([])}
                className="h-9 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-red-700 bg-slate-100 hover:bg-red-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>ล้างตาราง</span>
              </button>
            )}
          </div>
        </div>

        {/* Preset Quick Comparisons */}
        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">ชุดเปรียบเทียบยอดฮิต:</span>
          {COMPARE_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => onSetCompareIds(preset.ids)}
              className="px-2.5 py-1.5 text-xs font-medium text-[#1E3A8A] bg-[#1E3A8A]/5 hover:bg-[#1E3A8A]/10 border border-[#1E3A8A]/15 rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </section>

      {selectedCars.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-4">
          <p className="text-base font-bold text-[#0F172A]">ยังไม่ได้เลือกรุ่นรถสำหรับเปรียบเทียบ</p>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            กดปุ่ม &ldquo;เปรียบเทียบ&rdquo; จากหน้าแค็ตตาล็อก เลือกรุ่นจากช่องด้านบน หรือเลือกชุดเปรียบเทียบยอดฮิตเพื่อดูสเปคชนกันสูงสุด 4 รุ่น
          </p>
          <button
            type="button"
            onClick={() => onSetCompareIds(COMPARE_PRESETS[1].ids)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-lg transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>โหลดชุดเปรียบเทียบ B-SUV ยอดนิยม 4 รุ่น</span>
          </button>
        </div>
      ) : (
        <>
          {/* 1. Visual Scale Studio (Parking Bay 1:1 + Clearance/Trunk + Spec Bars & Winners) */}
          <VisualScaleComparator cars={selectedCars} />

          {/* 2. Diff-Aware Spec Table with Collapsible Sticky 5-Angle Photo Header */}
          <section className="bg-white border border-slate-200 rounded-xl">
            {/* STICKY HEADER BAR — stays pinned while scrolling down all spec rows! */}
            <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 rounded-t-xl shadow-xs">
              {/* Row A: Angle Switcher + Diff Toggle + Collapse Toggle */}
              <div className="px-4 py-2.5 bg-[#F8FAFC] border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 rounded-t-xl">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full">
                  <span className="text-[11px] font-semibold text-slate-500 whitespace-nowrap mr-1 hidden sm:inline">
                    มุมภาพ:
                  </span>
                  {angleTabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPhotoAngle(tab.id)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        photoAngle === tab.id
                          ? 'bg-[#1E3A8A] text-white'
                          : 'bg-white text-slate-600 border border-slate-200 hover:text-[#0F172A]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {selectedCars.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setShowDiffOnly((v) => !v)}
                      className={`px-2.5 py-1 inline-flex items-center gap-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                        showDiffOnly
                          ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>
                        {showDiffOnly ? `โชว์เฉพาะจุดต่าง (${diffCount}/${rows.length})` : 'โชว์เฉพาะจุดต่าง'}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsPhotoBarCompact((v) => !v)}
                    className="px-2.5 py-1 inline-flex items-center gap-1 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    aria-expanded={!isPhotoBarCompact}
                  >
                    {isPhotoBarCompact ? (
                      <>
                        <ChevronDown className="w-3.5 h-3.5" />
                        <span>แสดงรูปรถ</span>
                      </>
                    ) : (
                      <>
                        <ChevronUp className="w-3.5 h-3.5" />
                        <span>พับย่อแถบรูป</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Row B: Horizontally Synced Sticky Car Columns */}
              <div
                ref={stickyScrollRef}
                onScroll={() => handleSyncScroll('sticky')}
                className="overflow-x-auto no-scrollbar"
              >
                <div
                  className="grid"
                  style={{
                    minWidth: `${totalTableMinWidth}px`,
                    gridTemplateColumns: `${labelColWidth}px repeat(${selectedCars.length}, minmax(${carColMinWidth}px, 1fr))`,
                  }}
                >
                  {/* Left pinned corner cell */}
                  <div className="px-4 py-3 bg-[#F8FAFC] border-r border-slate-200 flex flex-col justify-between sticky left-0 z-20">
                    <div>
                      <p className="text-xs font-bold text-[#0F172A]">เปรียบเทียบสเปค</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {isPhotoBarCompact
                          ? `มุม: ${currentAngleObj.label}`
                          : 'เลื่อนดูสเปคพร้อมสลับมุมภาพได้ทันที'}
                      </p>
                    </div>
                    {!isPhotoBarCompact && (
                      <p className="text-[11px] text-[#1E3A8A] font-medium mt-2">
                        คลิกที่รูปรถเพื่อขยายเต็มจอ 5 มุม
                      </p>
                    )}
                  </div>

                  {/* Car Sticky Columns */}
                  {selectedCars.map((car, slotIdx) => {
                    const meta = getEVComputedMeta(car);
                    return (
                      <div
                        key={car.id}
                        className={`border-r border-slate-200 last:border-r-0 bg-white ${
                          isPhotoBarCompact ? 'px-3 py-2' : 'p-3'
                        }`}
                      >
                        {isPhotoBarCompact ? (
                          /* Compact sticky strip (ideal for mobile reading) */
                          <div className="flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#0F172A] truncate">{car.name}</p>
                              <p className="text-[11px] font-bold text-[#D97706] tabular-nums">
                                เริ่ม {formatTHB(meta.minPromoPrice)}
                              </p>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => onOpenLightbox(car, currentAngleObj.idx)}
                                className="w-7 h-7 inline-flex items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:text-[#1E3A8A] hover:border-[#1E3A8A] transition-colors cursor-pointer"
                                title={`ดูรูป ${car.name} (${currentAngleObj.label})`}
                                aria-label={`ขยายดูรูป ${car.name}`}
                              >
                                <ZoomIn className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemove(car.id)}
                                className="w-7 h-7 inline-flex items-center justify-center rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                                aria-label={`ลบ ${car.name}`}
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ) : (
                          /* Full sticky photo card */
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-1.5">
                              <select
                                value={car.id}
                                onChange={(e) => handleReplace(slotIdx, e.target.value)}
                                aria-label={`เปลี่ยนรุ่นรถช่องที่ ${slotIdx + 1}`}
                                className="flex-1 min-w-0 h-8 px-2 text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 rounded-md focus:outline-none focus:border-[#1E3A8A] cursor-pointer"
                              >
                                {FULL_EV_CATALOG.map((opt) => {
                                  const alreadyInOtherSlot =
                                    compareIds.includes(opt.id) && opt.id !== car.id;
                                  return (
                                    <option
                                      key={opt.id}
                                      value={opt.id}
                                      disabled={alreadyInOtherSlot}
                                    >
                                      {opt.name}
                                    </option>
                                  );
                                })}
                              </select>

                              <button
                                type="button"
                                onClick={() => handleRemove(car.id)}
                                aria-label={`ลบ ${car.name} ออกจากการเปรียบเทียบ`}
                                className="w-8 h-8 inline-flex items-center justify-center rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onOpenLightbox(car, currentAngleObj.idx)}
                              className="relative block w-full rounded-lg overflow-hidden border border-slate-200 cursor-zoom-in group"
                              title="คลิกเพื่อขยายภาพเต็มจอ 5 มุม"
                            >
                              <SmartCarImage
                                src={car.images[photoAngle]}
                                alt={`${car.name} — ${currentAngleObj.label}`}
                                brand={car.brand}
                                modelName={car.name}
                                angleLabel={currentAngleObj.label}
                                className="h-[104px] sm:h-[124px]"
                                imgClassName="object-cover group-hover:scale-[1.03]"
                              />
                            </button>

                            <div className="flex items-center justify-between gap-2 text-[11px]">
                              <span className="font-extrabold text-[#D97706] tabular-nums">
                                เริ่ม {formatTHB(meta.minPromoPrice)}
                              </span>
                              <button
                                type="button"
                                onClick={() => onOpenDetail(car)}
                                className="inline-flex items-center gap-1 font-semibold text-[#1E3A8A] hover:underline whitespace-nowrap cursor-pointer"
                              >
                                <Eye className="w-3 h-3" />
                                <span>ดูหน้าเต็ม</span>
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* SPEC COMPARISON ROWS — synced horizontal scroll */}
            <div
              ref={tableScrollRef}
              onScroll={() => handleSyncScroll('table')}
              className="overflow-x-auto portal-scroll rounded-b-xl"
            >
              <div
                style={{ minWidth: `${totalTableMinWidth}px` }}
                className="divide-y divide-slate-200 text-xs leading-relaxed"
              >
                {visibleRows.map((row, idx) => {
                  const showGroupHeader = idx === 0 || visibleRows[idx - 1].group !== row.group;

                  // Compute best-in-row winner highlight when 2+ cars are compared
                  let bestScore: number | null = null;
                  if (selectedCars.length > 1 && row.getScore && row.winDirection) {
                    const scores = selectedCars
                      .map((c) => row.getScore!(c))
                      .filter((v): v is number => v !== null && v > 0);
                    const distinctScores = new Set(scores);
                    if (scores.length >= 2 && distinctScores.size > 1) {
                      bestScore =
                        row.winDirection === 'higher' ? Math.max(...scores) : Math.min(...scores);
                    }
                  }

                  return (
                    <div
                      key={row.id}
                      className="grid hover:bg-slate-50/60 transition-colors"
                      style={{
                        gridTemplateColumns: `${labelColWidth}px repeat(${selectedCars.length}, minmax(${carColMinWidth}px, 1fr))`,
                      }}
                    >
                      <div className="p-3.5 bg-[#F8FAFC] font-semibold text-slate-700 sticky left-0 z-10 border-r border-slate-200">
                        {showGroupHeader && (
                          <span className="block text-[10px] font-bold text-[#1E3A8A] mb-1">
                            {row.group}
                          </span>
                        )}
                        {row.label}
                      </div>

                      {selectedCars.map((car) => {
                        const score = row.getScore ? row.getScore(car) : null;
                        const isWinner =
                          bestScore !== null && score !== null && score === bestScore;

                        return (
                          <div
                            key={car.id}
                            className={`p-3.5 text-[#0F172A] border-r border-slate-200 last:border-r-0 ${
                              isWinner ? 'bg-emerald-50/45' : ''
                            }`}
                          >
                            {isWinner && row.winLabel && (
                              <span className="block text-[11px] font-bold text-emerald-700 mb-1">
                                ★ {row.winLabel}
                              </span>
                            )}
                            {row.render(car)}
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. Multi-Car Thailand Highway Trip & DC Charging Simulator */}
          <TripChargingSimulator
            cars={selectedCars}
            title={`จำลองทริปต่างจังหวัด & เวลาชาร์จจริง (${selectedCars.length} รุ่นที่เลือก)`}
            subtitle="เปรียบเทียบให้เห็นชัดว่าคันไหนวิ่งรวดเดียวถึง หรือแวะชาร์จ DC น้อยรอบกว่าและถึงปลายทางไวกว่ากัน"
          />
        </>
      )}
    </div>
  );
}
