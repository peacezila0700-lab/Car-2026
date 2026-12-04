import { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import {
  ALL_EV_DATA,
  formatTHB,
  getEVComputedMeta,
  type EVModel,
} from '../data/evData';
import { SmartCarImage } from './SmartCarImage';

interface CompareViewProps {
  compareIds: string[];
  onSetCompareIds: (ids: string[]) => void;
  onOpenDetail: (car: EVModel, initialAngle?: number) => void;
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
    label: 'ชาร์จเร็ว DC 150kW+ & ขับหลัง',
    ids: ['xpeng-l03', 'deepal-s05-bev', 'leapmotor-b10', 'mg4-electric-my2026'],
  },
];

export function CompareView({
  compareIds,
  onSetCompareIds,
  onOpenDetail,
}: CompareViewProps) {
  const [photoAngle, setPhotoAngle] = useState<'front' | 'dashboard' | 'rearSeats' | 'trunkOpen'>('front');
  const [addModelId, setAddModelId] = useState('');

  const selectedCars = compareIds
    .map((id) => ALL_EV_DATA.find((c) => c.id === id))
    .filter((c): c is EVModel => Boolean(c));

  const availableToAdd = ALL_EV_DATA.filter((c) => !compareIds.includes(c.id));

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

  const angleTabs: { id: 'front' | 'dashboard' | 'rearSeats' | 'trunkOpen'; label: string }[] = [
    { id: 'front', label: 'ภายนอก (หน้า)' },
    { id: 'dashboard', label: 'ห้องโดยสาร' },
    { id: 'rearSeats', label: 'เบาะหลัง' },
    { id: 'trunkOpen', label: 'เปิดท้ายรถ' },
  ];

  const rows: {
    group: string;
    label: string;
    render: (car: EVModel) => React.ReactNode;
  }[] = [
    {
      group: 'ราคาและแหล่งผลิต',
      label: 'ราคาแยกทุกรุ่นย่อย (Motor Expo 2026)',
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
      group: 'ราคาและแหล่งผลิต',
      label: 'ประเภทตัวถัง & แหล่งผลิต',
      render: (car) => (
        <div>
          <p className="font-semibold text-[#0F172A]">{car.bodyType}</p>
          <p className="text-slate-600 mt-0.5">{car.origin}</p>
        </div>
      ),
    },
    {
      group: 'ราคาและแหล่งผลิต',
      label: 'ระดับความน่าเชื่อถือศูนย์บริการ',
      render: (car) => {
        const meta = getEVComputedMeta(car);
        const cls =
          meta.tierLevel === 'Tier 1'
            ? 'text-emerald-800'
            : meta.tierLevel === 'Tier 2'
              ? 'text-[#1E3A8A]'
              : 'text-amber-800';
        return <span className={`font-semibold ${cls}`}>{car.tier}</span>;
      },
    },
    {
      group: 'มิติตัวถังและพื้นที่',
      label: 'กว้าง × ยาว × สูง',
      render: (car) => <span className="tabular-nums">{car.dimensions.w_l_h}</span>,
    },
    {
      group: 'มิติตัวถังและพื้นที่',
      label: 'ระยะฐานล้อ / วงเลี้ยว',
      render: (car) => (
        <span className="tabular-nums">
          ฐานล้อ {car.dimensions.wheelbase} · วงเลี้ยว {car.dimensions.turningRadius}
        </span>
      ),
    },
    {
      group: 'มิติตัวถังและพื้นที่',
      label: 'ระยะต่ำสุดใต้ท้องรถ',
      render: (car) => <span className="tabular-nums">{car.dimensions.groundClearance}</span>,
    },
    {
      group: 'มิติตัวถังและพื้นที่',
      label: 'จำนวนที่นั่ง',
      render: (car) => car.dimensions.seating,
    },
    {
      group: 'สมรรถนะและแบตเตอรี่',
      label: 'ระบบขับเคลื่อน & ช่วงล่าง',
      render: (car) => car.powerAndBattery.drivetrain,
    },
    {
      group: 'สมรรถนะและแบตเตอรี่',
      label: 'พละกำลัง / แรงบิด',
      render: (car) => <span className="font-semibold tabular-nums">{car.powerAndBattery.powerTorque}</span>,
    },
    {
      group: 'สมรรถนะและแบตเตอรี่',
      label: 'อัตราเร่ง & ความเร็วสูงสุด',
      render: (car) => <span className="tabular-nums">{car.powerAndBattery.accelTopSpeed}</span>,
    },
    {
      group: 'สมรรถนะและแบตเตอรี่',
      label: 'ความจุแบตเตอรี่',
      render: (car) => <span className="tabular-nums">{car.powerAndBattery.battery}</span>,
    },
    {
      group: 'สมรรถนะและแบตเตอรี่',
      label: 'ระยะทางวิ่งใช้งานจริง',
      render: (car) => <span className="font-semibold text-[#1E3A8A] tabular-nums">{car.powerAndBattery.realRange}</span>,
    },
    {
      group: 'สมรรถนะและแบตเตอรี่',
      label: 'ความเร็วชาร์จ DC / AC / V2L',
      render: (car) => <span className="tabular-nums">{car.powerAndBattery.charging}</span>,
    },
    {
      group: 'เบาะหลัง ท้ายรถ และออปชัน',
      label: 'เบาะหลัง (พับเบาะ/สอดเท้า/แอร์หลัง)',
      render: (car) => car.rearAndCargo.rearSeats,
    },
    {
      group: 'เบาะหลัง ท้ายรถ และออปชัน',
      label: 'ความจุท้ายรถ',
      render: (car) => <span className="tabular-nums">{car.rearAndCargo.trunkCapacity}</span>,
    },
    {
      group: 'เบาะหลัง ท้ายรถ และออปชัน',
      label: 'ฝาท้ายไฟฟ้า / ฝากระโปรงหน้า / Frunk',
      render: (car) => car.rearAndCargo.tailgateAndHood,
    },
    {
      group: 'เบาะหลัง ท้ายรถ และออปชัน',
      label: 'จอกลาง & CarPlay / Android Auto',
      render: (car) => car.cabinAndTech.screens,
    },
    {
      group: 'เบาะหลัง ท้ายรถ และออปชัน',
      label: 'หลังคากระจก / ม่านไฟฟ้า / กระจกมองข้าง',
      render: (car) => car.cabinAndTech.roofAndMirrors,
    },
    {
      group: 'เบาะหลัง ท้ายรถ และออปชัน',
      label: 'พวงมาลัย / เบาะไฟฟ้า / เบาะเป่าลม',
      render: (car) => car.cabinAndTech.seatsAndSteering,
    },
    {
      group: 'เบาะหลัง ท้ายรถ และออปชัน',
      label: 'แท่นชาร์จไร้สาย & พอร์ต USB',
      render: (car) => car.cabinAndTech.chargingPorts,
    },
    {
      group: 'เบาะหลัง ท้ายรถ และออปชัน',
      label: 'กล้อง 360° / ถอยจอดอัตโนมัติ / แอป',
      render: (car) => car.cabinAndTech.cameraAndApp,
    },
    {
      group: 'รีวิวจากผู้ใช้จริง',
      label: 'ข้อดีจริง',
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
      group: 'รีวิวจากผู้ใช้จริง',
      label: 'ข้อเสียจริงในไทย',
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

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
              ตารางเปรียบเทียบสเปคชนกัน (สูงสุด 4 รุ่น)
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              เปรียบเทียบภาพถ่าย ราคาทุกรุ่นย่อย มิติตัวถัง ช่วงล่าง ความเร็วชาร์จ ออปชันเบาะหลัง และข้อเสียจริงแบบละเอียด
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {compareIds.length < 4 && (
              <div className="flex items-center gap-1.5">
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
              </div>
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

      {/* Empty state */}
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
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          {/* Angle switcher bar for comparison photos */}
          <div className="px-4 py-3 bg-[#F8FAFC] border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">สลับมุมภาพเปรียบเทียบทุกคันพร้อมกัน:</span>
            <div className="flex flex-wrap gap-1.5">
              {angleTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPhotoAngle(tab.id)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    photoAngle === tab.id
                      ? 'bg-[#1E3A8A] text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto portal-scroll">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 align-top">
                  <th className="w-[200px] min-w-[180px] p-4 bg-[#F8FAFC] text-xs font-bold text-slate-600 sticky left-0 z-10 border-r border-slate-200">
                    หัวข้อเปรียบเทียบ
                  </th>
                  {selectedCars.map((car, slotIdx) => {
                    const currentLabel = angleTabs.find((t) => t.id === photoAngle)?.label ?? 'มุมหน้า';
                    return (
                      <th
                        key={car.id}
                        className="p-4 bg-white border-r border-slate-200 last:border-r-0 min-w-[230px]"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <select
                              value={car.id}
                              onChange={(e) => handleReplace(slotIdx, e.target.value)}
                              aria-label={`เปลี่ยนรุ่นรถช่องที่ ${slotIdx + 1}`}
                              className="flex-1 min-w-0 h-8 px-2 text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 rounded-md focus:outline-none focus:border-[#1E3A8A] cursor-pointer"
                            >
                              {ALL_EV_DATA.map((opt) => {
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
                            onClick={() => onOpenDetail(car, photoAngle === 'front' ? 0 : photoAngle === 'dashboard' ? 2 : photoAngle === 'rearSeats' ? 3 : 4)}
                            className="block w-full rounded-lg overflow-hidden border border-slate-200 cursor-pointer group"
                          >
                            <SmartCarImage
                              src={car.images[photoAngle]}
                              alt={`${car.name} — ${currentLabel}`}
                              brand={car.brand}
                              modelName={car.name}
                              angleLabel={currentLabel}
                              className="aspect-[16/10]"
                              imgClassName="object-cover group-hover:scale-[1.03]"
                            />
                          </button>

                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-slate-500">{car.brand}</span>
                            <button
                              type="button"
                              onClick={() => onOpenDetail(car, 0)}
                              className="text-[11px] font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
                            >
                              ดูรายละเอียด 5 มุม →
                            </button>
                          </div>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200 text-xs leading-relaxed">
                {rows.map((row, idx) => {
                  const showGroupHeader = idx === 0 || rows[idx - 1].group !== row.group;
                  return (
                    <tr key={row.label} className="align-top hover:bg-slate-50/70 transition-colors">
                      <th
                        scope="row"
                        className="p-3.5 bg-[#F8FAFC] font-semibold text-slate-700 sticky left-0 z-10 border-r border-slate-200"
                      >
                        {showGroupHeader && (
                          <span className="block text-[10px] font-bold text-[#1E3A8A] mb-1">
                            {row.group}
                          </span>
                        )}
                        {row.label}
                      </th>
                      {selectedCars.map((car) => (
                        <td
                          key={car.id}
                          className="p-3.5 text-[#0F172A] border-r border-slate-200 last:border-r-0"
                        >
                          {row.render(car)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
