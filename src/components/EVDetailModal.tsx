import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  GitCompareArrows,
  Maximize2,
  X,
} from 'lucide-react';
import {
  formatTHB,
  getEVComputedMeta,
  type EVModel,
} from '../data/evData';
import { SmartCarImage } from './SmartCarImage';

interface EVDetailModalProps {
  car: EVModel;
  initialAngleIndex?: number;
  isCompared: boolean;
  canAddCompare: boolean;
  onToggleCompare: (id: string) => void;
  onClose: () => void;
}

interface GalleryItem {
  key: keyof EVModel['images'];
  label: string;
  url: string;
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

export function EVDetailModal({
  car,
  initialAngleIndex = 0,
  isCompared,
  canAddCompare,
  onToggleCompare,
  onClose,
}: EVDetailModalProps) {
  const gallery: GalleryItem[] = [
    { key: 'front', label: 'ด้านหน้า', url: car.images.front },
    { key: 'rear', label: 'ด้านหลัง', url: car.images.rear },
    { key: 'dashboard', label: 'ห้องโดยสาร', url: car.images.dashboard },
    { key: 'rearSeats', label: 'เบาะหลัง', url: car.images.rearSeats },
    { key: 'trunkOpen', label: 'เปิดท้ายรถเก็บสัมภาระ', url: car.images.trunkOpen },
  ];

  const [activeIndex, setActiveIndex] = useState(
    Math.max(0, Math.min(initialAngleIndex, gallery.length - 1))
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const meta = getEVComputedMeta(car);
  const cabinSummary = extractCabinChecklist(car);
  const { globalNotes, fixes2026 } = splitGlobalAndFixes(car.reviewsAndAudit.consGlobalAndFixes);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % gallery.length);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) setLightboxOpen(false);
        else onClose();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, onClose]);

  const activePhoto = gallery[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-[2px] flex items-center justify-center p-0 sm:p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`รายละเอียดเชิงลึก ${car.name}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full h-full sm:h-auto sm:max-h-[92vh] max-w-[1200px] bg-white sm:rounded-xl border border-slate-200 flex flex-col overflow-hidden shadow-2xl">
        {/* Sticky Modal Header */}
        <div className="px-4 sm:px-6 py-3.5 bg-white border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
              <span className="font-bold text-[#1E3A8A]">{car.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{car.bodyType}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-slate-700">{meta.originLabel}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0F172A] truncate mt-0.5">
              {car.name}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleCompare(car.id)}
              disabled={!isCompared && !canAddCompare}
              className={`h-9 px-3 inline-flex items-center gap-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                isCompared
                  ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {isCompared ? <Check className="w-3.5 h-3.5" /> : <GitCompareArrows className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{isCompared ? 'อยู่ในรายการเปรียบเทียบ' : 'เพิ่มเปรียบเทียบ'}</span>
              <span className="sm:hidden">{isCompared ? 'เทียบอยู่' : 'เทียบ'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="ปิดหน้าต่างรายละเอียด"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto portal-scroll p-4 sm:p-6 space-y-8 bg-[#F8FAFC]">
          {/* Section 1: 5-Angle Photo Gallery + Pricing Module */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* 5-Angle Gallery (7 cols) */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="block w-full text-left cursor-zoom-in group"
                  aria-label="ขยายรูปภาพเต็มจอ"
                >
                  <SmartCarImage
                    src={activePhoto.url}
                    alt={`${car.name} — ${activePhoto.label}`}
                    brand={car.brand}
                    modelName={car.name}
                    angleLabel={activePhoto.label}
                    className="aspect-[16/10]"
                    priority
                  />
                </button>

                {/* Prev / Next Gallery Arrows */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="รูปก่อนหน้า"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0F172A] shadow-sm border border-slate-200 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="รูปถัดไป"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0F172A] shadow-sm border border-slate-200 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Caption + Expand bar */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent px-4 py-3 flex items-center justify-between text-white">
                  <div className="text-xs sm:text-sm font-semibold">
                    มุมที่ {activeIndex + 1}/5: {activePhoto.label}
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold bg-white/20 hover:bg-white/30 backdrop-blur-xs rounded-md transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>ขยายเต็มจอ</span>
                  </button>
                </div>
              </div>

              {/* 5-Angle Thumbnail Strip */}
              <div className="p-3 bg-white border-t border-slate-200 grid grid-cols-5 gap-2">
                {gallery.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`text-left rounded-lg overflow-hidden border-2 transition-colors cursor-pointer ${
                        active
                          ? 'border-[#1E3A8A]'
                          : 'border-transparent hover:border-slate-300 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <SmartCarImage
                        src={item.url}
                        alt={`${car.name} — ${item.label}`}
                        brand={car.brand}
                        modelName={car.name}
                        angleLabel={item.label}
                        className="aspect-[16/10]"
                      />
                      <p
                        className={`px-1.5 py-1 text-[11px] font-semibold truncate text-center ${
                          active ? 'bg-[#1E3A8A] text-white' : 'bg-slate-50 text-slate-700'
                        }`}
                      >
                        {item.label}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pricing & Origin / Tier Summary (5 cols) */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
              <div>
                <h3 className="text-sm font-bold text-[#1E3A8A]">ราคาแยกตามรุ่นย่อย (อัปเดต Motor Expo 2026)</h3>
                <p className="text-xs text-slate-500 mt-1">
                  {car.origin} · {car.tier}
                </p>
              </div>

              <div className="divide-y divide-slate-100 border-t border-slate-200">
                {car.trims.map((trim) => {
                  const discount = Math.max(0, trim.listPrice - trim.promoPrice);
                  return (
                    <div key={trim.name} className="py-3 space-y-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-bold text-[#0F172A]">{trim.name}</span>
                        <span className="text-base sm:text-lg font-extrabold text-[#D97706] tabular-nums whitespace-nowrap">
                          {formatTHB(trim.promoPrice)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        {discount > 0 ? (
                          <span className="font-semibold text-[#D97706] tabular-nums">
                            ส่วนลดโปรโมชัน {new Intl.NumberFormat('th-TH').format(discount)} บาท
                          </span>
                        ) : (
                          <span className="text-slate-400">ราคาจำหน่ายมาตรฐาน</span>
                        )}
                        {discount > 0 && (
                          <span className="text-slate-400 line-through tabular-nums">
                            ราคาป้าย {formatTHB(trim.listPrice)}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed pt-0.5">{trim.note}</p>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-200 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-500 block">ชาร์จ DC สูงสุด</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">
                    {meta.maxDcKw > 0 ? `${meta.maxDcKw} kW` : 'AC เท่านั้น'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">กำลังสูงสุด</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">
                    {meta.maxHorsepower > 0 ? `${meta.maxHorsepower} แรงม้า` : 'ดูในสเปค'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">ระบบขับเคลื่อน</span>
                  <span className="font-bold text-[#0F172A]">
                    {meta.isAWD ? 'AWD / 4WD' : meta.isRWD ? 'ขับหลัง (RWD)' : 'ขับหน้า (FWD)'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">ระยะต่ำสุดใต้ท้อง</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">
                    {car.dimensions.groundClearance.split('(')[0].trim()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Visualized Cabin, Rear Seat & Cargo Deep Dive */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
            <h3 className="text-base font-bold text-[#0F172A] pb-3 border-b border-slate-200">
              เจาะลึกห้องโดยสาร เบาะหลัง พื้นที่เก็บสัมภาระ และออปชันใช้งานจริง
            </h3>

            {/* Structured inspection matrix */}
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 text-xs sm:text-sm">
              <div className="pb-3 border-b border-slate-100">
                <p className="text-xs font-semibold text-[#1E3A8A]">การพับเบาะหลัง</p>
                <p className="mt-1 text-[#0F172A] font-medium">{cabinSummary.folding}</p>
              </div>
              <div className="pb-3 border-b border-slate-100">
                <p className="text-xs font-semibold text-[#1E3A8A]">การสอดเท้าใต้เบาะคู่หน้า</p>
                <p className="mt-1 text-[#0F172A] font-medium">{cabinSummary.footSpace}</p>
              </div>
              <div className="pb-3 border-b border-slate-100">
                <p className="text-xs font-semibold text-[#1E3A8A]">ที่วางแขนกลาง &amp; ช่องแอร์/USB หลัง</p>
                <p className="mt-1 text-[#0F172A] font-medium">
                  {cabinSummary.armRest} · {cabinSummary.rearAirUsb}
                </p>
              </div>
              <div className="pb-3 border-b border-slate-100">
                <p className="text-xs font-semibold text-[#1E3A8A]">ความจุห้องเก็บสัมภาระท้ายรถ</p>
                <p className="mt-1 text-[#0F172A] font-medium tabular-nums">{car.rearAndCargo.trunkCapacity}</p>
              </div>
              <div className="pb-3 border-b border-slate-100">
                <p className="text-xs font-semibold text-[#1E3A8A]">ฝาท้ายไฟฟ้า / โช้คฝากระโปรงหน้า / Frunk</p>
                <p className="mt-1 text-[#0F172A] font-medium">
                  {cabinSummary.powerTailgate} · {cabinSummary.hoodAndFrunk}
                </p>
              </div>
              <div className="pb-3 border-b border-slate-100">
                <p className="text-xs font-semibold text-[#1E3A8A]">หลังคากระจก ม่านไฟฟ้า &amp; กระจกมองข้าง</p>
                <p className="mt-1 text-[#0F172A] font-medium">{cabinSummary.roof}</p>
              </div>
              <div className="pb-3 border-b border-slate-100">
                <p className="text-xs font-semibold text-[#1E3A8A]">พวงมาลัย เบาะคู่หน้า &amp; เบาะเป่าลม</p>
                <p className="mt-1 text-[#0F172A] font-medium">{car.cabinAndTech.seatsAndSteering}</p>
              </div>
              <div className="pb-3 border-b border-slate-100">
                <p className="text-xs font-semibold text-[#1E3A8A]">กล้อง 360°/540° &amp; กล้องบันทึกภาพโรงงาน</p>
                <p className="mt-1 text-[#0F172A] font-medium">
                  {cabinSummary.cam360} · {cabinSummary.dvr}
                </p>
              </div>
              <div className="pb-3 border-b border-slate-100">
                <p className="text-xs font-semibold text-[#1E3A8A]">แท่นชาร์จไร้สาย &amp; พอร์ตจ่ายไฟ</p>
                <p className="mt-1 text-[#0F172A] font-medium">{car.cabinAndTech.chargingPorts}</p>
              </div>
            </div>

            {/* Verbatim detailed paragraph breakdown */}
            <div className="mt-5 pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed text-slate-700">
              <div>
                <p className="font-bold text-[#0F172A] mb-1">รายละเอียดเบาะนั่งแถวหลังฉบับเต็ม</p>
                <p>{car.rearAndCargo.rearSeats}</p>
              </div>
              <div>
                <p className="font-bold text-[#0F172A] mb-1">ระบบกล้อง ถอยจอดอัตโนมัติ และแอปสั่งงาน</p>
                <p>{car.cabinAndTech.cameraAndApp}</p>
              </div>
            </div>
          </section>

          {/* Section 3: Full Technical Specifications */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
            <h3 className="text-base font-bold text-[#0F172A] pb-3 border-b border-slate-200">
              ข้อมูลทางเทคนิคฉบับเต็ม (มิติตัวถัง สมรรถนะ แบตเตอรี่ และหน้าจอ)
            </h3>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
              <dl className="divide-y divide-slate-100">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500 shrink-0">มิติตัวถัง (ก×ย×ส)</dt>
                  <dd className="text-[#0F172A] font-medium text-right tabular-nums">{car.dimensions.w_l_h}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500 shrink-0">ระยะฐานล้อ</dt>
                  <dd className="text-[#0F172A] font-medium text-right tabular-nums">{car.dimensions.wheelbase}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500 shrink-0">ระยะต่ำสุดใต้ท้องรถ</dt>
                  <dd className="text-[#0F172A] font-medium text-right tabular-nums">{car.dimensions.groundClearance}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500 shrink-0">รัศมีวงเลี้ยวแคบสุด</dt>
                  <dd className="text-[#0F172A] font-medium text-right tabular-nums">{car.dimensions.turningRadius}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500 shrink-0">จำนวนที่นั่ง</dt>
                  <dd className="text-[#0F172A] font-medium text-right">{car.dimensions.seating}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500 shrink-0">หน้าจอ &amp; CarPlay</dt>
                  <dd className="text-[#0F172A] font-medium text-right">{car.cabinAndTech.screens}</dd>
                </div>
              </dl>

              <dl className="divide-y divide-slate-100">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500 shrink-0">ระบบขับเคลื่อน &amp; ช่วงล่าง</dt>
                  <dd className="text-[#0F172A] font-medium text-right">{car.powerAndBattery.drivetrain}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500 shrink-0">พละกำลัง / แรงบิด</dt>
                  <dd className="text-[#0F172A] font-medium text-right tabular-nums">{car.powerAndBattery.powerTorque}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500 shrink-0">อัตราเร่ง &amp; Top Speed</dt>
                  <dd className="text-[#0F172A] font-medium text-right tabular-nums">{car.powerAndBattery.accelTopSpeed}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500 shrink-0">ความจุและชนิดแบตเตอรี่</dt>
                  <dd className="text-[#0F172A] font-medium text-right tabular-nums">{car.powerAndBattery.battery}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500 shrink-0">ระยะทางวิ่งใช้งานจริง</dt>
                  <dd className="text-[#1E3A8A] font-semibold text-right tabular-nums">{car.powerAndBattery.realRange}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500 shrink-0">ความเร็วชาร์จ DC / AC / V2L</dt>
                  <dd className="text-[#0F172A] font-medium text-right tabular-nums">{car.powerAndBattery.charging}</dd>
                </div>
              </dl>
            </div>
          </section>

          {/* Section 4: Real-World Owner Audit & 2026 Fixes */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
            <h3 className="text-base font-bold text-[#0F172A] pb-3 border-b border-slate-200">
              รีวิวและผลการตรวจสอบจากผู้ใช้จริง (ไทย &amp; ต่างประเทศ)
            </h3>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm leading-relaxed">
              {/* Pros */}
              <div>
                <h4 className="font-bold text-emerald-800 mb-2">1. ข้อดีจริงจากการใช้งาน</h4>
                <ul className="space-y-2 text-[#0F172A]">
                  {car.reviewsAndAudit.pros.map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="font-bold text-emerald-700 shrink-0">+</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Thai Cons */}
              <div>
                <h4 className="font-bold text-red-700 mb-2">2. ข้อเสียจริงในไทยที่ต้องรู้ก่อนจอง</h4>
                <ul className="space-y-2 text-[#0F172A]">
                  {car.reviewsAndAudit.consThai.map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="font-bold text-red-600 shrink-0">−</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Global Review Observations */}
              <div className="pt-4 border-t border-slate-100">
                <h4 className="font-bold text-[#1E3A8A] mb-2">3. ข้อสังเกตจากรีวิวต่างประเทศ &amp; มุมมองผู้เชี่ยวชาญ</h4>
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
                    สเปคและฟีดแบ็กหลักสอดคล้องกับการทดสอบใช้งานจริงในไทยและเอเชียตะวันออกเฉียงใต้ (ดูบันทึกการอัปเดตปี 2026 ด้านข้าง)
                  </p>
                )}
              </div>

              {/* Past issues (2023-2025) fixed in 2026 */}
              <div className="pt-4 border-t border-slate-100">
                <h4 className="font-bold text-[#D97706] mb-2">
                  4. ปัญหาในอดีต (2023–2025) ที่รุ่นปี 2026 แก้ไขแล้ว
                </h4>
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
                  <p className="text-slate-600">
                    เป็นรุ่นโฉมใหม่/เจเนอเรชันล่าสุดที่ทำตลาดปี 2025–2026 โดยตรง ไม่ใช่รุ่นค้างสต็อกล็อตปี 2023–2024 (แนะนำตรวจสอบซอฟต์แวร์ OTA ล่าสุดและสต็อกอะไหล่กับศูนย์ก่อนรับรถ)
                  </p>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Fullscreen Lightbox Overlay */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[60] bg-slate-950/95 flex flex-col items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxOpen(false);
          }}
        >
          <div className="w-full max-w-[1280px] flex items-center justify-between text-white mb-3">
            <div className="text-sm font-semibold">
              {car.name} — {activePhoto.label}{' '}
              <span className="text-slate-400 tabular-nums">
                ({activeIndex + 1} / {gallery.length})
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="ปิดภาพขยายเต็มจอ"
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative w-full max-w-[1280px] flex items-center justify-center">
            <button
              type="button"
              onClick={goPrev}
              aria-label="ภาพก่อนหน้า"
              className="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="w-full max-w-[1100px] rounded-lg overflow-hidden bg-slate-900">
              <SmartCarImage
                src={activePhoto.url}
                alt={`${car.name} — ${activePhoto.label}`}
                brand={car.brand}
                modelName={car.name}
                angleLabel={activePhoto.label}
                className="aspect-[16/10] max-h-[75vh]"
                imgClassName="object-contain bg-slate-950"
                priority
              />
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="ภาพถัดไป"
              className="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Angle switcher buttons inside Lightbox */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {gallery.map((item, idx) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  idx === activeIndex
                    ? 'bg-white text-[#0F172A]'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                {idx + 1}. {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
