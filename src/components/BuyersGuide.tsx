import { useEffect, useState } from 'react';
import { Calculator, CheckSquare, Compass, RotateCcw, Shield, Square } from 'lucide-react';
import { formatTHB, getEVComputedMeta } from '../data/evData';
import { FULL_EV_CATALOG } from '../data/evEnrichment';
import { TripChargingSimulator } from './TripChargingSimulator';

const OIC_DEPRECIATION_TABLE = [
  {
    year: 'ปีที่ 1 (ไม่เกิน 1 ปี)',
    payoutRate: '100%',
    deduction: '0%',
    ownerPayExample: '0 บาท',
    note: 'คุ้มครองเต็ม 100% ตามมูลค่าแบตเตอรี่ใหม่ (อ้างอิงเกณฑ์กรมธรรม์ EV คปภ. 2569)',
  },
  {
    year: 'ปีที่ 2 (เกิน 1 – 2 ปี)',
    payoutRate: '90%',
    deduction: '10%',
    ownerPayExample: '35,000 บาท',
    note: 'ผู้เอาประกันร่วมรับผิดชอบส่วนต่างค่าเสื่อมแบตเตอรี่ 10%',
  },
  {
    year: 'ปีที่ 3 (เกิน 2 – 3 ปี)',
    payoutRate: '80%',
    deduction: '20%',
    ownerPayExample: '70,000 บาท',
    note: 'ควรตรวจสอบวงเงินคุ้มครองชุดแบตเตอรี่ในหน้าตารางกรมธรรม์ทุกปี',
  },
  {
    year: 'ปีที่ 4 (เกิน 3 – 4 ปี)',
    payoutRate: '70%',
    deduction: '30%',
    ownerPayExample: '105,000 บาท',
    note: 'หากเสียหายเฉพาะโมดูล/เคส และศูนย์ซ่อมเปลี่ยนเฉพาะชิ้นได้ ค่าใช้จ่ายจะต่ำกว่าเปลี่ยนทั้งก้อนมาก',
  },
  {
    year: 'ปีที่ 5 (เกิน 4 – 5 ปี)',
    payoutRate: '60%',
    deduction: '40%',
    ownerPayExample: '140,000 บาท',
    note: 'เกณฑ์หักค่าเสื่อมปีละ 10% เมื่อต้องเปลี่ยนแบตเตอรี่ทั้งชุดจากอุบัติเหตุ',
  },
  {
    year: 'ปีที่ 6 เป็นต้นไป (เกิน 5 ปี)',
    payoutRate: '50%',
    deduction: '50%',
    ownerPayExample: '175,000 บาท',
    note: 'เพดานชดเชยขั้นต่ำตามเกณฑ์มาตรฐานไม่น้อยกว่า 50% ของราคาแบตเตอรี่ใหม่',
  },
];

const PRE_BOOKING_CHECKLIST = [
  {
    id: 1,
    title: 'เช็กความพร้อมจุดติดตั้งตู้ไฟชาร์จบ้าน (Wallbox) และมิเตอร์ไฟ TOU',
    detail:
      'บ้านควรมีมิเตอร์ขนาด 15(45)A หรือ 30(100)A (3 เฟสยิ่งดี) และเดินสายเมนแยกพร้อมเบรกเกอร์กันดูด Type B/A ตามมาตรฐานการไฟฟ้า การชาร์จบ้านช่วง Off-Peak (22:00–09:00 น. และเสาร์-อาทิตย์) ลดค่าไฟเหลือ ~2.63 บาท/หน่วย',
  },
  {
    id: 2,
    title: 'ตรวจเช็กของแถมแคมเปญ Motor Expo 2026 ว่าแถมตู้ไฟชาร์จบ้าน (Wallbox) หรือไม่',
    detail:
      'รถบางรุ่นย่อยที่หั่นราคาโปรแรง (เช่น MG URBAN Standard หรือ MG4 X Long Range บางแคมเปญ) ตัดของแถม Wallbox ออก ต้องบวกงบซื้อเครื่องและค่าเดินสายไฟเพิ่มอีก 15,000–30,000 บาท',
  },
  {
    id: 3,
    title: 'เช็กค่าเบี้ยประกันภัยชั้น 1 ปีที่ 2 และเงื่อนไขระบุชื่อผู้ขับขี่ (เกณฑ์ คปภ. 2569)',
    detail:
      'ประกัน EV ปีแรกมักแถมมากับรถ แต่ปีที่ 2 เบี้ยเฉลี่ยอยู่ที่ 20,000–32,000 บาท และต้องระบุชื่อผู้ขับขี่ตามหลักเกณฑ์ใหม่เพื่อรับส่วนลดประวัติดีและหลีกเลี่ยงค่าเสียหายส่วนแรก',
  },
  {
    id: 4,
    title: 'สำรวจระยะห่างศูนย์บริการใกล้บ้านและเช็กสต็อกอะไหล่ตัวถัง',
    detail:
      'หากอยู่ต่างจังหวัดนอกหัวเมืองใหญ่ แนะนำเน้นแบรนด์ Tier 1 ที่มีโรงงานประกอบไทย (CKD) เพื่อลดความเสี่ยงการรออะไหล่ตัวถัง 1–3 เดือนกรณีเกิดอุบัติเหตุ',
  },
  {
    id: 5,
    title: 'ทดลองขับจริงผ่านลูกระนาด คอสะพาน และลองนั่งเบาะหลังเต็มคัน',
    detail:
      'เช็ก 3 จุดที่โบรชัวร์ไม่บอก: (1) ความสูงใต้ท้องรถครูดลูกระนาดหรือไม่ (2) เบาะหลังสอดปลายเท้าใต้เบาะหน้าได้ไหม (3) ช่วงล่างหลังคานบิดดีดเด้งหรือช่วงล่างนิ่มโยนเกินไปที่ความเร็ว 100–120 กม./ชม.',
  },
  {
    id: 6,
    title: 'เปรียบเทียบชนิดแบตเตอรี่ (LFP vs NMC) และชาร์จเร็ว DC จริง',
    detail:
      'แบต LFP ชาร์จเต็ม 100% ได้บ่อยและทนความร้อนดี หากไม่มีที่ชาร์จที่บ้านหรือวิ่งข้ามจังหวัดบ่อย ควรเลือกรุ่นที่รองรับชาร์จเร็ว DC 100 kW ขึ้นไป (30–80% ภายใน 15–25 นาที)',
  },
  {
    id: 7,
    title: 'ตรวจสอบการรองรับ Apple CarPlay / Android Auto และปุ่มกดแอร์จริง',
    detail:
      'รถหลายรุ่นตัดปุ่มกดจริงทั้งหมด ต้องปรับแอร์และกระจกมองข้างผ่านหน้าจอ และบางรุ่นไม่มี CarPlay จากโรงงาน (ต้องรอ OTA หรือใช้กล่องแปลง) ควรลองกดใช้งานจริงในโชว์รูม',
  },
  {
    id: 8,
    title: 'อ่านเงื่อนไขการรับประกันแบตเตอรี่และ "Lifetime Warranty" อย่างละเอียด',
    detail:
      'เช็กข้อกำหนดการเข้าเช็กระยะตรงเวลา เงื่อนไขห้ามดัดแปลงระบบไฟ การคุ้มครองเฉพาะเจ้าของมือแรก และขอบเขตประกันกรณีน้ำท่วมหรือกระแทกใต้ท้องรถ',
  },
  {
    id: 9,
    title: 'ประเมินพฤติกรรมการเปิด-ปิดระบบช่วยขับขี่ ADAS (LKA / AEB)',
    detail:
      'ลองทดสอบว่าเสียงเตือนความเร็วหรือระบบดึงพวงมาลัยกลับเลน (LKA) ทำงานจุกจิกหรือดึงแรงเกินไปหรือไม่ และสามารถกดปิดได้ง่ายแค่ไหนในแต่ละครั้งที่สตาร์ทรถ',
  },
  {
    id: 10,
    title: 'ตรวจรับรถ (PDI) เช็กเวอร์ชันซอฟต์แวร์ แบต 12V และอุปกรณ์ชาร์จฉุกเฉิน',
    detail:
      'วันรับรถให้ตรวจรอยประกอบตัวถัง ลองเสียบชาร์จจริงที่ศูนย์ เช็กสายชาร์จฉุกเฉิน (Emergency Charger) สาย V2L ชุดปะยาง และยืนยันว่าอัปเดตซอฟต์แวร์หน้าจอเป็นเวอร์ชันล่าสุดของปี 2026 แล้ว',
  },
];

const CHECKLIST_STORAGE_KEY = 'ev_catalog_2026_checklist';

export function BuyersGuide() {
  // 5-Year TCO Calculator states
  const [kmPerMonth, setKmPerMonth] = useState(1500);
  const [gasPrice, setGasPrice] = useState(36.5);
  const [touRate, setTouRate] = useState(2.63);
  const [dcRate, setDcRate] = useState(7.5);
  const [evKmPerKwh, setEvKmPerKwh] = useState(6.5);
  const [hevKmPerL, setHevKmPerL] = useState(22);
  const [iceKmPerL, setIceKmPerL] = useState(13);
  const [simCarId, setSimCarId] = useState<string>('byd-atto-3-my2026');
  const simCar = FULL_EV_CATALOG.find((c) => c.id === simCarId) ?? FULL_EV_CATALOG[0];

  // Interactive 10-point checklist state
  const [checkedIds, setCheckedIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage errors
    }
  }, [checkedIds]);

  const toggleCheck = (id: number) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Calculations over 5 years (60 months)
  const totalKm5Y = kmPerMonth * 60;
  const totalKwh5Y = totalKm5Y / Math.max(1, evKmPerKwh);

  // Include realistic 5-year maintenance + tire/insurance differential estimates (THB)
  const evMaint5Y = 22000; // เช็กระยะ EV เบา + กรองแอร์ + น้ำมันเบรก/เกียร์
  const evIns5Y = 120000; // เฉลี่ยประกันชั้น 1 ปีละ ~24,000 x 5 ปี
  const hevMaint5Y = 48000;
  const hevIns5Y = 95000;
  const iceMaint5Y = 55000;
  const iceIns5Y = 90000;

  const evHomeEnergy = Math.round(totalKwh5Y * touRate);
  const evDcEnergy = Math.round(totalKwh5Y * dcRate);
  const hevEnergy = Math.round((totalKm5Y / Math.max(1, hevKmPerL)) * gasPrice);
  const iceEnergy = Math.round((totalKm5Y / Math.max(1, iceKmPerL)) * gasPrice);

  const scenarios = [
    {
      id: 'ev-tou',
      title: 'EV ชาร์จบ้าน (มิเตอร์ TOU Off-Peak)',
      energy5Y: evHomeEnergy,
      maintIns5Y: evMaint5Y + evIns5Y,
      total5Y: evHomeEnergy + evMaint5Y + evIns5Y,
      costPerKmEnergy: evHomeEnergy / totalKm5Y,
      accent: 'bg-[#1E3A8A]',
      note: 'คุ้มค่าที่สุดเมื่อชาร์จไฟบ้านช่วง 22:00–09:00 น.',
    },
    {
      id: 'ev-dc',
      title: 'EV ชาร์จตู้สาธารณะ DC เป็นหลัก',
      energy5Y: evDcEnergy,
      maintIns5Y: evMaint5Y + evIns5Y,
      total5Y: evDcEnergy + evMaint5Y + evIns5Y,
      costPerKmEnergy: evDcEnergy / totalKm5Y,
      accent: 'bg-sky-600',
      note: 'ค่าพลังงานใกล้เคียงรถไฮบริด แต่ประหยัดค่าเช็กระยะกว่า',
    },
    {
      id: 'hev',
      title: 'รถไฮบริด (HEV 22 กม./ลิตร)',
      energy5Y: hevEnergy,
      maintIns5Y: hevMaint5Y + hevIns5Y,
      total5Y: hevEnergy + hevMaint5Y + hevIns5Y,
      costPerKmEnergy: hevEnergy / totalKm5Y,
      accent: 'bg-[#D97706]',
      note: 'เติมน้ำมันสะดวก ไม่ต้องรอชาร์จ ค่าเบี้ยประกันถูกกว่า EV เล็กน้อย',
    },
    {
      id: 'ice',
      title: 'รถน้ำมันล้วน (ICE 13 กม./ลิตร)',
      energy5Y: iceEnergy,
      maintIns5Y: iceMaint5Y + iceIns5Y,
      total5Y: iceEnergy + iceMaint5Y + iceIns5Y,
      costPerKmEnergy: iceEnergy / totalKm5Y,
      accent: 'bg-slate-600',
      note: 'ต้นทุนค่าน้ำมันและเช็กระยะสูงที่สุดเมื่อขับเกิน 1,200 กม./เดือน',
    },
  ];

  const maxTotal = Math.max(...scenarios.map((s) => s.total5Y), 1);
  const savingsVsIce = scenarios[3].total5Y - scenarios[0].total5Y;
  const savingsVsHev = scenarios[2].total5Y - scenarios[0].total5Y;

  return (
    <div className="space-y-8">
      {/* Page Intro */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
          คู่มือผู้ซื้อรถยนต์ไฟฟ้าในไทย ปี 2569 (2026)
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-3xl leading-relaxed">
          รวมเครื่องมือคำนวณต้นทุนรวม 5 ปี, จำลองเวลาชาร์จจริงและทริปเดินทางต่างจังหวัดจากรถทั้ง {FULL_EV_CATALOG.length} รุ่น, ตารางหักค่าเสื่อมแบตเตอรี่ คปภ. ปี 2569 และเช็กลิสต์ 10 ข้อก่อนวางเงินจอง
        </p>
      </section>

      {/* Section 1: 5-Year Cost Calculator */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <Calculator className="w-5 h-5 text-[#1E3A8A]" />
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
                1. เครื่องคำนวณค่าใช้จ่าย 5 ปี (ชาร์จบ้าน TOU vs ตู้ DC vs ไฮบริด vs น้ำมัน)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                คำนวณจากระยะทางรวม 5 ปี = {new Intl.NumberFormat('th-TH').format(totalKm5Y)} กม. (รวมประมาณการค่าเช็กระยะ + ประกันชั้น 1 ตลอด 5 ปี)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setKmPerMonth(1500);
              setGasPrice(36.5);
              setTouRate(2.63);
              setDcRate(7.5);
              setEvKmPerKwh(6.5);
              setHevKmPerL(22);
              setIceKmPerL(13);
            }}
            className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F172A] bg-slate-100 hover:bg-slate-200/70 rounded-lg self-start sm:self-auto cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>รีเซ็ตค่ามาตรฐาน</span>
          </button>
        </div>

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            {/* Monthly distance slider */}
            <div>
              <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
                <label htmlFor="km-slider" className="font-semibold text-[#0F172A]">
                  ระยะทางขับขี่ต่อเดือน
                </label>
                <span className="font-bold text-[#1E3A8A] tabular-nums">
                  {new Intl.NumberFormat('th-TH').format(kmPerMonth)} กม./เดือน
                </span>
              </div>
              <input
                id="km-slider"
                type="range"
                min={500}
                max={5000}
                step={100}
                value={kmPerMonth}
                onChange={(e) => setKmPerMonth(Number(e.target.value))}
                className="w-full accent-[#1E3A8A] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 tabular-nums mt-0.5">
                <span>500 กม.</span>
                <span>1,500 กม. (เฉลี่ยคนเมือง)</span>
                <span>5,000 กม.</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label htmlFor="tou-input" className="block font-semibold text-slate-700 mb-1">
                  ค่าไฟบ้าน TOU (บ./หน่วย)
                </label>
                <input
                  id="tou-input"
                  type="number"
                  step="0.05"
                  min={1}
                  max={10}
                  value={touRate}
                  onChange={(e) => setTouRate(Math.max(0.5, Number(e.target.value) || 0))}
                  className="w-full h-9 px-3 bg-[#F8FAFC] border border-slate-200 rounded-lg text-[#0F172A] font-semibold tabular-nums focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>
              <div>
                <label htmlFor="dc-input" className="block font-semibold text-slate-700 mb-1">
                  ค่าชาร์จตู้ DC (บ./หน่วย)
                </label>
                <input
                  id="dc-input"
                  type="number"
                  step="0.1"
                  min={2}
                  max={15}
                  value={dcRate}
                  onChange={(e) => setDcRate(Math.max(1, Number(e.target.value) || 0))}
                  className="w-full h-9 px-3 bg-[#F8FAFC] border border-slate-200 rounded-lg text-[#0F172A] font-semibold tabular-nums focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>
              <div>
                <label htmlFor="gas-input" className="block font-semibold text-slate-700 mb-1">
                  ราคาน้ำมันแก๊สโซฮอล์ 95 (บ./ลิตร)
                </label>
                <input
                  id="gas-input"
                  type="number"
                  step="0.5"
                  min={20}
                  max={60}
                  value={gasPrice}
                  onChange={(e) => setGasPrice(Math.max(10, Number(e.target.value) || 0))}
                  className="w-full h-9 px-3 bg-[#F8FAFC] border border-slate-200 rounded-lg text-[#0F172A] font-semibold tabular-nums focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>
              <div>
                <label htmlFor="ev-eff-input" className="block font-semibold text-slate-700 mb-1">
                  อัตราสิ้นเปลือง EV (กม./หน่วย)
                </label>
                <input
                  id="ev-eff-input"
                  type="number"
                  step="0.1"
                  min={3}
                  max={10}
                  value={evKmPerKwh}
                  onChange={(e) => setEvKmPerKwh(Math.max(2, Number(e.target.value) || 1))}
                  className="w-full h-9 px-3 bg-[#F8FAFC] border border-slate-200 rounded-lg text-[#0F172A] font-semibold tabular-nums focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>
              <div>
                <label htmlFor="hev-eff-input" className="block font-semibold text-slate-700 mb-1">
                  อัตราสิ้นเปลือง HEV (กม./ลิตร)
                </label>
                <input
                  id="hev-eff-input"
                  type="number"
                  step="1"
                  min={10}
                  max={35}
                  value={hevKmPerL}
                  onChange={(e) => setHevKmPerL(Math.max(5, Number(e.target.value) || 1))}
                  className="w-full h-9 px-3 bg-[#F8FAFC] border border-slate-200 rounded-lg text-[#0F172A] font-semibold tabular-nums focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>
              <div>
                <label htmlFor="ice-eff-input" className="block font-semibold text-slate-700 mb-1">
                  อัตราสิ้นเปลืองน้ำมัน (กม./ลิตร)
                </label>
                <input
                  id="ice-eff-input"
                  type="number"
                  step="1"
                  min={6}
                  max={25}
                  value={iceKmPerL}
                  onChange={(e) => setIceKmPerL(Math.max(4, Number(e.target.value) || 1))}
                  className="w-full h-9 px-3 bg-[#F8FAFC] border border-slate-200 rounded-lg text-[#0F172A] font-semibold tabular-nums focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>
            </div>

            {/* Key Savings Highlight */}
            <div className="p-4 bg-[#F8FAFC] border border-slate-200 rounded-lg space-y-2 tabular-nums">
              <p className="text-xs font-semibold text-slate-500">
                ส่วนต่างประหยัดได้ตลอด 5 ปี (เมื่อใช้ EV ชาร์จบ้าน TOU)
              </p>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs text-slate-700">ประหยัดกว่ารถน้ำมัน (ICE)</span>
                <span className="text-lg font-extrabold text-emerald-700">
                  {savingsVsIce >= 0 ? `+${formatTHB(savingsVsIce)}` : formatTHB(savingsVsIce)}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs text-slate-700">ประหยัดกว่ารถไฮบริด (HEV)</span>
                <span className="text-base font-bold text-[#1E3A8A]">
                  {savingsVsHev >= 0 ? `+${formatTHB(savingsVsHev)}` : formatTHB(savingsVsHev)}
                </span>
              </div>
            </div>
          </div>

          {/* Results Comparison Bars */}
          <div className="lg:col-span-7 space-y-4">
            {scenarios.map((item) => {
              const barWidth = Math.max(8, Math.round((item.total5Y / maxTotal) * 100));
              return (
                <div
                  key={item.id}
                  className="p-4 bg-[#F8FAFC] border border-slate-200 rounded-lg space-y-2"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#0F172A]">{item.title}</h3>
                    <span className="text-base font-extrabold text-[#0F172A] tabular-nums">
                      รวม 5 ปี: {formatTHB(item.total5Y)}
                    </span>
                  </div>

                  {/* Bar */}
                  <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${item.accent}`}
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-slate-600 tabular-nums">
                    <span>
                      ค่าพลังงาน 5 ปี: <strong className="text-[#0F172A]">{formatTHB(item.energy5Y)}</strong> (
                      {item.costPerKmEnergy.toFixed(2)} บ./กม.)
                    </span>
                    <span>
                      เช็กระยะ + ประกัน 5 ปี: <strong className="text-[#0F172A]">{formatTHB(item.maintIns5Y)}</strong>
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">{item.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Highway Trip & DC Charging Simulator */}
      <section className="space-y-3">
        <div className="bg-white border border-slate-200 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <Compass className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
                2. จำลองเวลาชาร์จจริง &amp; ทริปเดินทางต่างจังหวัด (เลือกได้ครบ {FULL_EV_CATALOG.length} รุ่น)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                ลองเลือกรุ่นรถที่เล็งไว้ เพื่อดูว่าต้องแวะชาร์จ DC กี่รอบและใช้เวลาเดินทางจริงนานแค่ไหน
              </p>
            </div>
          </div>

          <select
            value={simCar.id}
            onChange={(e) => setSimCarId(e.target.value)}
            aria-label="เลือกรุ่นรถ EV สำหรับจำลองทริปเดินทาง"
            className="h-9 px-3 text-xs sm:text-sm font-semibold bg-[#F8FAFC] border border-slate-200 rounded-lg text-[#0F172A] focus:outline-none focus:border-[#1E3A8A] cursor-pointer sm:max-w-[280px]"
          >
            {FULL_EV_CATALOG.map((car) => (
              <option key={car.id} value={car.id}>
                {car.name} ({new Intl.NumberFormat('th-TH').format(getEVComputedMeta(car).minPromoPrice)} บ.)
              </option>
            ))}
          </select>
        </div>

        <TripChargingSimulator
          cars={[simCar]}
          title={`ผลจำลองเส้นทางของ ${simCar.name}`}
          subtitle="เปรียบเทียบความเร็ว 90–120 กม./ชม. พร้อมคำนวณจุดแวะชาร์จและค่าไฟตู้ DC ระหว่างทาง"
          compact
        />
      </section>

      {/* Section 3: OIC 2026 EV Battery Depreciation Table */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-2.5 pb-3 border-b border-slate-200">
          <Shield className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
              3. ตารางหักค่าเสื่อมแบตเตอรี่ประกันภัยรถยนต์ไฟฟ้า คปภ. ปี 2569 (2026)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              ตามหลักเกณฑ์กรมธรรม์ประกันภัยรถยนต์ไฟฟ้าภาคสมัครใจ (คปภ.) กรณีแบตเตอรี่เสียหายสิ้นเชิงจากอุบัติเหตุและต้องเปลี่ยนใหม่ทั้งชุด (ตัวอย่างคำนวณจากราคาแบตใหม่ 350,000 บาท)
            </p>
          </div>
        </div>

        <div className="overflow-x-auto portal-scroll">
          <table className="w-full min-w-[680px] text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] border-y border-slate-200 text-slate-700">
                <th className="py-3 px-4 font-bold">อายุการใช้งานรถ / แบตเตอรี่</th>
                <th className="py-3 px-4 font-bold text-right">บริษัทประกันชดเชย</th>
                <th className="py-3 px-4 font-bold text-right">หักค่าเสื่อม (ผู้เอาประกันจ่าย)</th>
                <th className="py-3 px-4 font-bold text-right">ตัวอย่างส่วนต่าง (แบต 3.5 แสน)</th>
                <th className="py-3 px-4 font-bold">หมายเหตุสำคัญ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 tabular-nums">
              {OIC_DEPRECIATION_TABLE.map((row) => (
                <tr key={row.year} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-semibold text-[#0F172A]">{row.year}</td>
                  <td className="py-3 px-4 text-right font-bold text-emerald-700">{row.payoutRate}</td>
                  <td className="py-3 px-4 text-right font-bold text-[#D97706]">{row.deduction}</td>
                  <td className="py-3 px-4 text-right font-semibold text-[#0F172A]">{row.ownerPayExample}</td>
                  <td className="py-3 px-4 text-slate-600 text-xs">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed">
          ข้อควรรู้เพิ่มเติมปี 2569: กรมธรรม์ EV มาตรฐาน คปภ. รองรับการระบุชื่อผู้ขับขี่สูงสุด 5 คน (มีผลต่อส่วนลดเบี้ยประวัติดีตามพฤติกรรมขับขี่) และควรตรวจสอบความคุ้มครองสายชาร์จ/ตู้ Wallbox ที่บ้านว่าแนบท้ายอยู่ในกรมธรรม์ด้วยหรือไม่
        </p>
      </section>

      {/* Section 4: Interactive 10-Point Pre-Booking Checklist */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-slate-200">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
              4. เช็กลิสต์ 10 ข้อสำคัญก่อนวางเงินจองรถ EV ปี 2026
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              กดติ๊กแต่ละหัวข้อเพื่อเช็กความพร้อมก่อนไปโชว์รูมหรืองาน Motor Expo (ระบบบันทึกสถานะไว้ในเบราว์เซอร์ให้อัตโนมัติ)
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-bold text-[#1E3A8A] tabular-nums">
              ตรวจแล้ว {checkedIds.length} / {PRE_BOOKING_CHECKLIST.length} ข้อ
            </span>
            {checkedIds.length > 0 && (
              <button
                type="button"
                onClick={() => setCheckedIds([])}
                className="text-xs font-medium text-slate-500 hover:text-red-600 cursor-pointer"
              >
                ล้างทั้งหมด
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {PRE_BOOKING_CHECKLIST.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleCheck(item.id)}
                className={`text-left p-4 rounded-lg border transition-colors flex items-start gap-3 cursor-pointer ${
                  isChecked
                    ? 'bg-emerald-50/60 border-emerald-200'
                    : 'bg-[#F8FAFC] border-slate-200 hover:border-slate-300'
                }`}
              >
                {isChecked ? (
                  <CheckSquare className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <p
                    className={`text-xs sm:text-sm font-bold leading-snug ${
                      isChecked ? 'text-emerald-900 line-through' : 'text-[#0F172A]'
                    }`}
                  >
                    {item.id}. {item.title}
                  </p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.detail}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
