import React, { useState, useMemo } from 'react';
import { formatTHB, getEVComputedMeta } from '../data/evData';
import { type EnrichedEVModel } from '../data/evEnrichment';
import { parseEVMetrics } from '../data/evMetrics';
import {
  ChevronDown,
  ChevronUp,
  ArrowRight,
  GitCompareArrows,
  RotateCcw,
  Sliders,
} from 'lucide-react';

interface EVMatchmakerQuizProps {
  models: EnrichedEVModel[];
  onOpenDetail: (car: EnrichedEVModel) => void;
  onCompareMatched: (ids: string[]) => void;
}

type BudgetTier = '550k' | '850k' | '1300k' | '2000k';
type HomeChargerSituation = 'home_tou' | 'home_normal' | 'condo_dc';
type PassengerNeed = 'solo_couple' | 'tall_passengers' | 'family_cargo';
type SunroofPreference = 'solid_or_electric_shade' | 'must_have_electric_shade' | 'any';
type TripPattern = 'city_daily' | 'occasional_upcountry' | 'frequent_highway';

export const EVMatchmakerQuiz: React.FC<EVMatchmakerQuizProps> = ({
  models,
  onOpenDetail,
  onCompareMatched,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [budget, setBudget] = useState<BudgetTier>('850k');
  const [chargerSit, setChargerSit] = useState<HomeChargerSituation>('home_tou');
  const [passenger, setPassenger] = useState<PassengerNeed>('tall_passengers');
  const [sunroofPref, setSunroofPref] = useState<SunroofPreference>('solid_or_electric_shade');
  const [tripPattern, setTripPattern] = useState<TripPattern>('occasional_upcountry');

  const recommendations = useMemo(() => {
    const maxBudgetMap: Record<BudgetTier, number> = {
      '550k': 560000,
      '850k': 880000,
      '1300k': 1350000,
      '2000k': 2000000,
    };
    const maxBudget = maxBudgetMap[budget];

    const scored = models
      .filter((car) => getEVComputedMeta(car).minPromoPrice <= maxBudget)
      .map((car) => {
        const meta = getEVComputedMeta(car);
        const metrics = parseEVMetrics(car);
        const hc = car.deep30Audit.homeCharging;
        const sim = car.deep30Audit.simMetrics;

        let score = 62;
        const reasons: string[] = [];

        if (meta.maxDiscount >= 100000) {
          score += 8;
          reasons.push(`โปรลดคุ้มค่า -${(meta.maxDiscount / 1000).toFixed(0)}k บ.`);
        }

        if (chargerSit === 'home_tou' || chargerSit === 'home_normal') {
          if (hc.isWallboxIncludedFree) {
            score += 12;
            reasons.push('แถมฟรีตู้ไฟชาร์จบ้าน (Wallbox) พร้อมติดตั้ง');
          }
          if (hc.carMaxAcKw >= 6.6) {
            score += 6;
          }
        } else if (chargerSit === 'condo_dc') {
          if (meta.maxDcKw >= 120) {
            score += 15;
            reasons.push(
              `ชาร์จเร็วตู้ DC ไว ${meta.maxDcKw} kW (${metrics.dc30to80Min ?? 25} นาที 30–80%)`
            );
          } else if (meta.maxDcKw >= 80) {
            score += 8;
          } else {
            score -= 10;
          }
        }

        if (passenger === 'solo_couple') {
          if (sim.uTurnRoadWidthNeededM <= 10.2) {
            score += 12;
            reasons.push(
              `คล่องตัวในเมือง กลับรถ 2 เลนพ้น (วงเลี้ยว ${metrics.turningRadiusM ?? 5.0} ม.)`
            );
          }
        } else if (passenger === 'tall_passengers') {
          if ((metrics.heightMm ?? 1550) >= 1610) {
            score += 14;
            reasons.push('คนสูง 180–185 ซม. นั่งหลังสบาย หัวไม่ติดเพดาน');
          } else if ((metrics.heightMm ?? 1550) >= 1530) {
            score += 6;
          } else {
            score -= 12;
          }
        } else if (passenger === 'family_cargo') {
          if ((metrics.trunkLiters ?? 350) >= 420 && (metrics.groundClearanceMm ?? 150) >= 160) {
            score += 15;
            reasons.push(
              `ท้ายกว้าง ${metrics.trunkLiters} ลิตร ใส่กระเป๋า 28" (${sim.fits28InchSuitcases} ใบ) + รถเข็นเด็กสบาย`
            );
          } else if ((metrics.trunkLiters ?? 350) >= 350) {
            score += 7;
          }
        }

        const sunText = car.practicalAudit.sunroofAndShadeDetail;
        if (sunroofPref === 'solid_or_electric_shade') {
          if (sunText.includes('ม่านบังแดดไฟฟ้า') || sunText.includes('หลังคาเหล็กทึบ')) {
            score += 10;
            reasons.push(
              sunText.includes('ม่านบังแดดไฟฟ้า')
                ? 'มีม่านบังแดดหลังคาไฟฟ้าปิดทึบกันแดดไทย'
                : 'หลังคาเหล็กทึบกันความร้อนดีเยี่ยม 100%'
            );
          } else if (sunText.includes('ไม่มีม่าน')) {
            score -= 14;
          }
        } else if (sunroofPref === 'must_have_electric_shade') {
          if (sunText.includes('ม่านบังแดดไฟฟ้า')) {
            score += 15;
            reasons.push('หลังคากระจกพร้อมม่านบังแดดไฟฟ้าในตัว');
          } else {
            score -= 10;
          }
        }

        if (tripPattern === 'city_daily') {
          if (hc.costPerKmTouBaht <= 0.56) {
            score += 10;
            reasons.push(`ประหยัดไฟมาก ตก กม. ละ ${hc.costPerKmTouBaht.toFixed(2)} บ. (TOU)`);
          }
        } else if (tripPattern === 'occasional_upcountry') {
          if (meta.maxRealRangeKm >= 340 && meta.maxDcKw >= 70) {
            score += 12;
            reasons.push(`วิ่งจริง ~${meta.maxRealRangeKm} กม./ชาร์จ ออกต่างจังหวัดมั่นใจ`);
          } else if (meta.maxRealRangeKm < 260) {
            score -= 15;
          }
        } else if (tripPattern === 'frequent_highway') {
          if (meta.maxRealRangeKm >= 400 && meta.maxDcKw >= 100) {
            score += 18;
            reasons.push(`วิ่งไกลจริง ~${meta.maxRealRangeKm} กม. + DC ${meta.maxDcKw} kW`);
          } else if (meta.maxRealRangeKm < 350) {
            score -= 18;
          }
        }

        const clampedScore = Math.min(99, Math.max(55, score));
        return {
          car,
          meta,
          score: clampedScore,
          reasons: reasons.slice(0, 3),
        };
      })
      .sort((a, b) => b.score - a.score || a.meta.minPromoPrice - b.meta.minPromoPrice);

    return scored.slice(0, 4);
  }, [models, budget, chargerSit, passenger, sunroofPref, tripPattern]);

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden">
      {/* Quiet, Calm Single-Line Banner */}
      <div className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Sliders className="w-4 h-4 text-[#1E3A8A] shrink-0" />
          <div>
            <h2 className="text-sm sm:text-[15px] font-bold text-[#0F172A]">
              ยังไม่แน่ใจว่าเลือกรุ่นไหนดี? ให้ระบบช่วยคัดรถ EV 4 รุ่นที่ตรงกับไลฟ์สไตล์จริงของคุณ
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`px-4 py-2 rounded-xl text-[13px] font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            isOpen
              ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              : 'bg-[#1E3A8A] text-white hover:bg-[#172E6E]'
          }`}
        >
          {isOpen ? (
            <>
              <span>ซ่อนตัวช่วยคัดเลือกรถ</span>
              <ChevronUp className="w-4 h-4" />
            </>
          ) : (
            <>
              <span>เปิดระบบช่วยเลือกรถ EV (5 ข้อ)</span>
              <ChevronDown className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {isOpen && (
        <div className="p-5 sm:p-6 border-t border-slate-200 bg-slate-50/60 space-y-6">
          {/* 5 Questions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Q1: Budget */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5">
              <p className="text-[13px] font-bold text-slate-900">1. งบประมาณสูงสุด</p>
              <div className="space-y-1.5">
                {[
                  { id: '550k', label: 'ไม่เกิน 5.6 แสน' },
                  { id: '850k', label: 'ไม่เกิน 8.8 แสน (ยอดนิยม)' },
                  { id: '1300k', label: 'ไม่เกิน 1.35 ล้าน' },
                  { id: '2000k', label: 'ไม่เกิน 2.0 ล้าน (ทุกรุ่น)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setBudget(opt.id as BudgetTier)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                      budget === opt.id
                        ? 'bg-[#1E3A8A] text-white font-semibold'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Q2: Charging */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5">
              <p className="text-[13px] font-bold text-slate-900">2. ที่จอด &amp; ตู้ไฟชาร์จบ้าน</p>
              <div className="space-y-1.5">
                {[
                  { id: 'home_tou', label: 'บ้านเดี่ยว/ทาวน์โฮม (มิเตอร์ TOU)' },
                  { id: 'home_normal', label: 'ชาร์จบ้าน (เน้นแถมฟรีตู้ไฟชาร์จบ้าน)' },
                  { id: 'condo_dc', label: 'อยู่คอนโด (พึ่งตู้ชาร์จเร็ว DC นอกบ้าน)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChargerSit(opt.id as HomeChargerSituation)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                      chargerSit === opt.id
                        ? 'bg-[#1E3A8A] text-white font-semibold'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Q3: Passengers */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5">
              <p className="text-[13px] font-bold text-slate-900">3. คนนั่ง &amp; การขนของ</p>
              <div className="space-y-1.5">
                {[
                  { id: 'solo_couple', label: 'ขับ 1–2 คน เน้นคล่องตัว' },
                  { id: 'tall_passengers', label: 'มีคนสูง 175–185 ซม. นั่งหลัง' },
                  { id: 'family_cargo', label: 'ครอบครัวใหญ่ ขนกระเป๋า 28"+รถเข็น' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPassenger(opt.id as PassengerNeed)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                      passenger === opt.id
                        ? 'bg-[#1E3A8A] text-white font-semibold'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Q4: Sunroof */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5">
              <p className="text-[13px] font-bold text-slate-900">4. หลังคา &amp; แดดเมืองไทย</p>
              <div className="space-y-1.5">
                {[
                  { id: 'solid_or_electric_shade', label: 'ต้องไม่ร้อนหัว (หลังคาทึบ/มีม่าน)' },
                  { id: 'must_have_electric_shade', label: 'ต้องการหลังคากระจก+ม่านไฟฟ้า' },
                  { id: 'any', label: 'ไม่ซีเรียสเรื่องม่านหลังคา' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSunroofPref(opt.id as SunroofPreference)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                      sunroofPref === opt.id
                        ? 'bg-[#1E3A8A] text-white font-semibold'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Q5: Trips */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5">
              <p className="text-[13px] font-bold text-slate-900">5. การเดินทางไกล</p>
              <div className="space-y-1.5">
                {[
                  { id: 'city_daily', label: 'ขับในเมืองเป็นหลัก เน้นประหยัด' },
                  { id: 'occasional_upcountry', label: 'ออกต่างจังหวัดเดือนละ 1–2 ครั้ง' },
                  { id: 'frequent_highway', label: 'วิ่งทางไกลบ่อย (400+ กม./ชาร์จ)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTripPattern(opt.id as TripPattern)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                      tripPattern === opt.id
                        ? 'bg-[#1E3A8A] text-white font-semibold'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Recommendations Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-sm font-bold text-slate-900">
              รุ่นที่ตรงกับโจทย์ของคุณมากที่สุด ({recommendations.length} อันดับแรก)
            </p>
            <div className="flex items-center gap-2.5">
              {recommendations.length >= 2 && (
                <button
                  type="button"
                  onClick={() => onCompareMatched(recommendations.map((r) => r.car.id))}
                  className="px-4 py-2 rounded-xl bg-[#1E3A8A] hover:bg-[#172E6E] text-white text-[13px] font-semibold flex items-center gap-2 cursor-pointer"
                >
                  <GitCompareArrows className="w-4 h-4" />
                  <span>เปิดตารางเทียบทั้ง {recommendations.length} รุ่นนี้</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setBudget('850k');
                  setChargerSit('home_tou');
                  setPassenger('tall_passengers');
                  setSunroofPref('solid_or_electric_shade');
                  setTripPattern('occasional_upcountry');
                }}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 text-[13px] font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>ค่าเริ่มต้น</span>
              </button>
            </div>
          </div>

          {/* Matched Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recommendations.map(({ car, meta, score, reasons }, idx) => {
              const hc = car.deep30Audit.homeCharging;
              return (
                <div
                  key={car.id}
                  className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                      <span className="font-bold text-[#1E3A8A]">อันดับ {idx + 1}</span>
                      <span className="font-bold text-emerald-700">ตรงโจทย์ {score}%</span>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">
                        {car.brand} · {car.bodyType}
                      </p>
                      <h4 className="text-base font-extrabold text-slate-900 mt-0.5">{car.name}</h4>
                      <p className="text-base font-extrabold text-[#D97706] tabular-nums mt-0.5">
                        เริ่ม {formatTHB(meta.minPromoPrice)}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 text-[13px] text-slate-700 space-y-1 tabular-nums">
                      <p>
                        <strong className="text-slate-900">ตู้ไฟชาร์จบ้าน:</strong>{' '}
                        {hc.isWallboxIncludedFree ? 'แถมฟรี 7kW' : 'ซื้อแยก'} (รับ AC {hc.carMaxAcKw} kW)
                      </p>
                      <p>
                        <strong className="text-slate-900">ค่าไฟชาร์จ 20–80%:</strong> ~{hc.cost20To80TouBaht} บ./ครั้ง (TOU)
                      </p>
                    </div>

                    <ul className="pt-2 border-t border-slate-100 space-y-1 text-[13px] text-slate-600">
                      {reasons.map((r, rIdx) => (
                        <li key={rIdx}>• {r}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenDetail(car)}
                    className="w-full py-2 px-3 rounded-lg bg-slate-100 hover:bg-[#1E3A8A] text-slate-900 hover:text-white text-[13px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>ดูสเปคเต็ม</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
