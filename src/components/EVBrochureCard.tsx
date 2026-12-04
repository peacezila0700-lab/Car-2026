import { useState } from 'react';
import {
  Check,
  Expand,
  GitCompareArrows,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  formatTHB,
  getEVComputedMeta,
  type EVModel,
  type TierLevel,
} from '../data/evData';
import { SmartCarImage } from './SmartCarImage';

type CardAngle = 'front' | 'rear' | 'dashboard';

interface EVBrochureCardProps {
  car: EVModel;
  isCompared: boolean;
  canAddCompare: boolean;
  onToggleCompare: (id: string) => void;
  onOpenDetail: (car: EVModel, initialAngle?: number) => void;
  priority?: boolean;
}

function getTierStyle(tierLevel: TierLevel): {
  textClass: string;
  label: string;
} {
  switch (tierLevel) {
    case 'Tier 1':
      return { textClass: 'text-emerald-800', label: 'Tier 1' };
    case 'Tier 2':
      return { textClass: 'text-[#1E3A8A]', label: 'Tier 2' };
    case 'Tier 3':
      return { textClass: 'text-amber-800', label: 'Tier 3' };
    case 'High Risk':
      return { textClass: 'text-red-700', label: 'High Risk' };
  }
}

export function EVBrochureCard({
  car,
  isCompared,
  canAddCompare,
  onToggleCompare,
  onOpenDetail,
  priority = false,
}: EVBrochureCardProps) {
  const [angle, setAngle] = useState<CardAngle>('front');
  const meta = getEVComputedMeta(car);
  const tierStyle = getTierStyle(meta.tierLevel);

  const angleOptions: { key: CardAngle; label: string; modalIdx: number }[] = [
    { key: 'front', label: 'มุมหน้า', modalIdx: 0 },
    { key: 'rear', label: 'มุมหลัง', modalIdx: 1 },
    { key: 'dashboard', label: 'ห้องโดยสาร', modalIdx: 2 },
  ];

  const currentAngleOption = angleOptions.find((a) => a.key === angle) ?? angleOptions[0];

  return (
    <article className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-shadow duration-200 hover:shadow-md">
      {/* Top Brochure Header Split: Photo (Left) + Identity & Trims Pricing (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-slate-200">
        {/* Left Media Column */}
        <div className="lg:col-span-5 xl:col-span-4 bg-slate-50 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200">
          <button
            type="button"
            onClick={() => onOpenDetail(car, currentAngleOption.modalIdx)}
            className="group relative block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1E3A8A]"
            aria-label={`ดูรูปถ่าย 5 มุมและสเปคเชิงลึกของ ${car.name}`}
          >
            <SmartCarImage
              src={car.images[angle]}
              alt={`${car.name} — ${currentAngleOption.label}`}
              brand={car.brand}
              modelName={car.name}
              angleLabel={currentAngleOption.label}
              className="aspect-[16/10]"
              imgClassName="object-cover group-hover:scale-[1.02]"
              priority={priority}
            />
            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-white bg-slate-900/80 backdrop-blur-[2px] rounded-md">
              <Expand className="w-3 h-3" />
              <span>5 มุม</span>
            </span>
          </button>

          {/* 3-Angle Segmented Switcher */}
          <div className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-1.5">
            {angleOptions.map((opt) => {
              const active = angle === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setAngle(opt.key)}
                  className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#1E3A8A] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-[#0F172A]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Identity, Origin/Tier & All Trims Pricing */}
        <div className="lg:col-span-7 xl:col-span-8 p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div>
            {/* Clean Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center justify-between gap-y-1.5 gap-x-4 text-xs text-slate-500">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-bold text-[#1E3A8A]">{car.brand}</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-slate-700">{car.bodyType}</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-slate-700">{meta.originLabel}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 font-semibold">
                {meta.tierLevel === 'Tier 3' || meta.tierLevel === 'High Risk' ? (
                  <ShieldAlert className={`w-3.5 h-3.5 ${tierStyle.textClass}`} />
                ) : (
                  <ShieldCheck className={`w-3.5 h-3.5 ${tierStyle.textClass}`} />
                )}
                <span className={tierStyle.textClass}>{car.tier}</span>
              </div>
            </div>

            {/* Model Title & Action Buttons */}
            <div className="mt-2 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A] leading-snug">
                  {car.name}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">{car.origin}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleCompare(car.id)}
                  disabled={!isCompared && !canAddCompare}
                  title={
                    !isCompared && !canAddCompare
                      ? 'เลือกเปรียบเทียบได้สูงสุด 4 รุ่น'
                      : isCompared
                        ? 'นำออกจากตารางเปรียบเทียบ'
                        : 'เพิ่มเข้าตารางเปรียบเทียบ'
                  }
                  className={`h-9 px-3 inline-flex items-center gap-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                    isCompared
                      ? 'bg-[#1E3A8A]/10 text-[#1E3A8A] border-[#1E3A8A]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:text-[#0F172A]'
                  }`}
                >
                  {isCompared ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>เทียบอยู่</span>
                    </>
                  ) : (
                    <>
                      <GitCompareArrows className="w-3.5 h-3.5" />
                      <span>เปรียบเทียบ</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onOpenDetail(car, 0)}
                  className="h-9 px-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>ดูรายละเอียดเชิงลึก &amp; รูปครบ 5 มุม</span>
                </button>
              </div>
            </div>

            {/* Trims Price Table (All Sub-models) */}
            <div className="mt-4 border-t border-slate-200 divide-y divide-slate-100">
              {car.trims.map((trim) => {
                const discount = Math.max(0, trim.listPrice - trim.promoPrice);
                return (
                  <div
                    key={trim.name}
                    className="py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <span className="text-sm font-bold text-[#0F172A]">{trim.name}</span>
                        {discount > 0 && (
                          <span className="text-[11px] font-semibold text-[#D97706] tabular-nums">
                            โปร Motor Expo 2026 ลด {new Intl.NumberFormat('th-TH').format(discount)} บ.
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed mt-0.5">{trim.note}</p>
                    </div>

                    <div className="flex sm:flex-col items-baseline sm:items-end gap-2 sm:gap-0 shrink-0 tabular-nums">
                      <span className="text-base sm:text-lg font-extrabold text-[#D97706] whitespace-nowrap">
                        {formatTHB(trim.promoPrice)}
                      </span>
                      {discount > 0 ? (
                        <span className="text-xs text-slate-400 line-through whitespace-nowrap">
                          ราคาป้าย {formatTHB(trim.listPrice)}
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-400 whitespace-nowrap">
                          ราคาทางการปี 2026
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Spec Highlight Bar (unboxed inline tabular text) */}
          <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 tabular-nums">
            <span>
              ชาร์จ DC สูงสุด:{' '}
              <strong className="text-[#0F172A]">
                {meta.maxDcKw > 0 ? `${meta.maxDcKw} kW` : 'AC เท่านั้น'}
              </strong>
            </span>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span>
              ระบบขับเคลื่อน:{' '}
              <strong className="text-[#0F172A]">
                {meta.isAWD ? 'AWD / 4WD' : meta.isRWD ? 'ขับหลัง RWD' : 'ขับหน้า FWD'}
              </strong>
            </span>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span>
              เบาะเป่าลม:{' '}
              <strong className={meta.hasVentilatedSeats ? 'text-emerald-700' : 'text-slate-500'}>
                {meta.hasVentilatedSeats ? 'มี' : 'ไม่มี'}
              </strong>
            </span>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span>
              ถอยจอดอัตโนมัติ:{' '}
              <strong className={meta.hasAutoPark ? 'text-emerald-700' : 'text-slate-500'}>
                {meta.hasAutoPark ? 'มี' : 'ไม่มี'}
              </strong>
            </span>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Structured Specifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 divide-y md:divide-y-0 md:divide-x-0 xl:divide-x divide-slate-200 bg-white">
        {/* Column 1: Dimensions & Practicality */}
        <div className="p-4 sm:p-5 md:border-r md:border-b xl:border-b-0 border-slate-200">
          <h3 className="text-xs font-bold text-[#1E3A8A] pb-2 mb-2.5 border-b border-slate-100">
            1. มิติตัวถัง / ฐานล้อ / ใต้ท้อง / ที่นั่ง
          </h3>
          <dl className="space-y-2 text-xs leading-relaxed">
            <div>
              <dt className="text-slate-500 font-medium">กว้าง × ยาว × สูง</dt>
              <dd className="text-[#0F172A] font-medium tabular-nums">{car.dimensions.w_l_h}</dd>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <dt className="text-slate-500 font-medium">ฐานล้อ</dt>
                <dd className="text-[#0F172A] font-medium tabular-nums">{car.dimensions.wheelbase}</dd>
              </div>
              <div>
                <dt className="text-slate-500 font-medium">วงเลี้ยวแคบสุด</dt>
                <dd className="text-[#0F172A] font-medium tabular-nums">{car.dimensions.turningRadius}</dd>
              </div>
            </div>
            <div>
              <dt className="text-slate-500 font-medium">ระยะต่ำสุดใต้ท้อง</dt>
              <dd className="text-[#0F172A] tabular-nums">{car.dimensions.groundClearance}</dd>
            </div>
            <div>
              <dt className="text-slate-500 font-medium">จำนวนที่นั่ง</dt>
              <dd className="text-[#0F172A]">{car.dimensions.seating}</dd>
            </div>
          </dl>
        </div>

        {/* Column 2: Performance, Battery & Charging */}
        <div className="p-4 sm:p-5 md:border-b xl:border-b-0 border-slate-200">
          <h3 className="text-xs font-bold text-[#1E3A8A] pb-2 mb-2.5 border-b border-slate-100">
            2. สมรรถนะ / แบตเตอรี่ / ความเร็วชาร์จ
          </h3>
          <dl className="space-y-2 text-xs leading-relaxed">
            <div>
              <dt className="text-slate-500 font-medium">ขับเคลื่อน &amp; ช่วงล่าง</dt>
              <dd className="text-[#0F172A]">{car.powerAndBattery.drivetrain}</dd>
            </div>
            <div>
              <dt className="text-slate-500 font-medium">กำลัง / แรงบิด &amp; อัตราเร่ง</dt>
              <dd className="text-[#0F172A] font-medium tabular-nums">
                {car.powerAndBattery.powerTorque}
                <span className="block font-normal text-slate-600 mt-0.5">
                  {car.powerAndBattery.accelTopSpeed}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-slate-500 font-medium">แบตเตอรี่ &amp; ระยะวิ่งจริง</dt>
              <dd className="text-[#0F172A] tabular-nums">
                {car.powerAndBattery.battery}
                <span className="block text-[#1E3A8A] font-medium mt-0.5">
                  {car.powerAndBattery.realRange}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-slate-500 font-medium">ชาร์จ DC / AC / V2L</dt>
              <dd className="text-[#0F172A] tabular-nums">{car.powerAndBattery.charging}</dd>
            </div>
          </dl>
        </div>

        {/* Column 3: Cabin, Screen, CarPlay & Tech */}
        <div className="p-4 sm:p-5 md:border-r xl:border-r-0 border-slate-200">
          <h3 className="text-xs font-bold text-[#1E3A8A] pb-2 mb-2.5 border-b border-slate-100">
            3. จอ / CarPlay / เบาะ-พวงมาลัย / กล้อง
          </h3>
          <dl className="space-y-2 text-xs leading-relaxed">
            <div>
              <dt className="text-slate-500 font-medium">หน้าจอ &amp; การเชื่อมต่อ</dt>
              <dd className="text-[#0F172A]">{car.cabinAndTech.screens}</dd>
            </div>
            <div>
              <dt className="text-slate-500 font-medium">พวงมาลัย &amp; เบาะนั่ง</dt>
              <dd className="text-[#0F172A]">{car.cabinAndTech.seatsAndSteering}</dd>
            </div>
            <div>
              <dt className="text-slate-500 font-medium">ชาร์จไร้สาย &amp; ช่องเสียบไฟ</dt>
              <dd className="text-[#0F172A]">{car.cabinAndTech.chargingPorts}</dd>
            </div>
            <div>
              <dt className="text-slate-500 font-medium">กล้อง / ถอยจอดอัตโนมัติ / แอป</dt>
              <dd className="text-[#0F172A]">{car.cabinAndTech.cameraAndApp}</dd>
            </div>
          </dl>
        </div>

        {/* Column 4: Real-world User Pros & Cons */}
        <div className="p-4 sm:p-5 bg-[#F8FAFC]/60">
          <h3 className="text-xs font-bold text-[#1E3A8A] pb-2 mb-2.5 border-b border-slate-200/80">
            4. สรุปข้อดีและข้อเสียจริงจากผู้ใช้
          </h3>
          <div className="space-y-3 text-xs leading-relaxed">
            <div>
              <p className="font-semibold text-emerald-800 mb-1">ข้อดีเด่น</p>
              <ul className="space-y-1 text-[#0F172A]">
                {car.reviewsAndAudit.pros.slice(0, 2).map((pro, idx) => (
                  <li key={idx} className="flex gap-1.5">
                    <span className="text-emerald-700 font-bold shrink-0">+</span>
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-semibold text-red-700 mb-1">ข้อเสียจริงในไทย</p>
              <ul className="space-y-1 text-[#0F172A]">
                {car.reviewsAndAudit.consThai.slice(0, 2).map((con, idx) => (
                  <li key={idx} className="flex gap-1.5">
                    <span className="text-red-600 font-bold shrink-0">−</span>
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onOpenDetail(car, 0)}
              className="text-xs font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
            >
              อ่านรายละเอียดเบาะหลัง ท้ายรถ และรีวิวฉบับเต็ม →
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
