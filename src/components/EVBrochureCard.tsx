import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  GitCompareArrows,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { formatTHB, getEVComputedMeta, type TierLevel } from '../data/evData';
import {
  getShortGroundClearance,
  getShortRealRange,
  type EnrichedEVModel,
} from '../data/evEnrichment';
import { CarAngleCarousel } from './CarAngleCarousel';

interface EVBrochureCardProps {
  car: EnrichedEVModel;
  isCompared: boolean;
  canAddCompare: boolean;
  onToggleCompare: (id: string) => void;
  onOpenDetail: (car: EnrichedEVModel) => void;
  onOpenLightbox: (car: EnrichedEVModel, angleIndex: number) => void;
  priority?: boolean;
}

function getTierBadgeStyle(tierLevel: TierLevel): {
  textClass: string;
  label: string;
  isRisky: boolean;
} {
  switch (tierLevel) {
    case 'Tier 1':
      return { textClass: 'text-emerald-800', label: 'ศูนย์ Tier 1', isRisky: false };
    case 'Tier 2':
      return { textClass: 'text-[#1E3A8A]', label: 'ศูนย์ Tier 2', isRisky: false };
    case 'Tier 3':
      return { textClass: 'text-amber-800', label: 'ศูนย์ Tier 3', isRisky: true };
    case 'High Risk':
      return { textClass: 'text-red-700', label: 'High Risk ศูนย์/อะไหล่', isRisky: true };
  }
}

export function EVBrochureCard({
  car,
  isCompared,
  canAddCompare,
  onToggleCompare,
  onOpenDetail,
  onOpenLightbox,
  priority = false,
}: EVBrochureCardProps) {
  const [trimsExpanded, setTrimsExpanded] = useState(false);

  const meta = getEVComputedMeta(car);
  const tierInfo = getTierBadgeStyle(meta.tierLevel);

  const cheapestTrim = car.trims.reduce((min, cur) =>
    cur.promoPrice < min.promoPrice ? cur : min
  );
  const maxDiscount = meta.maxDiscount;

  return (
    <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-md">
      {/* Direct 5-Angle Swipeable Photo Carousel */}
      <CarAngleCarousel
        car={car}
        onOpenLightbox={(angleIdx) => onOpenLightbox(car, angleIdx)}
        priority={priority}
      />

      {/* Scannable Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3.5">
          {/* Unboxed Metadata Line: Brand · Body · Origin · Service Tier */}
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
            <div className="flex flex-wrap items-center gap-x-1.5 text-slate-500">
              <span className="font-bold text-[#1E3A8A]">{car.brand}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-slate-700">{car.bodyType}</span>
              <span aria-hidden="true">·</span>
              <span>{meta.originLabel}</span>
            </div>

            <div className={`inline-flex items-center gap-1 font-bold ${tierInfo.textClass}`}>
              {tierInfo.isRisky ? (
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{tierInfo.label}</span>
            </div>
          </div>

          {/* Model Name + Starting Promo Price */}
          <div className="flex items-start justify-between gap-3">
            <button
              type="button"
              onClick={() => onOpenDetail(car)}
              className="text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E3A8A] rounded"
            >
              <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0F172A] group-hover:text-[#1E3A8A] transition-colors leading-snug">
                {car.name}
              </h2>
            </button>

            <div className="text-right shrink-0 tabular-nums">
              <p className="text-[11px] font-medium text-slate-500">
                {car.trims.length > 1 ? 'เริ่มต้นโปร 2026' : 'ราคาโปร 2026'}
              </p>
              <p className="text-lg sm:text-xl font-extrabold text-[#D97706] leading-tight whitespace-nowrap">
                {formatTHB(cheapestTrim.promoPrice)}
              </p>
              {maxDiscount > 0 && (
                <p className="text-[11px] font-semibold text-[#D97706]">
                  ลดสูงสุด {new Intl.NumberFormat('th-TH').format(maxDiscount)} บ.
                </p>
              )}
            </div>
          </div>

          {/* High Risk / Critical Warning Callout (No thick left border — subtle all-around border) */}
          {car.riskWarning && (
            <div className="p-2.5 rounded-lg bg-red-50/80 border border-red-200 text-xs text-red-900 flex items-start gap-2 leading-relaxed">
              <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
              <span>{car.riskWarning}</span>
            </div>
          )}

          {/* 4-Metric Key Spec Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-3 border-y border-slate-100 text-xs tabular-nums">
            <div>
              <span className="block text-[11px] text-slate-500">วิ่งจริงราว</span>
              <span className="font-bold text-[#0F172A]">{getShortRealRange(car)}</span>
            </div>
            <div>
              <span className="block text-[11px] text-slate-500">ชาร์จ DC สูงสุด</span>
              <span className={`font-bold ${meta.maxDcKw >= 100 ? 'text-[#1E3A8A]' : 'text-[#0F172A]'}`}>
                {meta.maxDcKw > 0 ? `${meta.maxDcKw} kW` : 'AC เท่านั้น'}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-slate-500">ขับเคลื่อน / กำลัง</span>
              <span className="font-bold text-[#0F172A]">
                {meta.isAWD ? 'AWD' : meta.isRWD ? 'RWD' : 'FWD'}{' '}
                {meta.maxHorsepower > 0 ? `· ${meta.maxHorsepower} hp` : ''}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-slate-500">ใต้ท้องรถ</span>
              <span className="font-bold text-[#0F172A]">{getShortGroundClearance(car)}</span>
            </div>
          </div>

          {/* Standout Highlights (Unboxed concise inline items) */}
          <div className="space-y-2 text-xs leading-relaxed">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-700">
              <span className="font-bold text-[#1E3A8A]">จุดเด่น:</span>
              {car.highlights.map((hl, idx) => (
                <span key={idx} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <span aria-hidden="true" className="text-slate-300">·</span>}
                  <span className="font-medium text-[#0F172A]">{hl}</span>
                </span>
              ))}
            </div>

            {/* Concise Honest Pros & Cons Teaser */}
            <div className="grid grid-cols-1 gap-1.5 pt-1">
              <p className="flex gap-1.5 text-slate-700">
                <span className="font-bold text-emerald-700 shrink-0">+</span>
                <span className="line-clamp-2">{car.reviewsAndAudit.pros[0]}</span>
              </p>
              <p className="flex gap-1.5 text-slate-700">
                <span className="font-bold text-red-600 shrink-0">−</span>
                <span className="line-clamp-2">{car.reviewsAndAudit.consThai[0]}</span>
              </p>
            </div>
          </div>

          {/* Compact Expandable Sub-models Price List */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setTrimsExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#1E3A8A] transition-colors cursor-pointer"
            >
              <span>
                {trimsExpanded
                  ? 'ซ่อนรายละเอียดราคาแต่ละรุ่นย่อย'
                  : `ดูราคาครบทั้ง ${car.trims.length} รุ่นย่อย`}
              </span>
              {trimsExpanded ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            {trimsExpanded && (
              <div className="mt-2 pt-2 border-t border-slate-100 divide-y divide-slate-100 text-xs">
                {car.trims.map((trim) => {
                  const discount = Math.max(0, trim.listPrice - trim.promoPrice);
                  return (
                    <div key={trim.name} className="py-2 flex items-baseline justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-bold text-[#0F172A]">{trim.name}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{trim.note}</p>
                      </div>
                      <div className="text-right shrink-0 tabular-nums">
                        <p className="font-bold text-[#D97706] whitespace-nowrap">
                          {formatTHB(trim.promoPrice)}
                        </p>
                        {discount > 0 && (
                          <p className="text-[11px] text-slate-400 line-through whitespace-nowrap">
                            {formatTHB(trim.listPrice)}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Clean Action Footer */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2.5">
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
            onClick={() => onOpenDetail(car)}
            className="h-9 px-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>ดูสเปคเต็ม &amp; รีวิวเจาะลึก</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
