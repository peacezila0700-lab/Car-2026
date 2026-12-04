import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  GitCompareArrows,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { formatTHB, getEVComputedMeta, type EVModel } from '../data/evData';
import {
  FULL_EV_CATALOG,
  getShortGroundClearance,
  getShortRealRange,
  type EnrichedEVModel,
} from '../data/evEnrichment';
import { CarAngleCarousel } from './CarAngleCarousel';
import { TripChargingSimulator } from './TripChargingSimulator';
import { VisualScaleComparator } from './VisualScaleComparator';

type DetailTab = 'overview' | 'specs' | 'cabin' | 'trip' | 'reviews';

interface EVDetailPageProps {
  car: EnrichedEVModel;
  isCompared: boolean;
  canAddCompare: boolean;
  onBack: () => void;
  onSelectCar: (car: EnrichedEVModel) => void;
  onToggleCompare: (id: string) => void;
  onOpenLightbox: (car: EnrichedEVModel, angleIndex: number) => void;
}

function splitGlobalAndFixes(items: string[]): {
  globalNotes: string[];
  fixes2026: string[];
} {
  const globalNotes: string[] = [];
  const fixes2026: string[] = [];

  for (const item of items) {
    if (/อัปเดตปี 202|ปัญหาในอดีต|แก้ไข|รุ่นประกอบไทย|รุ่น MY2026|อุดทุกจุดบอด/.test(item)) {
      fixes2026.push(item);
    } else {
      globalNotes.push(item);
    }
  }

  return { globalNotes, fixes2026 };
}

function extractCabinChecklist(car: EVModel) {
  const rear = car.rearAndCargo.rearSeats;
  const tailgate = car.rearAndCargo.tailgateAndHood;
  const roof = car.cabinAndTech.roofAndMirrors;
  const cam = car.cabinAndTech.cameraAndApp;

  const footSpace = /สอดปลายเท้าใต้เบาะคู่หน้าไม่ได้|สอดเท้า.*ไม่ได้/.test(rear)
    ? 'สอดปลายเท้าใต้เบาะหน้าไม่ได้ (เมื่อปรับเบาะหน้าลงต่ำสุด)'
    : /สอดเท้าใต้เบาะหน้าได้/.test(rear)
      ? 'สอดปลายเท้าใต้เบาะคู่หน้าได้'
      : 'เช็กท่านั่งจริงตามความสูงเบาะหน้า';

  const armRest = /ไม่มีที่วางแขนกลาง/.test(rear)
    ? 'ไม่มีที่วางแขนกลางหลัง'
    : /มีที่วางแขนกลาง|ที่วางแขนกลางหลัง/.test(rear)
      ? 'มีที่วางแขนกลางแถวหลัง'
      : 'ไม่มีระบุในสเปคมาตรฐาน';

  const rearAirUsb = /ไม่มีช่องแอร์หลัง/.test(rear)
    ? /USB หลัง/.test(rear)
      ? 'ไม่มีช่องแอร์หลัง (มีช่อง USB หลัง)'
      : 'ไม่มีช่องแอร์หลัง และไม่มีช่อง USB หลัง'
    : /ช่องแอร์หลัง|ช่องแอร์เพดาน/.test(rear)
      ? 'มีช่องแอร์หลัง พร้อมช่องชาร์จ USB แถวหลัง'
      : 'เช็กตามรุ่นย่อย';

  const folding = /60:40/.test(rear)
    ? /ราบเรียบ|เกือบราบ|พื้นเดียว/.test(rear)
      ? 'พับแยก 60:40 (พับได้ราบเรียบ/เกือบราบ)'
      : 'พับแยก 60:40 (พับแล้วมีระดับไม่เรียบเสมอกับพื้นท้าย)'
    : /50:50/.test(rear)
      ? /ราบเรียบ|พื้นเรียบ/.test(rear)
        ? 'พับแยก 50:50 (พับได้ราบเรียบ)'
        : 'พับแยก 50:50'
      : /ชิ้นเดียว/.test(rear)
        ? 'พับแบบชิ้นเดียว (ไม่แยกซ้าย-ขวา)'
        : 'พับปรับเบาะได้ตามรูปแบบรถ';

  const powerTailgate = /ฝาท้ายไฟฟ้า|Power Tailgate|Power Liftback|ระบบดูดไฟฟ้า/.test(tailgate)
    ? tailgate.split('/')[0].trim()
    : 'ฝาท้ายเปิด-ปิดด้วยมือ';

  const hoodAndFrunk = tailgate.includes('/')
    ? tailgate
        .split('/')
        .slice(1)
        .map((s) => s.trim())
        .join(' · ')
    : tailgate;

  const dvr = /กล้องบันทึกภาพ/.test(cam)
    ? 'มีกล้องบันทึกภาพจากโรงงาน (Built-in DVR)'
    : 'ไม่มีกล้องบันทึกภาพโรงงาน (ติดตั้งเพิ่มได้)';

  const cam360 = /540°/.test(cam)
    ? 'กล้อง 540° มองโปร่งแสงใต้ท้องรถ'
    : /360°/.test(cam)
      ? 'กล้องรอบคัน 360°'
      : 'กล้องมองหลังพร้อมเซนเซอร์กะระยะ';

  return {
    folding,
    footSpace,
    armRest,
    rearAirUsb,
    powerTailgate,
    hoodAndFrunk,
    roof,
    cam360,
    dvr,
  };
}

export function EVDetailPage({
  car,
  isCompared,
  canAddCompare,
  onBack,
  onSelectCar,
  onToggleCompare,
  onOpenLightbox,
}: EVDetailPageProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');
  const [angleIndex, setAngleIndex] = useState(0);

  const meta = getEVComputedMeta(car);
  const cabinSummary = extractCabinChecklist(car);
  const { globalNotes, fixes2026 } = splitGlobalAndFixes(car.reviewsAndAudit.consGlobalAndFixes);

  // Suggest up to 3 closest-priced alternatives in the same or nearby segment
  const alternatives = FULL_EV_CATALOG.filter((item) => item.id !== car.id)
    .map((item) => {
      const m = getEVComputedMeta(item);
      const priceDiff = Math.abs(m.minPromoPrice - meta.minPromoPrice);
      const sameGroupBonus = m.bodyGroup === meta.bodyGroup ? -180000 : 0;
      return { item, score: priceDiff + sameGroupBonus };
    })
    .sort((a, b) => a.score - b.score)
    .slice(0, 3)
    .map((entry) => entry.item);

  const tabs: { id: DetailTab; label: string }[] = [
    { id: 'overview', label: 'ภาพรวม & จุดเด่น' },
    { id: 'specs', label: 'สเปคทางเทคนิค' },
    { id: 'cabin', label: 'เบาะหลัง ท้ายรถ & ออปชัน' },
    { id: 'trip', label: 'ขนาดรถ & จำลองทริป' },
    {
      id: 'reviews',
      label: `ข้อดี-ข้อเสียจริง (${car.reviewsAndAudit.pros.length + car.reviewsAndAudit.consThai.length})`,
    },
  ];

  const isRisky = meta.tierLevel === 'Tier 3' || meta.tierLevel === 'High Risk';
  const tierColor =
    meta.tierLevel === 'Tier 1'
      ? 'text-emerald-800'
      : meta.tierLevel === 'Tier 2'
        ? 'text-[#1E3A8A]'
        : meta.tierLevel === 'Tier 3'
          ? 'text-amber-800'
          : 'text-red-700';

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb & Quick Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1E3A8A] hover:text-[#172E6E] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>กลับหน้าแค็ตตาล็อกรถทั้งหมด</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={car.id}
            onChange={(e) => {
              const target = FULL_EV_CATALOG.find((c) => c.id === e.target.value);
              if (target) {
                setAngleIndex(0);
                setActiveTab('overview');
                onSelectCar(target);
              }
            }}
            aria-label="สลับไปดูรถรุ่นอื่น"
            className="h-9 px-3 text-xs font-semibold bg-white border border-slate-200 rounded-lg text-[#0F172A] focus:outline-none focus:border-[#1E3A8A] cursor-pointer max-w-[230px]"
          >
            {FULL_EV_CATALOG.map((opt) => (
              <option key={opt.id} value={opt.id}>
                สลับรุ่น: {opt.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => onToggleCompare(car.id)}
            disabled={!isCompared && !canAddCompare}
            className={`h-9 px-3.5 inline-flex items-center gap-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
              isCompared
                ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
            }`}
          >
            {isCompared ? <Check className="w-3.5 h-3.5" /> : <GitCompareArrows className="w-3.5 h-3.5" />}
            <span>{isCompared ? 'อยู่ในรายการเทียบแล้ว' : 'เพิ่มเข้าตารางเปรียบเทียบ'}</span>
          </button>
        </div>
      </div>

      {/* Hero Split: 5-Angle Swipeable Gallery (Left) + Contiguous Pricing & Identity Module (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <CarAngleCarousel
            car={car}
            activeIndex={angleIndex}
            onChangeIndex={setAngleIndex}
            onOpenLightbox={(idx) => onOpenLightbox(car, idx)}
            showThumbnails
            priority
          />
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          {/* Metadata */}
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
              <span className="font-bold text-[#1E3A8A]">{car.brand}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-slate-700">{car.bodyType}</span>
              <span aria-hidden="true">·</span>
              <span>{meta.originLabel}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] text-balance leading-tight">
              {car.name}
            </h1>
            <p className="text-xs text-slate-500">{car.origin}</p>
          </div>

          {/* Service Center Tier Line */}
          <div className={`flex items-start gap-2 text-xs font-semibold ${tierColor}`}>
            {isRisky ? (
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            ) : (
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <span>{car.tier}</span>
          </div>

          {car.riskWarning && (
            <div className="p-3 rounded-lg bg-red-50/90 border border-red-200 text-xs text-red-900 flex items-start gap-2 leading-relaxed">
              <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
              <span>{car.riskWarning}</span>
            </div>
          )}

          {/* Full Sub-Model Pricing Table */}
          <div className="pt-3 border-t border-slate-200">
            <p className="text-xs font-bold text-[#1E3A8A] mb-2">
              ราคาแยกตามรุ่นย่อย (อัปเดตแคมเปญปี 2026)
            </p>
            <div className="divide-y divide-slate-100">
              {car.trims.map((trim) => {
                const discount = Math.max(0, trim.listPrice - trim.promoPrice);
                return (
                  <div key={trim.name} className="py-2.5 space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-bold text-[#0F172A]">{trim.name}</span>
                      <span className="text-base sm:text-lg font-extrabold text-[#D97706] tabular-nums whitespace-nowrap">
                        {formatTHB(trim.promoPrice)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                      {discount > 0 ? (
                        <span className="font-semibold text-[#D97706]">
                          ลดโปร {new Intl.NumberFormat('th-TH').format(discount)} บ.
                        </span>
                      ) : (
                        <span className="text-slate-400">ราคาทางการปี 2026</span>
                      )}
                      {discount > 0 && (
                        <span className="text-slate-400 line-through">
                          ราคาป้าย {formatTHB(trim.listPrice)}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{trim.note}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4-Metric Quick Summary */}
          <div className="pt-3 border-t border-slate-200 grid grid-cols-2 gap-3 text-xs tabular-nums">
            <div>
              <span className="block text-slate-500">ระยะวิ่งใช้งานจริง</span>
              <span className="font-bold text-[#1E3A8A]">{getShortRealRange(car)}</span>
            </div>
            <div>
              <span className="block text-slate-500">ชาร์จเร็ว DC สูงสุด</span>
              <span className="font-bold text-[#0F172A]">
                {meta.maxDcKw > 0 ? `${meta.maxDcKw} kW` : 'AC เท่านั้น (ไม่มี DC)'}
              </span>
            </div>
            <div>
              <span className="block text-slate-500">ขับเคลื่อน / พละกำลัง</span>
              <span className="font-bold text-[#0F172A]">
                {meta.isAWD ? 'AWD / 4WD' : meta.isRWD ? 'ขับหลัง RWD' : 'ขับหน้า FWD'}
                {meta.maxHorsepower > 0 ? ` · ${meta.maxHorsepower} แรงม้า` : ''}
              </span>
            </div>
            <div>
              <span className="block text-slate-500">ระยะต่ำสุดใต้ท้องรถ</span>
              <span className="font-bold text-[#0F172A]">{getShortGroundClearance(car)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Clean Readable Content Tabs */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div
          role="tablist"
          aria-label="หมวดหมู่รายละเอียดรถยนต์"
          className="flex items-center gap-1 px-3 sm:px-5 pt-2 border-b border-slate-200 overflow-x-auto no-scrollbar bg-[#F8FAFC]"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-3.5 py-3 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#1E3A8A]'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
                {active && (
                  <span className="absolute bottom-0 inset-x-0 h-[2.5px] bg-[#1E3A8A]" />
                )}
              </button>
            );
          })}
        </div>

        <div className="p-5 sm:p-6">
          {/* TAB 1: Overview & Highlights */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Standout highlights */}
              <div>
                <h2 className="text-base font-bold text-[#0F172A] mb-3">
                  จุดเด่นสำคัญของ {car.name}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {car.highlights.map((hl, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm font-semibold text-[#0F172A]"
                    >
                      <span className="block text-[11px] font-bold text-[#1E3A8A] mb-1 tabular-nums">
                        0{idx + 1}. จุดเด่น
                      </span>
                      {hl}
                    </div>
                  ))}
                </div>
              </div>

              {/* Balanced Pros vs Thai Cons Preview */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 text-xs sm:text-sm leading-relaxed">
                <div>
                  <h3 className="font-bold text-emerald-800 mb-2">เหตุผลที่น่าซื้อ (ข้อดีจริง)</h3>
                  <ul className="space-y-2 text-[#0F172A]">
                    {car.reviewsAndAudit.pros.map((pro, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="font-bold text-emerald-700 shrink-0">+</span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-red-700 mb-2">จุดอ่อนที่ต้องรับให้ได้ก่อนจอง</h3>
                  <ul className="space-y-2 text-[#0F172A]">
                    {car.reviewsAndAudit.consThai.map((con, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="font-bold text-red-600 shrink-0">−</span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Quick Navigation to Deep Tabs */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveTab('specs')}
                  className="px-3.5 py-2 text-xs font-semibold text-[#1E3A8A] bg-[#1E3A8A]/5 hover:bg-[#1E3A8A]/10 rounded-lg transition-colors cursor-pointer"
                >
                  ดูตารางสเปคทางเทคนิคครบชุด →
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('cabin')}
                  className="px-3.5 py-2 text-xs font-semibold text-[#1E3A8A] bg-[#1E3A8A]/5 hover:bg-[#1E3A8A]/10 rounded-lg transition-colors cursor-pointer"
                >
                  เช็กเบาะหลัง พื้นที่เก็บของ &amp; ออปชัน →
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('trip')}
                  className="px-3.5 py-2 text-xs font-semibold text-[#1E3A8A] bg-[#1E3A8A]/5 hover:bg-[#1E3A8A]/10 rounded-lg transition-colors cursor-pointer"
                >
                  ดูขนาดเทียบช่องจอด &amp; จำลองทริปต่างจังหวัด →
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('reviews')}
                  className="px-3.5 py-2 text-xs font-semibold text-[#1E3A8A] bg-[#1E3A8A]/5 hover:bg-[#1E3A8A]/10 rounded-lg transition-colors cursor-pointer"
                >
                  อ่านรีวิวต่างประเทศ &amp; รายการแก้ไขปี 2026 →
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: Full Technical Specifications */}
          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-xs sm:text-sm">
              <div>
                <h2 className="text-sm font-bold text-[#1E3A8A] pb-2 mb-2 border-b border-slate-200">
                  มิติตัวถัง โครงสร้าง และระบบหน้าจอ
                </h2>
                <dl className="divide-y divide-slate-100">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">กว้าง × ยาว × สูง</dt>
                    <dd className="text-[#0F172A] font-medium text-right tabular-nums">{car.dimensions.w_l_h}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">ระยะฐานล้อ (Wheelbase)</dt>
                    <dd className="text-[#0F172A] font-medium text-right tabular-nums">{car.dimensions.wheelbase}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">ระยะต่ำสุดใต้ท้องรถ</dt>
                    <dd className="text-[#0F172A] font-medium text-right tabular-nums">{car.dimensions.groundClearance}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">รัศมีวงเลี้ยวแคบสุด</dt>
                    <dd className="text-[#0F172A] font-medium text-right tabular-nums">{car.dimensions.turningRadius}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">จำนวนที่นั่ง</dt>
                    <dd className="text-[#0F172A] font-medium text-right">{car.dimensions.seating}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">หน้าจอ &amp; CarPlay</dt>
                    <dd className="text-[#0F172A] font-medium text-right">{car.cabinAndTech.screens}</dd>
                  </div>
                </dl>
              </div>

              <div>
                <h2 className="text-sm font-bold text-[#1E3A8A] pb-2 mb-2 border-b border-slate-200">
                  สมรรถนะ ช่วงล่าง แบตเตอรี่ และการชาร์จไฟ
                </h2>
                <dl className="divide-y divide-slate-100">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">ระบบขับเคลื่อน &amp; ช่วงล่าง</dt>
                    <dd className="text-[#0F172A] font-medium text-right">{car.powerAndBattery.drivetrain}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">พละกำลัง / แรงบิด</dt>
                    <dd className="text-[#0F172A] font-medium text-right tabular-nums">{car.powerAndBattery.powerTorque}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">อัตราเร่ง &amp; ความเร็วสูงสุด</dt>
                    <dd className="text-[#0F172A] font-medium text-right tabular-nums">{car.powerAndBattery.accelTopSpeed}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">ความจุและชนิดแบตเตอรี่</dt>
                    <dd className="text-[#0F172A] font-medium text-right tabular-nums">{car.powerAndBattery.battery}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">ระยะทางวิ่งใช้งานจริง</dt>
                    <dd className="text-[#1E3A8A] font-semibold text-right tabular-nums">{car.powerAndBattery.realRange}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">ชาร์จ DC / AC / V2L</dt>
                    <dd className="text-[#0F172A] font-medium text-right tabular-nums">{car.powerAndBattery.charging}</dd>
                  </div>
                </dl>
              </div>
            </div>
          )}

          {/* TAB 3: Rear Seats, Cargo & Cabin Options */}
          {activeTab === 'cabin' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 text-xs sm:text-sm">
                <div className="pb-3 border-b border-slate-100">
                  <p className="text-xs font-bold text-[#1E3A8A]">การพับเบาะหลัง</p>
                  <p className="mt-1 text-[#0F172A] font-medium">{cabinSummary.folding}</p>
                </div>
                <div className="pb-3 border-b border-slate-100">
                  <p className="text-xs font-bold text-[#1E3A8A]">การสอดเท้าใต้เบาะคู่หน้า</p>
                  <p className="mt-1 text-[#0F172A] font-medium">{cabinSummary.footSpace}</p>
                </div>
                <div className="pb-3 border-b border-slate-100">
                  <p className="text-xs font-bold text-[#1E3A8A]">ที่วางแขนกลาง &amp; ช่องแอร์/USB หลัง</p>
                  <p className="mt-1 text-[#0F172A] font-medium">
                    {cabinSummary.armRest} · {cabinSummary.rearAirUsb}
                  </p>
                </div>
                <div className="pb-3 border-b border-slate-100">
                  <p className="text-xs font-bold text-[#1E3A8A]">ความจุห้องเก็บสัมภาระท้ายรถ</p>
                  <p className="mt-1 text-[#0F172A] font-medium tabular-nums">{car.rearAndCargo.trunkCapacity}</p>
                </div>
                <div className="pb-3 border-b border-slate-100">
                  <p className="text-xs font-bold text-[#1E3A8A]">ฝาท้ายไฟฟ้า / โช้คฝากระโปรงหน้า / Frunk</p>
                  <p className="mt-1 text-[#0F172A] font-medium">
                    {cabinSummary.powerTailgate} · {cabinSummary.hoodAndFrunk}
                  </p>
                </div>
                <div className="pb-3 border-b border-slate-100">
                  <p className="text-xs font-bold text-[#1E3A8A]">หลังคากระจก ม่านไฟฟ้า &amp; กระจกมองข้าง</p>
                  <p className="mt-1 text-[#0F172A] font-medium">{cabinSummary.roof}</p>
                </div>
                <div className="pb-3 border-b border-slate-100">
                  <p className="text-xs font-bold text-[#1E3A8A]">พวงมาลัย เบาะคู่หน้า &amp; เบาะเป่าลม</p>
                  <p className="mt-1 text-[#0F172A] font-medium">{car.cabinAndTech.seatsAndSteering}</p>
                </div>
                <div className="pb-3 border-b border-slate-100">
                  <p className="text-xs font-bold text-[#1E3A8A]">กล้อง 360°/540° &amp; กล้องบันทึกภาพโรงงาน</p>
                  <p className="mt-1 text-[#0F172A] font-medium">
                    {cabinSummary.cam360} · {cabinSummary.dvr}
                  </p>
                </div>
                <div className="pb-3 border-b border-slate-100">
                  <p className="text-xs font-bold text-[#1E3A8A]">แท่นชาร์จไร้สาย &amp; พอร์ตจ่ายไฟ</p>
                  <p className="mt-1 text-[#0F172A] font-medium">{car.cabinAndTech.chargingPorts}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-5 text-xs sm:text-sm leading-relaxed text-slate-700">
                <div>
                  <p className="font-bold text-[#0F172A] mb-1">รายละเอียดเบาะนั่งแถวหลังฉบับเต็ม</p>
                  <p>{car.rearAndCargo.rearSeats}</p>
                </div>
                <div>
                  <p className="font-bold text-[#0F172A] mb-1">ระบบกล้อง ถอยจอดอัตโนมัติ และแอปสั่งงาน</p>
                  <p>{car.cabinAndTech.cameraAndApp}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Visual Size Scale & Thailand Highway Trip Simulator */}
          {activeTab === 'trip' && (
            <div className="space-y-6">
              <VisualScaleComparator cars={[car]} />
              <TripChargingSimulator
                cars={[car]}
                title={`จำลองเวลาชาร์จจริง & ทริปต่างจังหวัดของ ${car.name}`}
                subtitle="ทดสอบเส้นทางจริงในไทย พร้อมปรับความเร็วเดินทางและดูจุดแวะชาร์จ DC ล่วงหน้า"
                compact
              />
            </div>
          )}

          {/* TAB 5: Verified Real-World Reviews & 2026 Audit */}
          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm leading-relaxed">
              <div className="p-4 rounded-lg bg-emerald-50/50 border border-emerald-200/80">
                <h2 className="font-bold text-emerald-900 mb-2.5">1. ข้อดีจริงจากการใช้งาน</h2>
                <ul className="space-y-2 text-[#0F172A]">
                  {car.reviewsAndAudit.pros.map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="font-bold text-emerald-700 shrink-0">+</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-lg bg-red-50/50 border border-red-200/80">
                <h2 className="font-bold text-red-900 mb-2.5">2. ข้อเสียจริงจากผู้ใช้ไทย (ควรรู้ก่อนจอง)</h2>
                <ul className="space-y-2 text-[#0F172A]">
                  {car.reviewsAndAudit.consThai.map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="font-bold text-red-600 shrink-0">−</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200">
                <h2 className="font-bold text-[#1E3A8A] mb-2.5">
                  3. ข้อสังเกตจากรีวิวต่างประเทศ &amp; มุมมองผู้เชี่ยวชาญ
                </h2>
                {globalNotes.length > 0 ? (
                  <ul className="space-y-2 text-[#0F172A]">
                    {globalNotes.map((item, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="font-bold text-[#1E3A8A] shrink-0">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-slate-600">
                    ฟีดแบ็กหลักสอดคล้องกับการใช้งานจริงในไทยและตลาดเอเชียตะวันออกเฉียงใต้ (ดูบันทึกการอัปเดตปี 2026 ด้านข้าง)
                  </p>
                )}
              </div>

              <div className="p-4 rounded-lg bg-amber-50/50 border border-amber-200/80">
                <h2 className="font-bold text-[#B45309] mb-2.5">
                  4. ปัญหาในอดีต (2023–2025) ที่รุ่นปี 2026 แก้ไขแล้ว
                </h2>
                {fixes2026.length > 0 ? (
                  <ul className="space-y-2 text-[#0F172A]">
                    {fixes2026.map((item, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="font-bold text-[#D97706] shrink-0">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-slate-700">
                    เป็นรุ่นโฉมใหม่/เจเนอเรชันปัจจุบันที่ทำตลาดปี 2025–2026 โดยตรง ไม่ใช่รุ่นค้างสต็อกล็อตปี 2023–2024 (แนะนำตรวจสอบเวอร์ชันซอฟต์แวร์ OTA ล่าสุดและสต็อกอะไหล่กับศูนย์ก่อนรับรถ)
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Nearby Price/Segment Alternatives */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#0F172A]">
          รุ่นคู่แข่งราคาใกล้เคียงที่น่าลองเทียบดู
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {alternatives.map((alt) => {
            const altMeta = getEVComputedMeta(alt);
            return (
              <button
                key={alt.id}
                type="button"
                onClick={() => {
                  setAngleIndex(0);
                  setActiveTab('overview');
                  onSelectCar(alt);
                }}
                className="text-left p-4 bg-white border border-slate-200 hover:border-[#1E3A8A] rounded-xl transition-colors flex flex-col justify-between gap-2 cursor-pointer"
              >
                <div>
                  <p className="text-[11px] font-semibold text-slate-500">
                    {alt.brand} · {alt.bodyType}
                  </p>
                  <p className="text-sm font-bold text-[#0F172A] mt-0.5">{alt.name}</p>
                </div>
                <div className="flex items-baseline justify-between gap-2 pt-2 border-t border-slate-100 tabular-nums">
                  <span className="text-sm font-extrabold text-[#D97706]">
                    {formatTHB(altMeta.minPromoPrice)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A]">
                    <span>ดูรุ่นนี้</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
