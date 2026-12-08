import { ArrowRight, Check, GitCompareArrows } from 'lucide-react';
import { formatTHB, getEVComputedMeta, type TierLevel } from '../data/evData';
import {
  getShortGroundClearance,
  getShortRealRange,
  type EnrichedEVModel,
} from '../data/evEnrichment';
import { parseEVMetrics } from '../data/evMetrics';
import { getChargingSummary, getConciseEVSummary } from '../utils/evSummary';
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

function getTierShort(tierLevel: TierLevel): { textClass: string; label: string } {
  switch (tierLevel) {
    case 'Tier 1':
      return { textClass: 'text-emerald-700', label: 'ศูนย์ Tier 1' };
    case 'Tier 2':
      return { textClass: 'text-slate-600', label: 'ศูนย์ Tier 2' };
    case 'Tier 3':
      return { textClass: 'text-amber-700', label: 'ศูนย์ Tier 3' };
    case 'High Risk':
      return { textClass: 'text-red-700', label: 'ระวังศูนย์/อะไหล่' };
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
  const meta = getEVComputedMeta(car);
  const metrics = parseEVMetrics(car);
  const tierInfo = getTierShort(meta.tierLevel);
  const summary = getConciseEVSummary(car);
  const charging = getChargingSummary(car);

  const cheapestTrim = car.trims.reduce((min, cur) =>
    cur.promoPrice < min.promoPrice ? cur : min
  );
  const driveTag = meta.isAWD ? 'AWD' : meta.isRWD ? 'RWD' : 'FWD';

  return (
    <article className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
      {/* Clean Photo with Subtle Left/Right 9-Angle Arrows */}
      <CarAngleCarousel
        car={car}
        hideAngleBar={true}
        onOpenLightbox={(angleIdx) => onOpenLightbox(car, angleIdx)}
        priority={priority}
      />

      {/* Clean Scannable Card Body — Performance, Dimensions & Charging Time/Cost */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3.5">
          {/* 1. Quiet Metadata + Title + Price */}
          <div>
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1">
              <span className="truncate">
                <strong className="text-[#1E3A8A] font-bold">{car.brand}</strong> · {car.bodyType}
              </span>
              <span className={`font-semibold shrink-0 ${tierInfo.textClass}`}>
                {tierInfo.label}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenDetail(car)}
              className="text-left group cursor-pointer block w-full focus-visible:outline-2 focus-visible:outline-[#1E3A8A] rounded"
            >
              <h2 className="text-lg font-extrabold tracking-tight text-[#0F172A] group-hover:text-[#1E3A8A] transition-colors truncate">
                {car.name}
              </h2>
            </button>

            <div className="flex items-baseline gap-2 mt-1 tabular-nums">
              <span className="text-xl font-extrabold text-[#D97706]">
                {formatTHB(cheapestTrim.promoPrice)}
              </span>
              {car.trims.length > 1 && (
                <span className="text-xs text-slate-500">({car.trims.length} รุ่นย่อย)</span>
              )}
            </div>
          </div>

          {/* 2. Performance, Size & Charging Time/Cost 6-Stat Grid */}
          <div className="grid grid-cols-3 gap-x-2 gap-y-3 py-3 border-y border-slate-100 tabular-nums">
            <div>
              <span className="block text-[11px] text-slate-500">ระยะวิ่งจริง / แบต</span>
              <span className="block text-[13.5px] font-extrabold text-[#0F172A]">
                {getShortRealRange(car)}
              </span>
              <span className="block text-[11px] text-slate-500 truncate">
                {metrics.batteryKwh} kWh
              </span>
            </div>

            <div className="border-x border-slate-100 px-2">
              <span className="block text-[11px] text-slate-500">ชาร์จข้างนอก DC</span>
              <span className="block text-[13.5px] font-extrabold text-[#1E3A8A]">
                {charging.supportsDc ? `${charging.dcPeakKw} kW` : 'AC เท่านั้น'}
              </span>
              <span className="block text-[11px] text-slate-600 truncate" title={charging.dcTimeText}>
                {charging.supportsDc ? charging.dcTimeText : 'ไม่รองรับ DC'}
              </span>
            </div>

            <div>
              <span className="block text-[11px] text-slate-500">กำลัง / 0–100</span>
              <span className="block text-[13.5px] font-extrabold text-[#0F172A]">
                {meta.maxHorsepower} แรงม้า
              </span>
              <span className="block text-[11px] text-slate-500 truncate">
                {driveTag} · {summary.accelShort}
              </span>
            </div>

            <div>
              <span className="block text-[11px] text-slate-500">ขนาด / ใต้ท้อง</span>
              <span className="block text-[13.5px] font-bold text-[#0F172A]">
                ยาว {(metrics.lengthMm / 1000).toFixed(2)} ม.
              </span>
              <span className="block text-[11px] text-slate-500 truncate">
                ใต้ท้อง {getShortGroundClearance(car)}
              </span>
            </div>

            <div className="border-x border-slate-100 px-2">
              <span className="block text-[11px] text-slate-500">ชาร์จบ้าน AC</span>
              <span className="block text-[13.5px] font-bold text-[#0F172A]">
                ~{charging.home20To80Minutes} น.
              </span>
              <span className="block text-[11px] text-slate-500 truncate">
                {charging.homeAcKw} kW (20–80%)
              </span>
            </div>

            <div>
              <span className="block text-[11px] text-slate-500">ค่าไฟต่อครั้ง</span>
              <span className="block text-[13.5px] font-bold text-emerald-700">
                บ้าน ~{charging.homeTou20To80Baht} บ.
              </span>
              <span className="block text-[11px] text-slate-500 truncate">
                {charging.supportsDc ? `DC ~${charging.dcCost20To80Baht} บ.` : `เต็ม ~${charging.homeTouFullBaht} บ.`}
              </span>
            </div>
          </div>

          {/* 3. Crisp 2-Line Human Verdict */}
          <div className="space-y-1.5 text-[13px] leading-snug">
            <p className="text-slate-700 truncate" title={summary.shortPro}>
              <span className="font-bold text-emerald-700">ข้อดี: </span>
              {summary.shortPro}
            </p>
            <p className="text-slate-600 truncate" title={summary.shortCon}>
              <span className="font-bold text-amber-700">ข้อเสีย: </span>
              {summary.shortCon}
            </p>
          </div>
        </div>

        {/* 4. Clean 2-Button Footer */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => onToggleCompare(car.id)}
            disabled={!isCompared && !canAddCompare}
            className={`h-9 px-3 inline-flex items-center gap-1.5 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              isCompared
                ? 'bg-[#1E3A8A]/10 text-[#1E3A8A] border-[#1E3A8A]'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:text-[#0F172A]'
            }`}
          >
            {isCompared ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>เลือกแล้ว</span>
              </>
            ) : (
              <>
                <GitCompareArrows className="w-3.5 h-3.5" />
                <span>เทียบ</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenDetail(car)}
            className="h-9 flex-1 px-4 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>ดูสเปค &amp; ผังห้องโดยสาร</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
