import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  GitCompareArrows,
  Home,
  Info,
  X,
  Zap,
} from 'lucide-react';
import { formatTHB, getEVComputedMeta } from '../data/evData';
import {
  FULL_EV_CATALOG,
  getShortGroundClearance,
  getShortRealRange,
  type EnrichedEVModel,
} from '../data/evEnrichment';
import { parseEVMetrics } from '../data/evMetrics';
import {
  getBinaryFeatureMatrix,
  getCabinSpaceMetrics,
  getChargingSummary,
  getConciseEVSummary,
  getImportantNuances,
  type BinaryFeatureItem,
} from '../utils/evSummary';
import { CabinSpaceComparator } from './CabinSpaceComparator';
import { CarAngleCarousel } from './CarAngleCarousel';
import { SmartCarImage } from './SmartCarImage';
import { TripChargingSimulator } from './TripChargingSimulator';
import { VisualScaleComparator } from './VisualScaleComparator';

interface EVDetailPageProps {
  car: EnrichedEVModel;
  isCompared: boolean;
  canAddCompare: boolean;
  onBack: () => void;
  onSelectCar: (car: EnrichedEVModel) => void;
  onToggleCompare: (id: string) => void;
  onOpenLightbox: (car: EnrichedEVModel, angleIndex: number) => void;
}

type DetailTab = 'performance' | 'cabin' | 'charging' | 'reviews';

const FEATURE_CATEGORIES: BinaryFeatureItem['category'][] = [
  'ภายนอก & เก็บของ',
  'ห้องโดยสาร & ความสบาย',
  'หน้าจอ & กล้อง',
  'ขับขี่ & โหมด EV',
];

export function EVDetailPage({
  car,
  isCompared,
  canAddCompare,
  onBack,
  onSelectCar,
  onToggleCompare,
  onOpenLightbox,
}: EVDetailPageProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>('performance');
  const [selectedTrimIdx, setSelectedTrimIdx] = useState(0);

  const meta = getEVComputedMeta(car);
  const metrics = parseEVMetrics(car);
  const hc = car.deep30Audit.homeCharging;
  const summary = useMemo(() => getConciseEVSummary(car), [car]);
  const cabinMetrics = useMemo(() => getCabinSpaceMetrics(car), [car]);
  const charging = useMemo(
    () => getChargingSummary(car, selectedTrimIdx),
    [car, selectedTrimIdx]
  );
  const binaryFeatures = useMemo(() => getBinaryFeatureMatrix(car), [car]);
  const nuances = useMemo(() => getImportantNuances(car), [car]);

  const driveTag = meta.isAWD ? 'ขับ 4 ล้อ AWD' : meta.isRWD ? 'ขับหลัง RWD' : 'ขับหน้า FWD';

  useEffect(() => {
    setActiveTab('performance');
    setSelectedTrimIdx(0);
  }, [car.id]);

  const similarCars = useMemo(() => {
    return FULL_EV_CATALOG.filter(
      (c) =>
        c.id !== car.id &&
        (getEVComputedMeta(c).bodyGroup === meta.bodyGroup ||
          Math.abs(getEVComputedMeta(c).minPromoPrice - meta.minPromoPrice) <= 220000)
    ).slice(0, 4);
  }, [car.id, meta.bodyGroup, meta.minPromoPrice]);

  const TABS: { id: DetailTab; label: string }[] = [
    { id: 'performance', label: 'สเปคและสมรรถนะ' },
    { id: 'cabin', label: 'ห้องโดยสารและขนาด' },
    { id: 'charging', label: 'การชาร์จและฟีเจอร์' },
    { id: 'reviews', label: 'ข้อดี · ข้อเสีย' },
  ];

  // Key nuance lookups
  const suspensionNuance = nuances.find((n) => n.id === 'suspension-drive');
  const adasNuance = nuances.find((n) => n.id === 'adas-feel');
  const clearanceNuance = nuances.find((n) => n.id === 'clearance-ramp');
  const dcCurveNuance = nuances.find((n) => n.id === 'dc-curve');
  const dashcamNuance = nuances.find((n) => n.id === 'dashcam-app');
  const bugsNuance = nuances.find((n) => n.id === 'bugs-fixes');

  // Brief ownership highlights (shortLabels only, no finance wall)
  const tireShort = car.deep30Audit.items[6]?.shortLabel;
  const insuranceShort = car.deep30Audit.items[7]?.shortLabel;
  const maintenanceShort = car.deep30Audit.items[8]?.shortLabel;

  return (
    <div className="space-y-6">
      {/* Top Bar: Back + Compare */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/90">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-[#1E3A8A] transition-colors cursor-pointer bg-white px-4 py-2 rounded-xl border border-slate-200/90"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>กลับหน้าแค็ตตาล็อก</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleCompare(car.id)}
          disabled={!isCompared && !canAddCompare}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
            isCompared
              ? 'bg-[#1E3A8A] text-white'
              : 'bg-white border border-slate-300 text-slate-800 hover:border-[#1E3A8A] hover:text-[#1E3A8A]'
          }`}
        >
          {isCompared ? (
            <>
              <Check className="w-4 h-4" />
              <span>อยู่ในตารางเทียบแล้ว</span>
            </>
          ) : (
            <>
              <GitCompareArrows className="w-4 h-4" />
              <span>เปรียบเทียบรุ่นนี้</span>
            </>
          )}
        </button>
      </div>

      {/* Hero Split: Left 9-Angle Photo & Blueprint Gallery + Right Performance, Size, Charging & Trim Prices */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl overflow-hidden">
          <CarAngleCarousel
            car={car}
            showThumbnails={true}
            priority={true}
            onOpenLightbox={(angleIdx) => onOpenLightbox(car, angleIdx)}
          />
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200/90 rounded-2xl p-6 space-y-5">
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-1">
              <span className="text-[#1E3A8A] font-bold">{car.brand}</span> · {car.bodyType} · {meta.originLabel}
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-snug">
              {car.name}
            </h1>
            <p className="text-xs font-medium text-slate-500 mt-1">{car.tier}</p>
          </div>

          {car.riskWarning && (
            <div className="p-3 rounded-xl bg-red-50/80 border border-red-200 text-[13px] text-red-900 flex items-start gap-2 leading-relaxed">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{car.riskWarning}</span>
            </div>
          )}

          {/* 6-Metric Core Spec Grid: Performance, Dimensions & Charging Time/Cost */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200/70 tabular-nums">
            <div>
              <div className="text-[11px] text-slate-500">ระยะวิ่งจริง / แบต</div>
              <div className="text-[15px] font-extrabold text-[#0F172A]">{getShortRealRange(car)}</div>
              <div className="text-[11px] text-slate-500 truncate">{summary.batteryShort}</div>
            </div>

            <div>
              <div className="text-[11px] text-slate-500">ชาร์จข้างนอก DC</div>
              <div className="text-[15px] font-extrabold text-[#1E3A8A]">
                {charging.supportsDc ? `${charging.dcPeakKw} kW` : 'AC เท่านั้น'}
              </div>
              <div className="text-[11px] font-semibold text-slate-700 truncate" title={charging.dcTimeText}>
                {charging.supportsDc ? `${charging.dcTimeText}` : 'ไม่รองรับ DC'}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-slate-500">กำลัง / ขับเคลื่อน</div>
              <div className="text-[15px] font-extrabold text-[#0F172A]">
                {meta.maxHorsepower} แรงม้า
              </div>
              <div className="text-[11px] text-slate-500 truncate">
                {metrics.torqueNm ? `${metrics.torqueNm} Nm · ` : ''}
                {driveTag.split(' ')[1] || driveTag}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-slate-500">0–100 / Top Speed</div>
              <div className="text-[15px] font-extrabold text-[#0F172A]">{summary.accelShort}</div>
              <div className="text-[11px] text-slate-500 truncate">
                {summary.topSpeedShort ? `สูงสุด ${summary.topSpeedShort}` : driveTag}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-slate-500">ขนาดรถ / ใต้ท้อง</div>
              <div className="text-[15px] font-extrabold text-[#0F172A]">
                ยาว {(metrics.lengthMm / 1000).toFixed(2)} ม.
              </div>
              <div className="text-[11px] text-slate-500 truncate">
                กว้าง {(metrics.widthMm / 1000).toFixed(2)} ม. · สูง {getShortGroundClearance(car)}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-slate-500">ชาร์จบ้าน AC (20–80%)</div>
              <div className="text-[15px] font-extrabold text-emerald-700">
                ~{charging.home20To80Minutes} น.
              </div>
              <div className="text-[11px] text-slate-500 truncate">
                {charging.homeAcKw} kW · TOU ~{charging.homeTou20To80Baht} บ.
              </div>
            </div>
          </div>

          {/* Clean Sub-Trim Price List (no loan calculator wording) */}
          <div>
            <p className="text-xs font-bold text-slate-500 mb-2">
              ราคารุ่นย่อย ({car.trims.length} รุ่น)
              {car.trims.length > 1 ? ' · แตะเพื่อดูเวลาและค่าไฟชาร์จของรุ่นย่อยนั้น' : ''}
            </p>
            <div className="divide-y divide-slate-200/80 border border-slate-200/80 rounded-xl overflow-hidden">
              {car.trims.map((trim, idx) => {
                const isSelected = idx === selectedTrimIdx;
                const discount = Math.max(0, trim.listPrice - trim.promoPrice);
                return (
                  <button
                    key={trim.name}
                    type="button"
                    onClick={() => setSelectedTrimIdx(idx)}
                    className={`w-full flex items-baseline justify-between gap-3 px-4 py-3 text-left transition-colors cursor-pointer ${
                      isSelected ? 'bg-blue-50/70' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <span
                        className={`text-sm font-bold block ${
                          isSelected ? 'text-[#1E3A8A]' : 'text-[#0F172A]'
                        }`}
                      >
                        {trim.name}
                      </span>
                      <span className="text-xs text-slate-500 block mt-0.5 line-clamp-2">
                        {trim.note}
                      </span>
                    </div>

                    <div className="text-right shrink-0 tabular-nums">
                      <div className="text-base font-extrabold text-[#D97706]">
                        {formatTHB(trim.promoPrice)}
                      </div>
                      {discount > 0 && (
                        <div className="text-xs text-slate-400 line-through">
                          {formatTHB(trim.listPrice)}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 4 Focused Tabs Bar */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-1.5 sticky top-14 z-20">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 sm:px-4 py-2.5 rounded-xl text-[13px] sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#0F172A] text-white'
                    : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-100/80'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: สเปคและสมรรถนะ (Performance, Drivetrain, Dimensions & Key Feel) */}
      {/* ===================================================================== */}
      {activeTab === 'performance' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Column 1: Powertrain & Battery */}
            <section className="bg-white border border-slate-200/90 rounded-2xl p-6">
              <h2 className="text-base font-extrabold text-[#0F172A] pb-3 mb-3 border-b border-slate-200/80">
                สมรรถนะ ขุมพลัง และแบตเตอรี่
              </h2>
              <dl className="divide-y divide-slate-200/80 text-sm">
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">ระบบขับเคลื่อน &amp; ช่วงล่าง</dt>
                  <dd className="font-bold text-[#0F172A] leading-relaxed">{car.powerAndBattery.drivetrain}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">พละกำลัง / แรงบิดสูงสุด</dt>
                  <dd className="font-bold text-[#0F172A] tabular-nums">{car.powerAndBattery.powerTorque}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">อัตราเร่ง 0–100 &amp; ความเร็วสูงสุด</dt>
                  <dd className="font-bold text-[#0F172A] tabular-nums">{car.powerAndBattery.accelTopSpeed}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">ชนิดและความจุแบตเตอรี่</dt>
                  <dd className="font-bold text-[#0F172A] leading-relaxed">{car.powerAndBattery.battery}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">ระยะวิ่งจริง (เมือง / ทางไกล)</dt>
                  <dd className="font-bold text-[#1E3A8A] leading-relaxed">{car.powerAndBattery.realRange}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">กำลังไฟชาร์จ DC / AC / V2L</dt>
                  <dd className="font-bold text-emerald-800 leading-relaxed">{car.powerAndBattery.charging}</dd>
                </div>
              </dl>
            </section>

            {/* Column 2: Body Proportions & Key Driving Nuances */}
            <section className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-5">
              <div>
                <h2 className="text-base font-extrabold text-[#0F172A] pb-3 mb-3 border-b border-slate-200/80">
                  ขนาดตัวถัง วงเลี้ยว และความสูงใต้ท้อง
                </h2>
                <dl className="divide-y divide-slate-200/80 text-sm">
                  <div className="py-2.5 flex justify-between gap-3">
                    <dt className="text-slate-500 shrink-0">กว้าง × ยาว × สูง</dt>
                    <dd className="font-bold text-[#0F172A] tabular-nums text-right">{car.dimensions.w_l_h}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-3">
                    <dt className="text-slate-500 shrink-0">ระยะฐานล้อ / วงเลี้ยว</dt>
                    <dd className="font-bold text-[#0F172A] tabular-nums text-right">
                      {car.dimensions.wheelbase} · {car.dimensions.turningRadius}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-xs text-slate-500 mb-0.5">ความสูงใต้ท้องรถ (Ground Clearance)</dt>
                    <dd className="font-bold text-[#0F172A] leading-relaxed">{car.dimensions.groundClearance}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-3">
                    <dt className="text-slate-500 shrink-0">ความยาววางขาเบาะหลัง (Legroom)</dt>
                    <dd className="font-bold text-[#1E3A8A] tabular-nums text-right">
                      ~{cabinMetrics.rearLegroomCm} ซม. (เข่าเหลือ ~{cabinMetrics.rearKneeRoomCm} ซม.)
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-3">
                    <dt className="text-slate-500 shrink-0">แหล่งผลิต &amp; ศูนย์บริการ</dt>
                    <dd className="font-semibold text-[#0F172A] text-right">
                      {car.origin} · {car.tier}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* 3 High-Signal Driving Nuances (No Fluff) */}
              <div className="space-y-2.5 pt-2 border-t border-slate-200/80">
                <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">
                  จุดสำคัญด้านการขับขี่จริง
                </h3>
                {[suspensionNuance, adasNuance, clearanceNuance]
                  .filter((item): item is NonNullable<typeof item> => Boolean(item))
                  .map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/70 space-y-1"
                    >
                      <div className="text-xs font-extrabold text-[#1E3A8A]">{item.title}</div>
                      <p className="text-[13px] text-slate-700 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
              </div>
            </section>
          </div>

          {/* Quick Jump Summary: Top 3 Pros / Cons + Links to Other Tabs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-[#0F172A] flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>3 จุดเด่นหลัก</span>
                </h3>
                <ul className="space-y-2">
                  {summary.top3Pros.map((pro, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-800 leading-relaxed">
                      <span className="font-bold text-emerald-700 shrink-0 tabular-nums">{idx + 1}.</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('reviews')}
                className="mt-4 pt-3 border-t border-slate-100 text-xs font-bold text-[#1E3A8A] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>อ่านข้อดีครบ {car.reviewsAndAudit.pros.length} ข้อ</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-[#0F172A] flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>3 ข้อสังเกตที่ควรรู้</span>
                </h3>
                <ul className="space-y-2">
                  {summary.top3Cons.map((con, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-800 leading-relaxed">
                      <span className="font-bold text-amber-700 shrink-0 tabular-nums">{idx + 1}.</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('cabin')}
                  className="text-xs font-bold text-[#1E3A8A] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>ดูผังที่วางเท้า &amp; ห้องโดยสาร</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('charging')}
                  className="text-xs font-bold text-emerald-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>ดูเวลาชาร์จ &amp; ฟีเจอร์ มี/ไม่มี</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: ห้องโดยสารและขนาด (Cabin Space Diagram + Interior + Scale)     */}
      {/* ===================================================================== */}
      {activeTab === 'cabin' && (
        <div className="space-y-6">
          {/* Interactive Cabin Space & Footwell Blueprint */}
          <CabinSpaceComparator cars={[car]} />

          {/* Concise Interior, Cargo & Tech Spec Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="bg-white border border-slate-200/90 rounded-2xl p-6">
              <h2 className="text-base font-extrabold text-[#0F172A] pb-3 mb-3 border-b border-slate-200/80">
                เบาะนั่ง พื้นที่เก็บของ และประตูท้าย
              </h2>
              <dl className="divide-y divide-slate-200/80 text-sm">
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-slate-500 shrink-0">จำนวนที่นั่ง</dt>
                  <dd className="font-bold text-[#0F172A] text-right">
                    {car.dimensions.seating}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-slate-500 shrink-0">ความยาวพื้นที่วางขาเบาะหลัง (Legroom)</dt>
                  <dd className="font-bold text-[#1E3A8A] text-right tabular-nums">
                    ~{cabinMetrics.rearLegroomCm} ซม. (เข่าเหลือ ~{cabinMetrics.rearKneeRoomCm} ซม.)
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-slate-500 shrink-0">ขนาดพื้นที่วางเท้าเบาะหลัง (กว้าง × ลึก)</dt>
                  <dd className="font-bold text-[#0F172A] text-right tabular-nums">
                    ~{cabinMetrics.footwellWidthCm} × {cabinMetrics.footwellDepthCm} ซม.
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">เบาะหลัง (พับเบาะ / สอดเท้า / แอร์หลัง)</dt>
                  <dd className="font-medium text-slate-800 leading-relaxed">{car.rearAndCargo.rearSeats}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">ความจุห้องเก็บสัมภาระท้าย</dt>
                  <dd className="font-bold text-[#0F172A] leading-relaxed">{car.rearAndCargo.trunkCapacity}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">ฝาท้าย / ฝากระโปรงหน้า / ช่องเก็บของหน้า (Frunk)</dt>
                  <dd className="font-medium text-slate-800 leading-relaxed">{car.rearAndCargo.tailgateAndHood}</dd>
                </div>
              </dl>
            </section>

            <section className="bg-white border border-slate-200/90 rounded-2xl p-6">
              <h2 className="text-base font-extrabold text-[#0F172A] pb-3 mb-3 border-b border-slate-200/80">
                คอนโซลหน้า หน้าจอ หลังคา และพอร์ตชาร์จ
              </h2>
              <dl className="divide-y divide-slate-200/80 text-sm">
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">หน้าจอกลาง &amp; CarPlay / Android Auto</dt>
                  <dd className="font-medium text-slate-800 leading-relaxed">{car.cabinAndTech.screens}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">หลังคากระจก / ม่านไฟฟ้า / กระจกมองข้าง</dt>
                  <dd className="font-medium text-slate-800 leading-relaxed">{car.cabinAndTech.roofAndMirrors}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">พวงมาลัย / เบาะไฟฟ้า / เบาะเป่าลม</dt>
                  <dd className="font-medium text-slate-800 leading-relaxed">{car.cabinAndTech.seatsAndSteering}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">แท่นชาร์จไร้สาย &amp; พอร์ต USB</dt>
                  <dd className="font-medium text-slate-800 leading-relaxed">{car.cabinAndTech.chargingPorts}</dd>
                </div>
              </dl>
            </section>
          </div>

          {/* 1:1 External Proportions, Parking Bay & Ground Clearance Comparator */}
          <VisualScaleComparator cars={[car]} />
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: การชาร์จและฟีเจอร์ (Home AC / Public DC Time+Baht + มี/ไม่มี)  */}
      {/* ===================================================================== */}
      {activeTab === 'charging' && (
        <div className="space-y-6">
          {/* Home AC vs Public DC Charging Time (Minutes) & Cost (Baht) */}
          <section className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A] mb-1">
                  <Zap className="w-4 h-4" />
                  <span>เวลาชาร์จและค่าไฟต่อครั้ง</span>
                </div>
                <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                  ชาร์จที่บ้านกี่นาที · ชาร์จข้างนอกกี่นาที · ครั้งละกี่บาท
                </h2>
              </div>

              {hc.trimBreakdowns.length > 1 && (
                <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl">
                  {hc.trimBreakdowns.map((tb, idx) => (
                    <button
                      key={tb.trimName}
                      type="button"
                      onClick={() => setSelectedTrimIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer tabular-nums ${
                        selectedTrimIdx === idx
                          ? 'bg-white text-[#0F172A] shadow-2xs'
                          : 'text-slate-600 hover:text-[#0F172A]'
                      }`}
                    >
                      {tb.trimName} ({tb.batteryKwh} kWh)
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 tabular-nums">
              {/* Home AC Charging Card */}
              <div className="p-5 rounded-xl bg-slate-50/90 border border-slate-200/80 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Home className="w-4 h-4 text-emerald-700" />
                    <h3 className="text-sm font-extrabold text-[#0F172A]">ชาร์จที่บ้าน (ไฟ AC)</h3>
                  </div>
                  <span className="text-xs font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-lg">
                    รับสูงสุด {charging.homeAcKw} kW ({charging.supports3Phase ? '3 เฟส' : '1 เฟส'})
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-white border border-slate-200/80">
                    <div className="text-[11px] text-slate-500">ชาร์จใช้งานประจำ (20–80%)</div>
                    <div className="text-base font-extrabold text-[#0F172A] mt-0.5">
                      {charging.home20To80Text}
                    </div>
                    <div className="text-xs font-bold text-emerald-700 mt-1">
                      TOU ~{charging.homeTou20To80Baht} บ. · ปกติ ~{charging.homeNormal20To80Baht} บ.
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-white border border-slate-200/80">
                    <div className="text-[11px] text-slate-500">ชาร์จเต็มถัง (0–100%)</div>
                    <div className="text-base font-extrabold text-[#0F172A] mt-0.5">
                      {charging.homeFullText}
                    </div>
                    <div className="text-xs font-bold text-emerald-700 mt-1">
                      TOU ~{charging.homeTouFullBaht} บ. · ปกติ ~{charging.homeNormalFullBaht} บ.
                    </div>
                  </div>
                </div>

                <div className="text-xs text-slate-600 space-y-1 leading-relaxed">
                  <div>
                    <strong className="text-slate-900">ตู้ไฟ Wallbox: </strong>
                    <span className={charging.wallboxFree ? 'font-bold text-emerald-700' : 'font-bold text-amber-700'}>
                      {charging.wallboxFree ? 'แถมฟรีมากับรถ' : 'ซื้อเพิ่มเอง'}
                    </span>
                    {' · '}เฉลี่ยค่าไฟบ้าน ~{charging.costPerKmTouBaht.toFixed(2)} บ./กม.
                  </div>
                  <div>
                    <strong className="text-slate-900">ตำแหน่งฝาชาร์จ: </strong>
                    {charging.chargePortBadge} — {hc.chargePortPosition}
                  </div>
                </div>
              </div>

              {/* Public DC Fast Charging Card */}
              <div className="p-5 rounded-xl bg-slate-50/90 border border-slate-200/80 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[#1E3A8A]" />
                    <h3 className="text-sm font-extrabold text-[#0F172A]">ชาร์จข้างนอก (ตู้เร็ว DC)</h3>
                  </div>
                  <span
                    className={`text-xs font-extrabold px-2.5 py-0.5 rounded-lg border ${
                      charging.supportsDc
                        ? 'text-[#1E3A8A] bg-blue-50 border-blue-200'
                        : 'text-amber-800 bg-amber-50 border-amber-200'
                    }`}
                  >
                    {charging.supportsDc ? `สูงสุด ${charging.dcPeakKw} kW` : 'ไม่รองรับ DC'}
                  </span>
                </div>

                {charging.supportsDc ? (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-white border border-slate-200/80">
                      <div className="text-[11px] text-slate-500">เวลาชาร์จเร็ว (ช่วงใช้งานหลัก)</div>
                      <div className="text-base font-extrabold text-[#1E3A8A] mt-0.5">
                        {charging.dcTimeText}
                      </div>
                      <div className="text-xs font-bold text-slate-700 mt-1">
                        ค่าไฟ 20–80% ~{charging.dcCost20To80Baht} บ.
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-white border border-slate-200/80">
                      <div className="text-[11px] text-slate-500">ชาร์จตู้ DC เต็ม 0–100%</div>
                      <div className="text-base font-extrabold text-[#0F172A] mt-0.5">
                        ~{charging.dcCostFullBaht} บาท
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        (อิงค่าไฟปั๊ม DC เฉลี่ย 7.5 บ./หน่วย)
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-3 rounded-lg bg-amber-50/70 border border-amber-200 text-xs text-amber-900 leading-relaxed">
                    รุ่นนี้รองรับการชาร์จไฟบ้าน AC เท่านั้น ไม่สามารถเสียบตู้ชาร์จเร็ว DC ตามปั๊มต่างจังหวัดได้
                  </div>
                )}

                {dcCurveNuance && (
                  <div className="text-xs text-slate-600 leading-relaxed flex items-start gap-2">
                    <Info className="w-3.5 h-3.5 text-[#1E3A8A] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-900">กราฟชาร์จจริง: </strong>
                      {dcCurveNuance.detail}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Crisp "มี / ไม่มี" Feature Checklist Matrix (Zero Bloat) */}
          <section className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-200/80">
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                  สรุปฟีเจอร์และอุปกรณ์ที่มีให้ (มี / ไม่มี)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  ตัดคำบรรยายเยิ่นเย้อออก เช็กได้ทันทีว่าได้อะไรบ้างในรุ่นนี้
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs font-bold">
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <Check className="w-3.5 h-3.5" /> มีให้
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <X className="w-3.5 h-3.5" /> ไม่มี
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {FEATURE_CATEGORIES.map((category) => {
                const items = binaryFeatures.filter((f) => f.category === category);
                return (
                  <div
                    key={category}
                    className="rounded-xl border border-slate-200/80 overflow-hidden bg-slate-50/40"
                  >
                    <div className="px-4 py-2.5 bg-slate-100/80 border-b border-slate-200/80 text-xs font-extrabold text-[#0F172A]">
                      {category}
                    </div>
                    <ul className="divide-y divide-slate-200/70 bg-white">
                      {items.map((item) => (
                        <li
                          key={item.id}
                          className="px-4 py-2.5 flex items-center justify-between gap-3 text-sm"
                        >
                          <span className="font-medium text-slate-800">{item.label}</span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {item.shortNote && (
                              <span className="text-xs text-slate-500 font-medium tabular-nums">
                                ({item.shortNote})
                              </span>
                            )}
                            {item.has ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-xs font-extrabold text-emerald-800">
                                <Check className="w-3.5 h-3.5" />
                                <span>มี</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-xs font-bold text-slate-500">
                                <X className="w-3.5 h-3.5" />
                                <span>ไม่มี</span>
                              </span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Only Essential Extra Nuances (Dashcam/App + Concise 1-Line Care Costs) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {dashcamNuance && (
              <div className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-1.5">
                <h3 className="text-sm font-extrabold text-[#0F172A]">{dashcamNuance.title}</h3>
                <p className="text-[13px] text-slate-700 leading-relaxed">{dashcamNuance.detail}</p>
              </div>
            )}

            <div className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-2">
              <h3 className="text-sm font-extrabold text-[#0F172A]">ข้อมูลดูแลรักษาโดยประมาณ</h3>
              <dl className="divide-y divide-slate-200/70 text-xs sm:text-[13px] tabular-nums">
                {tireShort && (
                  <div className="py-1.5 flex justify-between gap-3">
                    <dt className="text-slate-500">ค่ายาง 4 เส้น</dt>
                    <dd className="font-bold text-[#0F172A] text-right">{tireShort}</dd>
                  </div>
                )}
                {insuranceShort && (
                  <div className="py-1.5 flex justify-between gap-3">
                    <dt className="text-slate-500">ประกันชั้น 1 EV</dt>
                    <dd className="font-bold text-[#0F172A] text-right">{insuranceShort}</dd>
                  </div>
                )}
                {maintenanceShort && (
                  <div className="py-1.5 flex justify-between gap-3">
                    <dt className="text-slate-500">เช็กระยะ 5 ปี</dt>
                    <dd className="font-bold text-emerald-700 text-right">{maintenanceShort}</dd>
                  </div>
                )}
              </dl>
            </div>
          </div>

          {/* Interactive Long-Trip Charging Simulator */}
          <TripChargingSimulator cars={[car]} />
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 4: ข้อดี · ข้อเสีย (Deduplicated 10 Pros, 10 Cons & 2026 Fixes)   */}
      {/* ===================================================================== */}
      {activeTab === 'reviews' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden">
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-200/80 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <h2 className="text-base font-extrabold text-[#0F172A]">
                  ข้อดี ({car.reviewsAndAudit.pros.length} ข้อ)
                </h2>
              </div>
              <ol className="divide-y divide-slate-200/80">
                {car.reviewsAndAudit.pros.map((pro, i) => (
                  <li key={i} className="px-6 py-3.5 flex items-start gap-3 text-sm text-slate-800 leading-relaxed">
                    <span className="font-bold text-emerald-700 shrink-0 tabular-nums">{i + 1}.</span>
                    <span>{pro}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden">
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-200/80 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <h2 className="text-base font-extrabold text-[#0F172A]">
                  ข้อเสียและจุดสังเกตในไทย ({car.reviewsAndAudit.consThai.length} ข้อ)
                </h2>
              </div>
              <ol className="divide-y divide-slate-200/80">
                {car.reviewsAndAudit.consThai.map((con, i) => (
                  <li key={i} className="px-6 py-3.5 flex items-start gap-3 text-sm text-slate-800 leading-relaxed">
                    <span className="font-bold text-amber-700 shrink-0 tabular-nums">{i + 1}.</span>
                    <span>{con}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {bugsNuance && (
            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-2">
              <h3 className="text-sm font-extrabold text-[#0F172A]">{bugsNuance.title}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{bugsNuance.detail}</p>
            </div>
          )}

          {car.reviewsAndAudit.consGlobalAndFixes.length > 0 && (
            <div className="bg-white border border-slate-200/90 rounded-2xl p-6">
              <h3 className="text-sm font-extrabold text-[#0F172A] mb-2.5">
                การอัปเดตแก้ไขและข้อสังเกตจากต่างประเทศ (2025–2026)
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                {car.reviewsAndAudit.consGlobalAndFixes.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#1E3A8A] font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Similar Cars */}
      {similarCars.length > 0 && (
        <div className="pt-6 border-t border-slate-200/90">
          <h3 className="text-sm font-extrabold text-[#0F172A] flex items-center gap-2 mb-3.5">
            <Compass className="w-4 h-4 text-[#1E3A8A]" />
            <span>รุ่นใกล้เคียงที่น่าเทียบกัน</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {similarCars.map((sim) => {
              const simMeta = getEVComputedMeta(sim);
              return (
                <button
                  key={sim.id}
                  type="button"
                  onClick={() => onSelectCar(sim)}
                  className="flex items-center gap-3 p-3 bg-white hover:bg-slate-50 border border-slate-200/90 hover:border-[#1E3A8A] rounded-xl text-left transition-colors cursor-pointer group"
                >
                  <SmartCarImage
                    src={sim.images.front}
                    alt={sim.name}
                    brand={sim.brand}
                    modelName={sim.name}
                    angleLabel="ด้านหน้า"
                    className="w-20 h-14 object-cover rounded-lg bg-slate-100 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#1E3A8A]">{sim.brand}</div>
                    <div className="text-sm font-extrabold text-[#0F172A] truncate group-hover:text-[#1E3A8A]">
                      {sim.name}
                    </div>
                    <div className="text-xs font-bold text-[#D97706] tabular-nums">
                      เริ่ม {formatTHB(simMeta.minPromoPrice)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
