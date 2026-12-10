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
  ShieldCheck,
  Tag,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { formatTHB, getEVComputedMeta } from '../data/evData';
import {
  FULL_EV_CATALOG,
  getShortGroundClearance,
  type EnrichedEVModel,
} from '../data/evEnrichment';
import { parseEVMetrics } from '../data/evMetrics';
import {
  getBinaryFeatureMatrix,
  getCabinSpaceMetrics,
  getChargingSummary,
  getConciseEVSummary,
  getTrimResolvedSpecs,
  getUnifiedDeepAudit,
  type BinaryFeatureItem,
  type UnifiedDeepTopic,
} from '../utils/evSummary';
import { CabinSpaceComparator } from './CabinSpaceComparator';
import { CarAngleCarousel } from './CarAngleCarousel';
import type { PriceViewMode } from './FilterPanel';
import { SmartCarImage } from './SmartCarImage';
import { TripChargingSimulator } from './TripChargingSimulator';
import { VisualScaleComparator } from './VisualScaleComparator';

interface EVDetailPageProps {
  car: EnrichedEVModel;
  initialTrimIndex?: number;
  initialPriceView?: PriceViewMode;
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

function DeepTopicCard({ topic }: { topic: UnifiedDeepTopic }) {
  return (
    <article className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2 pb-2.5 border-b border-slate-100">
        <h3 className="text-sm font-extrabold text-[#0F172A] leading-snug">
          <span className="text-[#1E3A8A] mr-1.5 tabular-nums">#{topic.num}</span>
          {topic.title}
        </h3>
        {topic.shortAnswer && (
          <span className="px-2.5 py-0.5 rounded-md bg-slate-100 border border-slate-200/80 text-[11px] font-bold text-slate-700 shrink-0">
            {topic.shortAnswer}
          </span>
        )}
      </div>

      <div className="space-y-2.5">
        {topic.sections
          .filter((sec) => sec.text.trim().length > 0)
          .map((sec, idx) => (
            <div key={idx} className="text-[13px] text-slate-700 leading-relaxed">
              {sec.heading && (
                <div className="text-xs font-extrabold text-[#1E3A8A] mb-0.5">
                  {sec.heading}
                </div>
              )}
              <p>{sec.text}</p>
            </div>
          ))}
      </div>
    </article>
  );
}

export function EVDetailPage({
  car,
  initialTrimIndex = 0,
  initialPriceView = 'promo',
  isCompared,
  canAddCompare,
  onBack,
  onSelectCar,
  onToggleCompare,
  onOpenLightbox,
}: EVDetailPageProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>('performance');
  const [selectedTrimIdx, setSelectedTrimIdx] = useState(() =>
    Math.max(0, Math.min(car.trims.length - 1, initialTrimIndex))
  );
  const [priceView, setPriceView] = useState<PriceViewMode>(initialPriceView);

  const meta = getEVComputedMeta(car);
  const metrics = parseEVMetrics(car);
  const hc = car.deep30Audit.homeCharging;
  const simMetrics = car.deep30Audit.simMetrics;
  const summary = useMemo(() => getConciseEVSummary(car), [car]);
  const cabinMetrics = useMemo(() => getCabinSpaceMetrics(car), [car]);
  const activeTrimSpec = useMemo(
    () => getTrimResolvedSpecs(car, selectedTrimIdx),
    [car, selectedTrimIdx]
  );
  const allTrimSpecs = useMemo(
    () => car.trims.map((_, idx) => getTrimResolvedSpecs(car, idx)),
    [car]
  );
  const charging = useMemo(
    () => getChargingSummary(car, selectedTrimIdx),
    [car, selectedTrimIdx]
  );
  const binaryFeatures = useMemo(() => getBinaryFeatureMatrix(car), [car]);
  const unifiedTopics = useMemo(() => getUnifiedDeepAudit(car), [car]);

  useEffect(() => {
    setActiveTab('performance');
    setSelectedTrimIdx(Math.max(0, Math.min(car.trims.length - 1, initialTrimIndex)));
  }, [car.id, car.trims.length, initialTrimIndex]);

  useEffect(() => {
    setPriceView(initialPriceView);
  }, [initialPriceView]);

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

  const promoTrimCount = allTrimSpecs.filter((t) => t.hasPromoDiscount).length;
  const displayedHeroPrice =
    priceView === 'list' ? activeTrimSpec.listPrice : activeTrimSpec.promoPrice;

  // Group Unified Audit topics cleanly into the 4 tabs (zero duplication, 100% coverage)
  const topicById = (id: string) => unifiedTopics.find((t) => t.id === id);
  const driveAuditTopics = [
    'start-stalks-pedals',
    'uturn-clearance-ramp',
    'suspension-nvh',
    'adas-driving-modes',
    'wading-lights-wiper',
    'safety-airbags',
  ]
    .map(topicById)
    .filter((t): t is UnifiedDeepTopic => Boolean(t));

  const cabinAuditTopics = [
    'frunk-glovebox',
    'tailgate-hood',
    'trunk-suitcases',
    'rear-ac-height',
    'sunroof-shade',
    'doors-family-storage',
    'ac-vents-seats-lights',
  ]
    .map(topicById)
    .filter((t): t is UnifiedDeepTopic => Boolean(t));

  const chargingTechAuditTopics = [
    'screens-maps-media',
    'software-app-keys',
    'dashcam-usb-sentry',
    'camp-pet-mode',
    'dc-curve-v2l',
    'battery-12v',
    'tires-cost',
    'insurance-cost',
    'maintenance-5y',
  ]
    .map(topicById)
    .filter((t): t is UnifiedDeepTopic => Boolean(t));

  const bugsTopic = topicById('bugs-and-fixes');
  const verdictTopic = topicById('battery-repair-verdict');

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

      {/* Hero Split: Left 9-Angle Gallery + Right Active Trim Price/Specs & Interactive Sub-Trim/Promo Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl overflow-hidden">
          <CarAngleCarousel
            car={car}
            showThumbnails={true}
            priority={true}
            onOpenLightbox={(angleIdx) => onOpenLightbox(car, angleIdx)}
          />
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200/90 rounded-2xl p-6 space-y-4">
          {/* Brand, Title, Active Price + Price Mode Switch */}
          <div className="space-y-3">
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">
                <span className="text-[#1E3A8A] font-bold">{car.brand}</span> · {car.bodyType} · {meta.originLabel}
              </p>
              <h1 className="text-2xl sm:text-[26px] font-extrabold text-[#0F172A] tracking-tight leading-snug">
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

            {/* Selected Trim Active Price + Promo vs List Toggle */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#1E3A8A]">
                  รุ่นย่อยที่เลือก: {activeTrimSpec.name}
                </span>

                <div
                  role="group"
                  aria-label="สลับดูราคาโปรโมชันหรือราคาปกติ"
                  className="inline-flex rounded-lg bg-slate-200/70 p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setPriceView('promo')}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer ${
                      priceView === 'promo'
                        ? 'bg-white text-[#D97706] shadow-2xs'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    ราคาโปร 2026
                  </button>
                  <button
                    type="button"
                    onClick={() => setPriceView('list')}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer ${
                      priceView === 'list'
                        ? 'bg-white text-[#0F172A] shadow-2xs'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    ราคาป้ายปกติ
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-baseline gap-2.5 tabular-nums">
                <span
                  className={`text-2xl sm:text-[28px] font-extrabold ${
                    priceView === 'promo' && activeTrimSpec.hasPromoDiscount
                      ? 'text-[#D97706]'
                      : 'text-[#0F172A]'
                  }`}
                >
                  {formatTHB(displayedHeroPrice)}
                </span>

                {priceView === 'promo' && activeTrimSpec.hasPromoDiscount ? (
                  <>
                    <span className="text-sm text-slate-400 line-through">
                      {formatTHB(activeTrimSpec.listPrice)}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-xs font-extrabold text-[#B45309]">
                      โปรลด {formatTHB(activeTrimSpec.discountBaht)} (-{activeTrimSpec.discountPct}%)
                    </span>
                  </>
                ) : priceView === 'list' && activeTrimSpec.hasPromoDiscount ? (
                  <span className="px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-xs font-bold text-[#B45309]">
                    ราคาโปรฯ เหลือ {formatTHB(activeTrimSpec.promoPrice)}
                  </span>
                ) : (
                  <span className="text-xs font-semibold text-slate-500">
                    ราคาปกติ (ไม่มีส่วนลดเพิ่มจากป้าย)
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* 6-Metric Core Spec Grid — Dynamically Updated per Selected Sub-Trim */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200/70 tabular-nums">
            <div>
              <div className="text-[11px] text-slate-500">ระยะวิ่งจริง / แบต</div>
              <div className="text-[15px] font-extrabold text-[#0F172A]">
                {activeTrimSpec.realRangeShort}
              </div>
              <div className="text-[11px] text-slate-500 truncate">{activeTrimSpec.batteryShort}</div>
            </div>

            <div>
              <div className="text-[11px] text-slate-500">ชาร์จข้างนอก DC</div>
              <div className="text-[15px] font-extrabold text-[#1E3A8A]">
                {activeTrimSpec.supportsDc ? `${activeTrimSpec.dcPeakKw} kW` : 'AC เท่านั้น'}
              </div>
              <div className="text-[11px] font-semibold text-slate-700 truncate" title={activeTrimSpec.dcTimeText}>
                {activeTrimSpec.supportsDc ? activeTrimSpec.dcTimeText : 'ไม่รองรับ DC'}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-slate-500">กำลัง / ขับเคลื่อน</div>
              <div className="text-[15px] font-extrabold text-[#0F172A]">
                {activeTrimSpec.horsepower} แรงม้า
              </div>
              <div className="text-[11px] text-slate-500 truncate">
                {activeTrimSpec.torqueNm ? `${activeTrimSpec.torqueNm} Nm · ` : ''}
                {activeTrimSpec.driveTag}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-slate-500">0–100 / Top Speed</div>
              <div className="text-[15px] font-extrabold text-[#0F172A]">{activeTrimSpec.accelShort}</div>
              <div className="text-[11px] text-slate-500 truncate">
                {activeTrimSpec.topSpeedShort
                  ? `สูงสุด ${activeTrimSpec.topSpeedShort}`
                  : activeTrimSpec.driveLabelThai}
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

          {/* Interactive Sub-Trim & Promo Selector */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <p className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-[#1E3A8A]" />
                <span>เลือกรุ่นย่อย &amp; รุ่นโปร ({car.trims.length} รุ่น)</span>
              </p>
              {promoTrimCount > 0 && (
                <span className="text-[11px] font-bold text-[#B45309]">
                  มีโปรลด {promoTrimCount} จาก {car.trims.length} รุ่นย่อย
                </span>
              )}
            </div>

            <div className="divide-y divide-slate-200/80 border border-slate-200/80 rounded-xl overflow-hidden">
              {allTrimSpecs.map((tSpec) => {
                const isSelected = tSpec.trimIndex === selectedTrimIdx;
                const rowPrice = priceView === 'list' ? tSpec.listPrice : tSpec.promoPrice;
                return (
                  <button
                    key={tSpec.name}
                    type="button"
                    onClick={() => setSelectedTrimIdx(tSpec.trimIndex)}
                    className={`w-full flex items-start justify-between gap-3 px-4 py-3 text-left transition-colors cursor-pointer ${
                      isSelected ? 'bg-blue-50/80 ring-1 ring-inset ring-[#1E3A8A]/25' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0 pr-2 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`text-sm font-extrabold ${
                            isSelected ? 'text-[#1E3A8A]' : 'text-[#0F172A]'
                          }`}
                        >
                          {tSpec.name}
                        </span>
                        {tSpec.hasPromoDiscount ? (
                          <span className="px-1.5 py-0.5 rounded bg-amber-50 border border-amber-200 text-[10px] font-extrabold text-[#B45309] tabular-nums">
                            โปรลด {new Intl.NumberFormat('th-TH').format(tSpec.discountBaht)} บ.
                          </span>
                        ) : (
                          <span className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-bold text-slate-600">
                            ราคาปกติ
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-slate-600 tabular-nums">
                        <span>{tSpec.batteryKwh} kWh</span>
                        <span>·</span>
                        <span>{tSpec.horsepower} hp</span>
                        <span>·</span>
                        <span>{tSpec.driveTag}</span>
                        {tSpec.supportsDc && (
                          <>
                            <span>·</span>
                            <span>DC {tSpec.dcPeakKw} kW</span>
                          </>
                        )}
                      </div>

                      <p className="text-xs text-slate-500 leading-relaxed">{tSpec.note}</p>
                    </div>

                    <div className="text-right shrink-0 tabular-nums">
                      <div
                        className={`text-base font-extrabold ${
                          priceView === 'promo' && tSpec.hasPromoDiscount
                            ? 'text-[#D97706]'
                            : 'text-[#0F172A]'
                        }`}
                      >
                        {formatTHB(rowPrice)}
                      </div>
                      {priceView === 'promo' && tSpec.hasPromoDiscount && (
                        <div className="text-xs text-slate-400 line-through">
                          {formatTHB(tSpec.listPrice)}
                        </div>
                      )}
                      {priceView === 'list' && tSpec.hasPromoDiscount && (
                        <div className="text-[11px] font-bold text-[#B45309]">
                          โปร {formatTHB(tSpec.promoPrice)}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Sub-Trim Equipment Breakdown */}
          {activeTrimSpec.noteItems.length > 0 && (
            <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-200/70 space-y-1.5">
              <div className="text-xs font-extrabold text-[#1E3A8A]">
                จุดเด่น / ออปชันเฉพาะรุ่นย่อยที่เลือก ({activeTrimSpec.name})
              </div>
              <ul className="space-y-1 text-xs text-slate-700 leading-relaxed">
                {activeTrimSpec.noteItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-[#1E3A8A] font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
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
      {/* TAB 1: สเปคและสมรรถนะ (Full Normal Specs + All Trims Comparison)     */}
      {/* ===================================================================== */}
      {activeTab === 'performance' && (
        <div className="space-y-6">
          {/* 1A. Side-by-Side Sub-Trim Spec & Promo Breakdown Table */}
          <section className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-extrabold text-[#0F172A]">
                  ตารางเทียบสเปคและราคาแยกรุ่นย่อย ({car.trims.length} รุ่นย่อย)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  กดเลือกแถวเพื่อเปลี่ยนรุ่นย่อยที่แสดงบนหน้าสเปคและการคำนวณเวลา/ค่าไฟชาร์จ
                </p>
              </div>
              <span className="text-xs font-bold text-[#1E3A8A]">
                กำลังดู: {activeTrimSpec.name}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm tabular-nums">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70 text-xs text-slate-600">
                    <th className="py-3 px-4 font-bold">รุ่นย่อย</th>
                    <th className="py-3 px-4 font-bold">ราคาโปร 2026</th>
                    <th className="py-3 px-4 font-bold">ราคาป้าย / ส่วนลด</th>
                    <th className="py-3 px-4 font-bold">แบต / ขับเคลื่อน / กำลัง</th>
                    <th className="py-3 px-4 font-bold">จุดต่างและออปชันเฉพาะรุ่น</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80">
                  {allTrimSpecs.map((tSpec) => {
                    const isSelected = tSpec.trimIndex === selectedTrimIdx;
                    return (
                      <tr
                        key={tSpec.name}
                        onClick={() => setSelectedTrimIdx(tSpec.trimIndex)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                        }`}
                      >
                        <td className="py-3.5 px-4 align-top">
                          <div className="font-extrabold text-[#0F172A] flex items-center gap-1.5">
                            {isSelected && <Check className="w-4 h-4 text-[#1E3A8A] shrink-0" />}
                            <span>{tSpec.name}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 align-top whitespace-nowrap">
                          <span className="font-extrabold text-[#D97706]">
                            {formatTHB(tSpec.promoPrice)}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 align-top whitespace-nowrap">
                          {tSpec.hasPromoDiscount ? (
                            <div>
                              <div className="text-xs text-slate-500 line-through">
                                {formatTHB(tSpec.listPrice)}
                              </div>
                              <div className="text-xs font-bold text-[#B45309]">
                                ลด {formatTHB(tSpec.discountBaht)} (-{tSpec.discountPct}%)
                              </div>
                            </div>
                          ) : (
                            <span className="text-xs font-semibold text-slate-600">
                              {formatTHB(tSpec.listPrice)} (ไม่มีส่วนลดเพิ่ม)
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 align-top">
                          <div className="font-bold text-[#0F172A]">
                            {tSpec.batteryKwh} kWh · {tSpec.driveTag}
                          </div>
                          <div className="text-xs text-slate-600">
                            {tSpec.horsepower} hp
                            {tSpec.torqueNm ? ` / ${tSpec.torqueNm} Nm` : ''} · 0–100: {tSpec.accelShort}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 align-top text-xs text-slate-700 leading-relaxed min-w-[240px]">
                          {tSpec.note}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* 1B. Full Powertrain & Body/Dimensions Spec Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Column 1: Powertrain & Battery (Full Specs) */}
            <section className="bg-white border border-slate-200/90 rounded-2xl p-6">
              <h2 className="text-base font-extrabold text-[#0F172A] pb-3 mb-3 border-b border-slate-200/80">
                สเปคขุมพลัง สมรรถนะ แบตเตอรี่ และระบบชาร์จทั้งหมด
              </h2>
              <dl className="divide-y divide-slate-200/80 text-sm">
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">สเปคของรุ่นย่อยที่เลือก ({activeTrimSpec.name})</dt>
                  <dd className="font-extrabold text-[#1E3A8A] tabular-nums">
                    {activeTrimSpec.driveLabelThai} · {activeTrimSpec.horsepower} แรงม้า
                    {activeTrimSpec.torqueNm ? ` / ${activeTrimSpec.torqueNm} Nm` : ''} · แบต{' '}
                    {activeTrimSpec.batteryShort} · 0–100: {activeTrimSpec.accelShort}
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">ระบบขับเคลื่อน ช่วงล่าง และเบรก</dt>
                  <dd className="font-bold text-[#0F172A] leading-relaxed">{car.powerAndBattery.drivetrain}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">พละกำลังและแรงบิดสูงสุด</dt>
                  <dd className="font-bold text-[#0F172A] tabular-nums">{car.powerAndBattery.powerTorque}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">อัตราเร่ง 0–100 และความเร็วสูงสุด</dt>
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
                  <dt className="text-xs text-slate-500 mb-0.5">สเปคชาร์จเร็ว DC / AC / จ่ายไฟ V2L</dt>
                  <dd className="font-bold text-emerald-800 leading-relaxed">{car.powerAndBattery.charging}</dd>
                </div>
              </dl>
            </section>

            {/* Column 2: Body Dimensions, Turning Radius, Ramp Angles, Wading & Service */}
            <section className="bg-white border border-slate-200/90 rounded-2xl p-6">
              <h2 className="text-base font-extrabold text-[#0F172A] pb-3 mb-3 border-b border-slate-200/80">
                ขนาดตัวถัง วงเลี้ยว ทางลาดชัน ลุยน้ำ และแหล่งผลิต
              </h2>
              <dl className="divide-y divide-slate-200/80 text-sm">
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-slate-500 shrink-0">กว้าง × ยาว × สูง</dt>
                  <dd className="font-bold text-[#0F172A] tabular-nums text-right">{car.dimensions.w_l_h}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-slate-500 shrink-0">ระยะฐานล้อ (Wheelbase)</dt>
                  <dd className="font-bold text-[#0F172A] tabular-nums text-right">{car.dimensions.wheelbase}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-slate-500 shrink-0">รัศมีวงเลี้ยว &amp; ความกว้างถนนกลับรถ</dt>
                  <dd className="font-bold text-[#0F172A] tabular-nums text-right">
                    {car.dimensions.turningRadius} (ใช้ถนน ~{simMetrics.uTurnRoadWidthNeededM} ม.)
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">ความสูงใต้ท้องรถ (Ground Clearance)</dt>
                  <dd className="font-bold text-[#0F172A] leading-relaxed">{car.dimensions.groundClearance}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-slate-500 shrink-0">มุมเงย / มุมคร่อม / ความเสี่ยงครูดทางลาด</dt>
                  <dd className="font-bold text-[#0F172A] tabular-nums text-right">
                    ~{simMetrics.approachAngleEstDeg}° / ~{simMetrics.breakoverAngleEstDeg}° · {simMetrics.rampScrapeRiskLevel}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-slate-500 shrink-0">ความสามารถลุยน้ำรอระบายสูงสุด</dt>
                  <dd className="font-bold text-[#1E3A8A] tabular-nums text-right">
                    ~{simMetrics.wadingDepthCm} ซม.
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-slate-500 shrink-0">ความยาววางขาเบาะหลัง (Legroom)</dt>
                  <dd className="font-bold text-[#1E3A8A] tabular-nums text-right">
                    ~{cabinMetrics.rearLegroomCm} ซม. (เข่าเหลือ ~{cabinMetrics.rearKneeRoomCm} ซม.)
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-slate-500 shrink-0">จำนวนที่นั่ง</dt>
                  <dd className="font-semibold text-[#0F172A] text-right">{car.dimensions.seating}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">แหล่งผลิต &amp; เครือข่ายศูนย์บริการ</dt>
                  <dd className="font-semibold text-[#0F172A] leading-relaxed">
                    {car.origin} · {car.tier}
                  </dd>
                </div>
              </dl>
            </section>
          </div>

          {/* 1C. Model Highlights */}
          {car.highlights.length > 0 && (
            <section className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-3">
              <h2 className="text-base font-extrabold text-[#0F172A]">
                จุดขายและสเปคสำคัญประจำรุ่น
              </h2>
              <div className="flex flex-wrap gap-2">
                {car.highlights.map((hl, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200/90 text-xs font-bold text-[#0F172A]"
                  >
                    {hl}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* 1D. Complete Driving Ergonomics, Suspension, ADAS & Safety Audit (6 Topics) */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                รายละเอียดการขับขี่ ช่วงล่าง วงเลี้ยว ADAS และความปลอดภัย (ครบทุกจุด)
              </h2>
              <span className="text-xs text-slate-500">หัวข้อเจาะลึกการใช้งานจริง #{driveAuditTopics[0]?.num}–#{driveAuditTopics[driveAuditTopics.length - 1]?.num}</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {driveAuditTopics.map((topic) => (
                <DeepTopicCard key={topic.id} topic={topic} />
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: ห้องโดยสารและขนาด (Footwell Diagram + Full Interior/Cargo/App)*/}
      {/* ===================================================================== */}
      {activeTab === 'cabin' && (
        <div className="space-y-6">
          {/* Interactive Cabin Space & Footwell Blueprint */}
          <CabinSpaceComparator cars={[car]} />

          {/* Complete Interior, Cargo, Tech & Camera/App Spec Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="bg-white border border-slate-200/90 rounded-2xl p-6">
              <h2 className="text-base font-extrabold text-[#0F172A] pb-3 mb-3 border-b border-slate-200/80">
                เบาะนั่ง พื้นที่วางขา ท้ายรถ และประตูท้าย (ครบทุกรายละเอียด)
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
                  <dt className="text-slate-500 shrink-0">พื้นที่วางเท้าเบาะหลัง (กว้าง × ลึก)</dt>
                  <dd className="font-bold text-[#0F172A] text-right tabular-nums">
                    ~{cabinMetrics.footwellWidthCm} × {cabinMetrics.footwellDepthCm} ซม. ({cabinMetrics.floorLabel})
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">เบาะหลัง (พับเบาะ / ปรับเอน / สอดเท้า / แอร์หลัง)</dt>
                  <dd className="font-medium text-slate-800 leading-relaxed">{car.rearAndCargo.rearSeats}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">ความจุห้องเก็บสัมภาระท้าย &amp; การวางกระเป๋าจริง</dt>
                  <dd className="font-bold text-[#0F172A] leading-relaxed">{car.rearAndCargo.trunkCapacity}</dd>
                  <dd className="text-xs text-slate-600 mt-1 tabular-nums">
                    วางกระเป๋าเดินทาง 28&quot; ได้ ~{simMetrics.fits28InchSuitcases} ใบ + 20&quot; ได้ ~{simMetrics.fits20InchSuitcases} ใบ · {simMetrics.fitsStrollerAndGolfBag}
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">ฝาท้าย / ฝากระโปรงหน้า / ช่องเก็บของหน้า (Frunk)</dt>
                  <dd className="font-medium text-slate-800 leading-relaxed">{car.rearAndCargo.tailgateAndHood}</dd>
                  <dd className="text-xs text-slate-600 mt-1 tabular-nums">
                    ความสูงฝาท้ายเมื่อเปิดสุด ~{(simMetrics.tailgateOpenHeightMm / 1000).toFixed(2)} ม.
                  </dd>
                </div>
              </dl>
            </section>

            <section className="bg-white border border-slate-200/90 rounded-2xl p-6">
              <h2 className="text-base font-extrabold text-[#0F172A] pb-3 mb-3 border-b border-slate-200/80">
                คอนโซลหน้า หน้าจอ หลังคา พอร์ตชาร์จ และกล้อง-แอป
              </h2>
              <dl className="divide-y divide-slate-200/80 text-sm">
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">หน้าจอกลาง เรือนไมล์ &amp; CarPlay / Android Auto</dt>
                  <dd className="font-medium text-slate-800 leading-relaxed">{car.cabinAndTech.screens}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">หลังคากระจก / ม่านบังแดดไฟฟ้า / กระจกมองข้าง</dt>
                  <dd className="font-medium text-slate-800 leading-relaxed">{car.cabinAndTech.roofAndMirrors}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">พวงมาลัย เบาะปรับไฟฟ้า และระบบเป่าลม/นวด</dt>
                  <dd className="font-medium text-slate-800 leading-relaxed">{car.cabinAndTech.seatsAndSteering}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">แท่นชาร์จไร้สาย &amp; พอร์ต USB / 12V</dt>
                  <dd className="font-medium text-slate-800 leading-relaxed">{car.cabinAndTech.chargingPorts}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-xs text-slate-500 mb-0.5">กล้องรอบคัน ระบบช่วยจอด และแอปสั่งงานมือถือ</dt>
                  <dd className="font-medium text-slate-800 leading-relaxed">{car.cabinAndTech.cameraAndApp}</dd>
                </div>
              </dl>
            </section>
          </div>

          {/* Complete Cabin, Storage, Sunroof, Family & Comfort Audit (7 Topics) */}
          <section className="space-y-4">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
              รายละเอียดพื้นที่เก็บของ เบาะหลัง ม่านหลังคา คาร์ซีท และความสบายครอบครัว
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {cabinAuditTopics.map((topic) => (
                <DeepTopicCard key={topic.id} topic={topic} />
              ))}
            </div>
          </section>

          {/* 1:1 External Proportions, Parking Bay & Ground Clearance Comparator */}
          <VisualScaleComparator cars={[car]} />
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: การชาร์จและฟีเจอร์ (Home AC / DC Full Specs + Checklist + 5Y) */}
      {/* ===================================================================== */}
      {activeTab === 'charging' && (
        <div className="space-y-6">
          {/* Home AC vs Public DC Charging Time (Minutes) & Cost (Baht) + Wallbox Full Info */}
          <section className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A] mb-1">
                  <Zap className="w-4 h-4" />
                  <span>เวลาชาร์จ ค่าไฟต่อครั้ง และระบบไฟบ้าน ({activeTrimSpec.name})</span>
                </div>
                <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                  ชาร์จที่บ้านกี่นาที · ชาร์จข้างนอกกี่นาที · ครั้งละกี่บาท
                </h2>
              </div>

              {car.trims.length > 1 && (
                <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl">
                  {allTrimSpecs.map((tSpec) => (
                    <button
                      key={tSpec.name}
                      type="button"
                      onClick={() => setSelectedTrimIdx(tSpec.trimIndex)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer tabular-nums ${
                        selectedTrimIdx === tSpec.trimIndex
                          ? 'bg-white text-[#0F172A] shadow-2xs'
                          : 'text-slate-600 hover:text-[#0F172A]'
                      }`}
                    >
                      {tSpec.name} ({tSpec.batteryKwh} kWh)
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

                <div className="text-xs text-slate-700 space-y-1.5 leading-relaxed">
                  <div>
                    <strong className="text-slate-900">เฉลี่ยค่าไฟต่อกิโลเมตร: </strong>
                    มิเตอร์ TOU ~<strong>{hc.costPerKmTouBaht.toFixed(2)} บ./กม.</strong> · มิเตอร์ปกติ ~{hc.costPerKmNormalBaht.toFixed(2)} บ./กม.
                  </div>
                  <div>
                    <strong className="text-slate-900">ตู้ชาร์จ Wallbox: </strong>
                    {hc.wallboxHardwareAndInstallPriceText}
                  </div>
                  <div>
                    <strong className="text-slate-900">ตำแหน่งฝาชาร์จ ({charging.chargePortBadge}): </strong>
                    {hc.chargePortPosition}
                  </div>
                </div>
              </div>

              {/* Public DC Fast Charging Card + 1-Phase vs 3-Phase Detail */}
              <div className="p-5 rounded-xl bg-slate-50/90 border border-slate-200/80 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[#1E3A8A]" />
                    <h3 className="text-sm font-extrabold text-[#0F172A]">ชาร์จข้างนอก (ตู้เร็ว DC)</h3>
                  </div>
                  <span
                    className={`text-xs font-extrabold px-2.5 py-0.5 rounded-lg border ${
                      activeTrimSpec.supportsDc
                        ? 'text-[#1E3A8A] bg-blue-50 border-blue-200'
                        : 'text-amber-800 bg-amber-50 border-amber-200'
                    }`}
                  >
                    {activeTrimSpec.supportsDc ? `สูงสุด ${activeTrimSpec.dcPeakKw} kW` : 'ไม่รองรับ DC'}
                  </span>
                </div>

                {activeTrimSpec.supportsDc ? (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-white border border-slate-200/80">
                      <div className="text-[11px] text-slate-500">เวลาชาร์จเร็ว (ช่วงใช้งานหลัก)</div>
                      <div className="text-base font-extrabold text-[#1E3A8A] mt-0.5">
                        {activeTrimSpec.dcTimeText}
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
                        (อิงค่าไฟปั๊ม DC เฉลี่ย 7.9 บ./หน่วย)
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-3 rounded-lg bg-amber-50/70 border border-amber-200 text-xs text-amber-900 leading-relaxed">
                    รุ่นนี้รองรับการชาร์จไฟบ้าน AC เท่านั้น ไม่สามารถเสียบตู้ชาร์จเร็ว DC ตามปั๊มต่างจังหวัดได้
                  </div>
                )}

                <div className="text-xs text-slate-700 space-y-1.5 leading-relaxed">
                  <div>
                    <strong className="text-slate-900">กำลังไฟชาร์จบ้าน 1 เฟส vs 3 เฟส: </strong>
                    {hc.wallboxOutputSpec}
                  </div>
                  <div>
                    <strong className="text-slate-900">การเลือกมิเตอร์ &amp; ตู้ไฟย่อย: </strong>
                    {hc.electricalCabinetAndMeterSetupCostText}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/40 border border-blue-200/70 text-xs text-slate-700 leading-relaxed flex items-start gap-2">
              <Info className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900">เทียบไฟบ้าน 1 เฟส vs 3 เฟสสำหรับรุ่นนี้: </strong>
                {hc.phaseComparisonDetail}
              </span>
            </div>
          </section>

          {/* Crisp "มี / ไม่มี" Feature Checklist Matrix */}
          <section className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-200/80">
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                  สรุปฟีเจอร์และอุปกรณ์ที่มีให้ (มี / ไม่มี)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  เช็กได้ทันทีว่าได้อุปกรณ์อะไรบ้างในรุ่นนี้ พร้อมรายละเอียดเต็มด้านล่าง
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

          {/* Complete Charging Curve, Apps, Keys, Dashcam, 12V & 5-Year Maintenance Audit (9 Topics) */}
          <section className="space-y-4">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
              รายละเอียดระบบจอ แอป กุญแจ กล้องบันทึก กราฟชาร์จ DC และค่าใช้จ่าย 5 ปีเต็ม
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {chargingTechAuditTopics.map((topic) => (
                <DeepTopicCard key={topic.id} topic={topic} />
              ))}
            </div>
          </section>

          {/* Interactive Long-Trip Charging Simulator */}
          <TripChargingSimulator cars={[car]} />
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 4: ข้อดี · ข้อเสีย (Full Pros, Cons, Bugs, Fixes & 2026 Verdict)   */}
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {bugsTopic && (
              <div className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-2.5">
                <h3 className="text-sm font-extrabold text-[#0F172A] flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-[#1E3A8A]" />
                  <span>{bugsTopic.title}</span>
                </h3>
                {bugsTopic.sections.map((sec, i) => (
                  <p key={i} className="text-sm text-slate-700 leading-relaxed">
                    {sec.text}
                  </p>
                ))}
              </div>
            )}

            {verdictTopic && (
              <div className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-3">
                <h3 className="text-sm font-extrabold text-[#0F172A] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span>{verdictTopic.title}</span>
                </h3>
                {verdictTopic.sections.map((sec, i) => (
                  <div key={i} className="text-sm text-slate-700 leading-relaxed">
                    {sec.heading && (
                      <div className="text-xs font-extrabold text-[#1E3A8A] mb-0.5">
                        {sec.heading}
                      </div>
                    )}
                    <p>{sec.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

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

      {/* Quick Top-Summary Footer Bar inside Detail if not scrolling back */}
      {activeTab === 'performance' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 bg-slate-50/80 border border-slate-200/80 rounded-2xl p-5">
          <div>
            <div className="text-xs font-extrabold text-emerald-800 mb-1.5">สรุปจุดเด่นหลัก 3 ข้อ</div>
            <ul className="space-y-1 text-xs sm:text-[13px] text-slate-700">
              {summary.top3Pros.map((pro, idx) => (
                <li key={idx}>
                  <strong className="text-emerald-700 mr-1">{idx + 1}.</strong>
                  {pro}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-between gap-3">
            <div>
              <div className="text-xs font-extrabold text-amber-800 mb-1.5">ข้อควรสังเกตหลัก 3 ข้อ</div>
              <ul className="space-y-1 text-xs sm:text-[13px] text-slate-700">
                {summary.top3Cons.map((con, idx) => (
                  <li key={idx}>
                    <strong className="text-amber-700 mr-1">{idx + 1}.</strong>
                    {con}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-bold">
              <button
                type="button"
                onClick={() => setActiveTab('cabin')}
                className="text-[#1E3A8A] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>ดูผังที่วางเท้า &amp; ห้องโดยสาร</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('charging')}
                className="text-emerald-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>ดูเวลาชาร์จ &amp; ฟีเจอร์ มี/ไม่มี</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('reviews')}
                className="text-slate-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>อ่านข้อดี-ข้อเสียครบ {car.reviewsAndAudit.pros.length + car.reviewsAndAudit.consThai.length} ข้อ</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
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
