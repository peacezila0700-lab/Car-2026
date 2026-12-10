import { useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  Plus,
  SlidersHorizontal,
  Trash2,
  X,
  ZoomIn,
} from 'lucide-react';
import { formatTHB, getEVComputedMeta, type EVModel } from '../data/evData';
import { FULL_EV_CATALOG, type EnrichedEVModel } from '../data/evEnrichment';
import { parseEVMetrics } from '../data/evMetrics';
import {
  getBinaryFeatureMatrix,
  getCabinSpaceMetrics,
  getChargingSummary,
  getConciseEVSummary,
  getImportantNuances,
  getTrimResolvedSpecs,
  type BinaryFeatureItem,
} from '../utils/evSummary';
import { CabinSpaceComparator } from './CabinSpaceComparator';
import { EVAngleSchematic, type SchematicAngleKey } from './EVAngleSchematic';
import { SmartCarImage } from './SmartCarImage';
import { TripChargingSimulator } from './TripChargingSimulator';
import { VisualScaleComparator } from './VisualScaleComparator';

interface CompareViewProps {
  compareIds: string[];
  onSetCompareIds: (ids: string[]) => void;
  onOpenDetail: (car: EnrichedEVModel) => void;
  onOpenLightbox: (car: EnrichedEVModel, angleIndex: number) => void;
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
    label: 'เทียบ ORA Good Cat vs คู่แข่ง',
    ids: ['gwm-ora-good-cat-ckd', 'byd-dolphin', 'mg4-electric-my2026', 'gac-aion-ut'],
  },
  {
    label: 'ตัวท็อปฮิต 1–1.3 ล้าน (Seal / Sealion 7 / S07 / G6)',
    ids: ['byd-seal', 'byd-sealion-7', 'deepal-s07', 'xpeng-g6'],
  },
  {
    label: 'พรีเมียม 1.2–1.8 ล้าน (Model 3 / Model Y / Hyptec HT / IONIQ 5)',
    ids: ['tesla-model-3-highland', 'tesla-model-y', 'gac-hyptec-ht', 'hyundai-ioniq-5'],
  },
];

interface CompareRowDef {
  id: string;
  group: string;
  label: string;
  getCompareKey: (car: EnrichedEVModel, trimIdx: number) => string;
  winDirection?: 'higher' | 'lower';
  winLabel?: string;
  getScore?: (car: EnrichedEVModel, trimIdx: number) => number | null;
  render: (car: EnrichedEVModel, trimIdx: number) => React.ReactNode;
}

type AngleKey = keyof EVModel['images'];

const ANGLE_TABS: {
  id: AngleKey;
  label: string;
  idx: number;
  schematicKey?: SchematicAngleKey;
}[] = [
  { id: 'front', label: 'ด้านหน้า', idx: 0 },
  { id: 'side', label: 'ด้านข้าง', idx: 1 },
  { id: 'rear', label: 'ด้านหลัง', idx: 2 },
  { id: 'hoodOpen', label: 'เปิดกระโปรงหน้า', idx: 3, schematicKey: 'hoodOpen' },
  { id: 'dashboard', label: 'ห้องขับ', idx: 4 },
  { id: 'centerConsole', label: 'คอนโซลกลาง', idx: 5, schematicKey: 'centerConsole' },
  { id: 'rearSeats', label: 'เบาะหลัง', idx: 6 },
  { id: 'rearToFront', label: 'หลังไปหน้า', idx: 7, schematicKey: 'rearToFront' },
  { id: 'trunkOpen', label: 'เปิดท้าย', idx: 8 },
];

function BinaryBadge({ item }: { item: BinaryFeatureItem | undefined }) {
  if (!item) return <span className="text-slate-400">-</span>;
  return (
    <div className="flex flex-wrap items-center gap-1.5">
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
      {item.shortNote && (
        <span className="text-xs text-slate-600 font-medium tabular-nums">({item.shortNote})</span>
      )}
    </div>
  );
}

const BINARY_FEATURE_ROWS: { id: string; label: string }[] = [
  { id: 'frunk', label: 'ช่องเก็บของหน้า (Frunk)' },
  { id: 'power-tailgate', label: 'ฝาท้ายไฟฟ้า' },
  { id: 'glass-roof', label: 'หลังคากระจก / ซันรูฟ' },
  { id: 'roof-shade', label: 'ม่านบังแดดหลังคาไฟฟ้า' },
  { id: 'rear-wiper', label: 'ใบปัดน้ำฝนหลัง' },
  { id: 'rear-ac', label: 'ช่องแอร์ด้านหลัง' },
  { id: 'ventilated-seats', label: 'เบาะเป่าลมระบายอากาศ' },
  { id: 'glovebox', label: 'เก๊ะเก็บของฝั่งคนนั่งหน้า' },
  { id: 'manual-vents', label: 'ช่องแอร์ปรับมือได้ (ไม่จิ้มจอ)' },
  { id: 'carplay', label: 'Apple CarPlay / Android Auto' },
  { id: 'camera-360', label: 'กล้องมองรอบคัน 360°' },
  { id: 'dashcam-ready', label: 'กล้องบันทึกในตัว / USB กระจกหลัง' },
  { id: 'auto-park', label: 'ระบบช่วยถอยจอดอัตโนมัติ' },
  { id: 'adas', label: 'ระบบช่วยขับ ADAS L2' },
  { id: 'push-start', label: 'ปุ่มกดสตาร์ท' },
  { id: 'turn-stalk', label: 'ก้านไฟเลี้ยวปกติที่คอพวงมาลัย' },
  { id: 'v2l', label: 'จ่ายไฟนอกรถ 220V (V2L)' },
  { id: 'free-wallbox', label: 'แถมฟรีตู้ไฟชาร์จบ้าน (Wallbox)' },
];

export function CompareView({
  compareIds,
  onSetCompareIds,
  onOpenDetail,
  onOpenLightbox,
}: CompareViewProps) {
  const [photoAngle, setPhotoAngle] = useState<AngleKey>('front');
  const [isPhotoBarCompact, setIsPhotoBarCompact] = useState(false);
  const [showDiffOnly, setShowDiffOnly] = useState(false);
  const [activeGroupFilter, setActiveGroupFilter] = useState<string>('quick');
  const [addModelId, setAddModelId] = useState('');
  const [selectedTrimByCarId, setSelectedTrimByCarId] = useState<Record<string, number>>({});

  const getTrimIdx = (car: EnrichedEVModel) => {
    const idx = selectedTrimByCarId[car.id] ?? 0;
    return Math.max(0, Math.min(car.trims.length - 1, idx));
  };

  // Keep horizontal scroll perfectly synced between the sticky photo strip and the spec table body
  const stickyScrollRef = useRef<HTMLDivElement>(null);
  const tableScrollRef = useRef<HTMLDivElement>(null);
  const syncingRef = useRef<'sticky' | 'table' | null>(null);

  const handleSyncScroll = (source: 'sticky' | 'table') => {
    if (syncingRef.current && syncingRef.current !== source) return;
    syncingRef.current = source;
    const from = source === 'sticky' ? stickyScrollRef.current : tableScrollRef.current;
    const to = source === 'sticky' ? tableScrollRef.current : stickyScrollRef.current;
    if (from && to) {
      to.scrollLeft = from.scrollLeft;
    }
    requestAnimationFrame(() => {
      syncingRef.current = null;
    });
  };

  const selectedCars = compareIds
    .map((id) => FULL_EV_CATALOG.find((c) => c.id === id))
    .filter((c): c is EnrichedEVModel => Boolean(c));

  const availableToAdd = FULL_EV_CATALOG.filter((c) => !compareIds.includes(c.id));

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

  const getBinaryItem = (car: EnrichedEVModel, id: string) =>
    getBinaryFeatureMatrix(car).find((f) => f.id === id);

  const getNuance = (car: EnrichedEVModel, id: string) =>
    getImportantNuances(car).find((n) => n.id === id);

  const rows: CompareRowDef[] = [
    // =========================================================================
    // กลุ่ม 1: สมรรถนะ & ขนาดตัวถัง (12 ข้อ)
    // =========================================================================
    {
      id: 'prices',
      group: 'สมรรถนะ & ขนาดตัวถัง',
      label: 'ราคารุ่นย่อย (2026)',
      getCompareKey: (car) => String(parseEVMetrics(car).minPromoPrice),
      winDirection: 'lower',
      winLabel: 'ราคาเริ่มถูกสุด',
      getScore: (car) => parseEVMetrics(car).minPromoPrice,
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
      id: 'body-origin',
      group: 'สมรรถนะ & ขนาดตัวถัง',
      label: 'ทรงรถ แหล่งผลิต & ศูนย์บริการ',
      getCompareKey: (car) => `${car.bodyType}|${car.origin}|${getEVComputedMeta(car).tierLevel}`,
      render: (car) => (
        <div className="space-y-0.5">
          <p className="font-bold text-[#0F172A]">{car.bodyType}</p>
          <p className="text-xs text-slate-600">{car.origin}</p>
          <p className="text-xs font-semibold text-[#1E3A8A]">{car.tier}</p>
        </div>
      ),
    },
    {
      id: 'dimensions',
      group: 'สมรรถนะ & ขนาดตัวถัง',
      label: 'ขนาดตัวถัง (กว้าง × ยาว × สูง)',
      getCompareKey: (car) => {
        const m = parseEVMetrics(car);
        return `${m.widthMm}x${m.lengthMm}x${m.heightMm}`;
      },
      render: (car) => <span className="font-semibold tabular-nums">{car.dimensions.w_l_h}</span>,
    },
    {
      id: 'wheelbase-turn',
      group: 'สมรรถนะ & ขนาดตัวถัง',
      label: 'ระยะฐานล้อ / วงเลี้ยว',
      getCompareKey: (car) => `${car.dimensions.wheelbase}|${car.dimensions.turningRadius}`,
      winDirection: 'lower',
      winLabel: 'วงเลี้ยวแคบสุด',
      getScore: (car) => parseEVMetrics(car).turningRadiusM,
      render: (car) => (
        <span className="tabular-nums">
          ฐานล้อ {car.dimensions.wheelbase} · วงเลี้ยว {car.dimensions.turningRadius}
        </span>
      ),
    },
    {
      id: 'clearance',
      group: 'สมรรถนะ & ขนาดตัวถัง',
      label: 'ความสูงใต้ท้องรถ (Ground Clearance)',
      getCompareKey: (car) => String(parseEVMetrics(car).groundClearanceMm),
      winDirection: 'higher',
      winLabel: 'ใต้ท้องสูงสุด',
      getScore: (car) => parseEVMetrics(car).groundClearanceMm,
      render: (car) => <span className="font-semibold tabular-nums">{car.dimensions.groundClearance}</span>,
    },
    {
      id: 'cabin-footwell',
      group: 'สมรรถนะ & ขนาดตัวถัง',
      label: 'ความยาวที่วางขา & ที่วางเท้าเบาะหลัง (Legroom)',
      getCompareKey: (car) => `${getCabinSpaceMetrics(car).rearLegroomCm}|${getCabinSpaceMetrics(car).footwellWidthCm}`,
      winDirection: 'higher',
      winLabel: 'วางขาหลังยาวสุด',
      getScore: (car) => getCabinSpaceMetrics(car).rearLegroomCm,
      render: (car) => {
        const cm = getCabinSpaceMetrics(car);
        return (
          <div className="space-y-1 text-xs tabular-nums">
            <p className="font-extrabold text-[#1E3A8A]">
              ยาววางขา ~{cm.rearLegroomCm} ซม. (เข่าเหลือ ~{cm.rearKneeRoomCm} ซม.)
            </p>
            <p className="font-semibold text-[#0F172A]">
              ที่วางเท้ากว้าง ~{cm.footwellWidthCm} × ลึก ~{cm.footwellDepthCm} ซม.
            </p>
            <p className="text-slate-600">
              {cm.floorLabel} · {cm.canTuckFeetUnderFrontSeat ? 'สอดปลายเท้าใต้เบาะหน้าได้' : 'ช่องสอดปลายเท้าตื้น'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'trunk',
      group: 'สมรรถนะ & ขนาดตัวถัง',
      label: 'จำนวนที่นั่ง & ความจุท้ายรถ',
      getCompareKey: (car) => String(parseEVMetrics(car).trunkLiters ?? car.rearAndCargo.trunkCapacity),
      winDirection: 'higher',
      winLabel: 'ท้ายจุเยอะสุด',
      getScore: (car) => parseEVMetrics(car).trunkLiters,
      render: (car) => (
        <div className="space-y-0.5 tabular-nums">
          <p className="font-bold text-[#0F172A]">{car.rearAndCargo.trunkCapacity}</p>
          <p className="text-xs text-slate-600">{car.dimensions.seating}</p>
        </div>
      ),
    },
    {
      id: 'drivetrain',
      group: 'สมรรถนะ & ขนาดตัวถัง',
      label: 'ระบบขับเคลื่อน & ช่วงล่าง',
      getCompareKey: (car) => car.powerAndBattery.drivetrain.trim(),
      render: (car) => car.powerAndBattery.drivetrain,
    },
    {
      id: 'power',
      group: 'สมรรถนะ & ขนาดตัวถัง',
      label: 'พละกำลัง / แรงบิด',
      getCompareKey: (car) => car.powerAndBattery.powerTorque.trim(),
      winDirection: 'higher',
      winLabel: 'แรงม้าสูงสุด',
      getScore: (car) => parseEVMetrics(car).horsepower,
      render: (car) => <span className="font-bold tabular-nums">{car.powerAndBattery.powerTorque}</span>,
    },
    {
      id: 'accel',
      group: 'สมรรถนะ & ขนาดตัวถัง',
      label: 'อัตราเร่ง 0–100 & ความเร็วสูงสุด',
      getCompareKey: (car) => car.powerAndBattery.accelTopSpeed.trim(),
      winDirection: 'lower',
      winLabel: '0–100 ไวสุด',
      getScore: (car) => parseEVMetrics(car).accel0to100Sec,
      render: (car) => <span className="font-semibold tabular-nums">{car.powerAndBattery.accelTopSpeed}</span>,
    },
    {
      id: 'battery',
      group: 'สมรรถนะ & ขนาดตัวถัง',
      label: 'ความจุแบตเตอรี่',
      getCompareKey: (car) => String(parseEVMetrics(car).batteryKwh),
      winDirection: 'higher',
      winLabel: 'แบตใหญ่สุด',
      getScore: (car) => parseEVMetrics(car).batteryKwh,
      render: (car) => <span className="tabular-nums">{car.powerAndBattery.battery}</span>,
    },
    {
      id: 'range',
      group: 'สมรรถนะ & ขนาดตัวถัง',
      label: 'ระยะวิ่งจริง (เมือง / ทางไกล)',
      getCompareKey: (car) => String(parseEVMetrics(car).realHighwayRangeKm),
      winDirection: 'higher',
      winLabel: 'วิ่งจริงไกลสุด',
      getScore: (car) => parseEVMetrics(car).realHighwayRangeKm,
      render: (car) => <span className="font-bold text-[#1E3A8A] tabular-nums">{car.powerAndBattery.realRange}</span>,
    },

    // =========================================================================
    // กลุ่ม 2: การชาร์จบ้าน & ข้างนอก (4 ข้อ — กี่นาที กี่บาท ชัดเจน)
    // =========================================================================
    {
      id: 'charge-public-dc',
      group: 'การชาร์จบ้าน & ข้างนอก',
      label: 'ชาร์จข้างนอก (ตู้เร็ว DC): กี่นาที / กี่บาท',
      getCompareKey: (car, trimIdx) => {
        const ts = getTrimResolvedSpecs(car, trimIdx);
        return `${ts.dcPeakKw}|${ts.dcTimeText}`;
      },
      winDirection: 'higher',
      winLabel: 'ชาร์จ DC ไวสุด',
      getScore: (car, trimIdx) => {
        const ts = getTrimResolvedSpecs(car, trimIdx);
        return ts.supportsDc ? ts.dcPeakKw : null;
      },
      render: (car, trimIdx) => {
        const ts = getTrimResolvedSpecs(car, trimIdx);
        const c = getChargingSummary(car, trimIdx);
        if (!ts.supportsDc) {
          return <span className="font-bold text-amber-800">ไม่รองรับ DC (ชาร์จไฟบ้าน AC เท่านั้น)</span>;
        }
        return (
          <div className="space-y-1 tabular-nums">
            <p className="font-extrabold text-[#1E3A8A]">
              สูงสุด {ts.dcPeakKw} kW · {ts.dcTimeText}
            </p>
            <p className="text-xs text-slate-700">
              ค่าไฟตู้ DC: 20–80% ~<strong>{c.dcCost20To80Baht} บ.</strong> · เต็ม ~{c.dcCostFullBaht} บ.
            </p>
          </div>
        );
      },
    },
    {
      id: 'charge-home-ac',
      group: 'การชาร์จบ้าน & ข้างนอก',
      label: 'ชาร์จที่บ้าน (ไฟ AC): กี่นาที / กี่บาท',
      getCompareKey: (car, trimIdx) => {
        const c = getChargingSummary(car, trimIdx);
        return `${c.homeAcKw}|${c.home20To80Minutes}`;
      },
      winDirection: 'lower',
      winLabel: 'ชาร์จบ้านจบไวสุด',
      getScore: (car, trimIdx) => getChargingSummary(car, trimIdx).home20To80Minutes,
      render: (car, trimIdx) => {
        const c = getChargingSummary(car, trimIdx);
        return (
          <div className="space-y-1 tabular-nums">
            <p className="font-extrabold text-emerald-800">
              รับไฟ {c.homeAcKw} kW · 20–80% {c.home20To80Text}
            </p>
            <p className="text-xs text-slate-700">
              0–100% {c.homeFullText}
            </p>
            <p className="text-xs font-semibold text-slate-800">
              TOU ~{c.homeTou20To80Baht} บ. (เต็ม ~{c.homeTouFullBaht} บ.) · ปกติ ~{c.homeNormal20To80Baht} บ.
            </p>
          </div>
        );
      },
    },
    {
      id: 'charge-port-wallbox',
      group: 'การชาร์จบ้าน & ข้างนอก',
      label: 'Wallbox & ตำแหน่งฝาชาร์จ',
      getCompareKey: (car) =>
        `${car.deep30Audit.homeCharging.isWallboxIncludedFree}|${car.deep30Audit.homeCharging.chargePortShortBadge}`,
      render: (car) => {
        const hc = car.deep30Audit.homeCharging;
        return (
          <div className="space-y-1 text-xs">
            <p className={`font-bold ${hc.isWallboxIncludedFree ? 'text-emerald-700' : 'text-amber-700'}`}>
              {hc.isWallboxIncludedFree ? 'มี Wallbox แถมฟรี' : 'ไม่มีแถม (ซื้อ Wallbox เพิ่ม)'}
            </p>
            <p className="text-slate-700">ฝาชาร์จ: {hc.chargePortShortBadge}</p>
          </div>
        );
      },
    },
    {
      id: 'dc-curve-detail',
      group: 'การชาร์จบ้าน & ข้างนอก',
      label: 'กราฟชาร์จ DC จริง (10–80% vs 80–100%)',
      getCompareKey: (car) => getNuance(car, 'dc-curve')?.detail ?? '',
      render: (car) => (
        <p className="text-xs text-slate-700 leading-relaxed">
          {getNuance(car, 'dc-curve')?.detail ?? car.powerAndBattery.charging}
        </p>
      ),
    },

    // =========================================================================
    // กลุ่ม 3: ฟีเจอร์ (มี / ไม่มี) — 18 รายการ อ่านจบในพริบตา
    // =========================================================================
    ...BINARY_FEATURE_ROWS.map((feat): CompareRowDef => ({
      id: `bin-${feat.id}`,
      group: 'ฟีเจอร์ (มี / ไม่มี)',
      label: feat.label,
      getCompareKey: (car) => {
        const item = getBinaryItem(car, feat.id);
        return item ? `${item.has ? '1' : '0'}|${item.shortNote ?? ''}` : '-';
      },
      render: (car) => <BinaryBadge item={getBinaryItem(car, feat.id)} />,
    })),

    // =========================================================================
    // กลุ่ม 4: จุดใช้งานจริงที่สำคัญ (เฉพาะเรื่องสำคัญ ไม่มีน้ำ)
    // =========================================================================
    {
      id: 'imp-suspension',
      group: 'จุดใช้งานจริงที่สำคัญ',
      label: 'ช่วงล่าง & ฟีลลิ่งการขับขี่จริง',
      getCompareKey: (car) => getNuance(car, 'suspension-drive')?.detail ?? '',
      render: (car) => (
        <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
          {getNuance(car, 'suspension-drive')?.detail}
        </p>
      ),
    },
    {
      id: 'imp-adas',
      group: 'จุดใช้งานจริงที่สำคัญ',
      label: 'ระบบช่วยขับ ADAS & โหมดขับขี่',
      getCompareKey: (car) => getNuance(car, 'adas-feel')?.detail ?? '',
      render: (car) => (
        <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
          {getNuance(car, 'adas-feel')?.detail}
        </p>
      ),
    },
    {
      id: 'imp-clearance',
      group: 'จุดใช้งานจริงที่สำคัญ',
      label: 'ใต้ท้องรถ วงเลี้ยว & ทางลาดห้างชัน',
      getCompareKey: (car) => getNuance(car, 'clearance-ramp')?.detail ?? '',
      render: (car) => (
        <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
          {getNuance(car, 'clearance-ramp')?.detail}
        </p>
      ),
    },
    {
      id: 'imp-dashcam-app',
      group: 'จุดใช้งานจริงที่สำคัญ',
      label: 'กล้องรอบคัน USB กล้องหน้ารถ & แอปมือถือ',
      getCompareKey: (car) => getNuance(car, 'dashcam-app')?.detail ?? '',
      render: (car) => (
        <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
          {getNuance(car, 'dashcam-app')?.detail}
        </p>
      ),
    },
    {
      id: 'imp-bugs',
      group: 'จุดใช้งานจริงที่สำคัญ',
      label: 'ประวัติบั๊กที่เคยพบ & การแก้ไขโฉม 2026',
      getCompareKey: (car) => getNuance(car, 'bugs-fixes')?.detail ?? '',
      render: (car) => (
        <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
          {getNuance(car, 'bugs-fixes')?.detail}
        </p>
      ),
    },
    {
      id: 'imp-care',
      group: 'จุดใช้งานจริงที่สำคัญ',
      label: 'ค่ายาง ประกันชั้น 1 & เช็กระยะ 5 ปี (ย่อ)',
      getCompareKey: (car) => car.deep30Audit.items[6]?.shortLabel ?? '',
      render: (car) => (
        <div className="space-y-1 text-xs text-slate-700 tabular-nums">
          <p>
            <strong className="text-slate-900">ยาง 4 เส้น: </strong>
            {car.deep30Audit.items[6]?.shortLabel}
          </p>
          <p>
            <strong className="text-slate-900">ประกันชั้น 1: </strong>
            {car.deep30Audit.items[7]?.shortLabel}
          </p>
          <p>
            <strong className="text-slate-900">เช็กระยะ 5 ปี: </strong>
            {car.deep30Audit.items[8]?.shortLabel}
          </p>
        </div>
      ),
    },

    // =========================================================================
    // กลุ่ม 5: ข้อดี · ข้อเสีย (2 ข้อ)
    // =========================================================================
    {
      id: 'pros',
      group: 'ข้อดี · ข้อเสีย',
      label: 'ข้อดี (ครบ 10 ข้อไม่ซ้ำประเด็น)',
      getCompareKey: (car) => car.id + '-pros',
      render: (car) => (
        <ul className="space-y-1.5 text-xs sm:text-[13px]">
          {car.reviewsAndAudit.pros.map((item, idx) => (
            <li key={idx} className="flex gap-1.5">
              <span className="text-emerald-700 font-bold shrink-0 tabular-nums">+{idx + 1}.</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: 'cons',
      group: 'ข้อดี · ข้อเสีย',
      label: 'ข้อเสียในไทย (ครบ 10 ข้อไม่ซ้ำประเด็น)',
      getCompareKey: (car) => car.id + '-cons',
      render: (car) => (
        <ul className="space-y-1.5 text-xs sm:text-[13px]">
          {car.reviewsAndAudit.consThai.map((item, idx) => (
            <li key={idx} className="flex gap-1.5">
              <span className="text-red-600 font-bold shrink-0 tabular-nums">−{idx + 1}.</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ),
    },
  ];

  // Ultra-concise 14-row quick-scan table: reflects active selected sub-trim per car!
  const quickRows: CompareRowDef[] = [
    {
      id: 'q-price',
      group: 'สรุปสเปคไว 14 ข้อสำคัญ',
      label: 'ราคารุ่นย่อยที่เลือก (โปร vs ป้าย)',
      getCompareKey: (car, trimIdx) => String(getTrimResolvedSpecs(car, trimIdx).promoPrice),
      winDirection: 'lower',
      winLabel: 'ราคาถูกสุด',
      getScore: (car, trimIdx) => getTrimResolvedSpecs(car, trimIdx).promoPrice,
      render: (car, trimIdx) => {
        const ts = getTrimResolvedSpecs(car, trimIdx);
        return (
          <div className="tabular-nums space-y-0.5">
            <p className="text-xs font-bold text-[#1E3A8A] truncate" title={ts.name}>
              {ts.name}
            </p>
            <p className="text-base font-extrabold text-[#D97706]">{formatTHB(ts.promoPrice)}</p>
            {ts.hasPromoDiscount ? (
              <p className="text-[11px] text-slate-500">
                <span className="line-through mr-1">ป้าย {formatTHB(ts.listPrice)}</span>
                <span className="font-bold text-[#B45309]">(-{ts.discountPct}%)</span>
              </p>
            ) : (
              <p className="text-[11px] text-slate-400">ราคาปกติ</p>
            )}
          </div>
        );
      },
    },
    {
      id: 'q-range',
      group: 'สรุปสเปคไว 14 ข้อสำคัญ',
      label: 'ระยะวิ่งจริง / แบตเตอรี่',
      getCompareKey: (car, trimIdx) => `${getTrimResolvedSpecs(car, trimIdx).batteryKwh}|${getTrimResolvedSpecs(car, trimIdx).realRangeShort}`,
      winDirection: 'higher',
      winLabel: 'แบตใหญ่สุด',
      getScore: (car, trimIdx) => getTrimResolvedSpecs(car, trimIdx).batteryKwh,
      render: (car, trimIdx) => {
        const ts = getTrimResolvedSpecs(car, trimIdx);
        return (
          <span className="font-bold text-[#1E3A8A] tabular-nums">
            {ts.realRangeShort} · {ts.batteryShort}
          </span>
        );
      },
    },
    {
      id: 'q-power-accel',
      group: 'สรุปสเปคไว 14 ข้อสำคัญ',
      label: 'สมรรถนะ (แรงม้า / 0–100 / ขับเคลื่อน)',
      getCompareKey: (car, trimIdx) => String(getTrimResolvedSpecs(car, trimIdx).horsepower),
      winDirection: 'higher',
      winLabel: 'แรงสุด',
      getScore: (car, trimIdx) => getTrimResolvedSpecs(car, trimIdx).horsepower,
      render: (car, trimIdx) => {
        const ts = getTrimResolvedSpecs(car, trimIdx);
        return (
          <div className="tabular-nums">
            <p className="font-bold text-[#0F172A]">
              {ts.horsepower} hp{ts.torqueNm ? ` / ${ts.torqueNm} Nm` : ''} ({ts.driveTag})
            </p>
            <p className="text-xs text-slate-600">
              0–100: {ts.accelShort}{ts.topSpeedShort ? ` · สูงสุด ${ts.topSpeedShort}` : ''}
            </p>
          </div>
        );
      },
    },
    {
      id: 'q-size-clearance',
      group: 'สรุปสเปคไว 14 ข้อสำคัญ',
      label: 'ขนาดรถ / ความสูงใต้ท้องรถ',
      getCompareKey: (car) => String(parseEVMetrics(car).groundClearanceMm),
      winDirection: 'higher',
      winLabel: 'ใต้ท้องสูงสุด',
      getScore: (car) => parseEVMetrics(car).groundClearanceMm,
      render: (car) => {
        const m = parseEVMetrics(car);
        return (
          <div className="tabular-nums">
            <p className="font-bold text-[#0F172A]">
              ยาว {(m.lengthMm / 1000).toFixed(2)} ม. × กว้าง {(m.widthMm / 1000).toFixed(2)} ม. × สูง {(m.heightMm / 1000).toFixed(2)} ม.
            </p>
            <p className="text-xs text-slate-600">
              ใต้ท้อง {m.groundClearanceMm} มม.{m.turningRadiusM ? ` · วงเลี้ยว ${m.turningRadiusM} ม.` : ''}
            </p>
          </div>
        );
      },
    },
    {
      id: 'q-footwell',
      group: 'สรุปสเปคไว 14 ข้อสำคัญ',
      label: 'ความยาวที่วางขา & ที่วางเท้าเบาะหลัง (Legroom)',
      getCompareKey: (car) => `${getCabinSpaceMetrics(car).rearLegroomCm}|${getCabinSpaceMetrics(car).footwellWidthCm}`,
      winDirection: 'higher',
      winLabel: 'วางขาหลังยาวสุด',
      getScore: (car) => getCabinSpaceMetrics(car).rearLegroomCm,
      render: (car) => {
        const cm = getCabinSpaceMetrics(car);
        return (
          <div className="tabular-nums">
            <p className="font-extrabold text-[#1E3A8A]">
              ยาววางขา ~{cm.rearLegroomCm} ซม. (เข่า ~{cm.rearKneeRoomCm} ซม.)
            </p>
            <p className="text-xs text-slate-600">
              วางเท้ากว้าง ~{cm.footwellWidthCm} × ลึก ~{cm.footwellDepthCm} ซม. · {cm.canTuckFeetUnderFrontSeat ? 'สอดเท้าได้' : 'ช่องเท้าตื้น'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'q-dc',
      group: 'สรุปสเปคไว 14 ข้อสำคัญ',
      label: 'ชาร์จข้างนอก DC (กี่นาที / กี่บาท)',
      getCompareKey: (car, trimIdx) => `${getTrimResolvedSpecs(car, trimIdx).dcPeakKw}|${getTrimResolvedSpecs(car, trimIdx).dcTimeText}`,
      winDirection: 'higher',
      winLabel: 'ชาร์จ DC ไวสุด',
      getScore: (car, trimIdx) => {
        const ts = getTrimResolvedSpecs(car, trimIdx);
        return ts.supportsDc ? ts.dcPeakKw : null;
      },
      render: (car, trimIdx) => {
        const ts = getTrimResolvedSpecs(car, trimIdx);
        const c = getChargingSummary(car, trimIdx);
        return (
          <div className="tabular-nums">
            <p className={`font-extrabold ${ts.supportsDc ? 'text-[#1E3A8A]' : 'text-amber-700'}`}>
              {ts.supportsDc ? `${ts.dcPeakKw} kW · ${ts.dcTimeText}` : 'ไม่รองรับ DC (AC เท่านั้น)'}
            </p>
            {ts.supportsDc && (
              <p className="text-xs text-slate-600 mt-0.5">
                ค่าไฟ 20–80% ~{c.dcCost20To80Baht} บ. (เต็ม ~{c.dcCostFullBaht} บ.)
              </p>
            )}
          </div>
        );
      },
    },
    {
      id: 'q-home-ac',
      group: 'สรุปสเปคไว 14 ข้อสำคัญ',
      label: 'ชาร์จที่บ้าน AC (กี่นาที / กี่บาท)',
      getCompareKey: (car, trimIdx) => String(getChargingSummary(car, trimIdx).home20To80Minutes),
      winDirection: 'lower',
      winLabel: 'ชาร์จบ้านจบไวสุด',
      getScore: (car, trimIdx) => getChargingSummary(car, trimIdx).home20To80Minutes,
      render: (car, trimIdx) => {
        const c = getChargingSummary(car, trimIdx);
        return (
          <div className="tabular-nums">
            <p className="font-bold text-emerald-800">
              {c.homeAcKw} kW · 20–80% {c.home20To80Text}
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              TOU ~{c.homeTou20To80Baht} บ. (เต็ม ~{c.homeTouFullBaht} บ.) · ปกติ ~{c.homeNormal20To80Baht} บ.
            </p>
          </div>
        );
      },
    },
    {
      id: 'q-trunk-frunk',
      group: 'สรุปสเปคไว 14 ข้อสำคัญ',
      label: 'ท้ายรถ & ช่องเก็บของหน้า (Frunk)',
      getCompareKey: (car) => String(parseEVMetrics(car).trunkLiters ?? car.rearAndCargo.trunkCapacity),
      winDirection: 'higher',
      winLabel: 'ท้ายจุเยอะสุด',
      getScore: (car) => parseEVMetrics(car).trunkLiters,
      render: (car) => {
        const s = getConciseEVSummary(car);
        return (
          <div className="space-y-1 tabular-nums">
            <p className="font-bold text-[#0F172A]">{s.trunkShort}</p>
            <BinaryBadge item={getBinaryItem(car, 'frunk')} />
          </div>
        );
      },
    },
    {
      id: 'q-rear-ac',
      group: 'สรุปสเปคไว 14 ข้อสำคัญ',
      label: 'ช่องแอร์ด้านหลัง',
      getCompareKey: (car) => String(getBinaryItem(car, 'rear-ac')?.has ?? false),
      render: (car) => <BinaryBadge item={getBinaryItem(car, 'rear-ac')} />,
    },
    {
      id: 'q-roof-shade',
      group: 'สรุปสเปคไว 14 ข้อสำคัญ',
      label: 'ม่านบังแดดหลังคาไฟฟ้า',
      getCompareKey: (car) => `${getBinaryItem(car, 'roof-shade')?.has}|${getBinaryItem(car, 'roof-shade')?.shortNote ?? ''}`,
      render: (car) => <BinaryBadge item={getBinaryItem(car, 'roof-shade')} />,
    },
    {
      id: 'q-tailgate',
      group: 'สรุปสเปคไว 14 ข้อสำคัญ',
      label: 'ฝาท้ายไฟฟ้า',
      getCompareKey: (car) => String(getBinaryItem(car, 'power-tailgate')?.has ?? false),
      render: (car) => <BinaryBadge item={getBinaryItem(car, 'power-tailgate')} />,
    },
    {
      id: 'q-carplay',
      group: 'สรุปสเปคไว 14 ข้อสำคัญ',
      label: 'CarPlay / Android Auto',
      getCompareKey: (car) => String(getBinaryItem(car, 'carplay')?.has ?? false),
      render: (car) => <BinaryBadge item={getBinaryItem(car, 'carplay')} />,
    },
    {
      id: 'q-v2l',
      group: 'สรุปสเปคไว 14 ข้อสำคัญ',
      label: 'จ่ายไฟนอกรถ 220V (V2L)',
      getCompareKey: (car) => `${getBinaryItem(car, 'v2l')?.has}|${getBinaryItem(car, 'v2l')?.shortNote ?? ''}`,
      render: (car) => <BinaryBadge item={getBinaryItem(car, 'v2l')} />,
    },
    {
      id: 'q-verdict',
      group: 'สรุปสเปคไว 14 ข้อสำคัญ',
      label: 'ข้อดี · ข้อเสียหลัก',
      getCompareKey: (car) => car.id,
      render: (car) => {
        const s = getConciseEVSummary(car);
        return (
          <div className="space-y-1 text-xs sm:text-[13px]">
            <p className="text-slate-800">
              <strong className="text-emerald-700">ข้อดี: </strong>
              {s.shortPro}
            </p>
            <p className="text-slate-700">
              <strong className="text-amber-700">ข้อเสีย: </strong>
              {s.shortCon}
            </p>
          </div>
        );
      },
    },
  ];

  // Clean zero-bloat category filter tabs
  const categoryFilterOptions: { id: string; label: string }[] = [
    { id: 'quick', label: 'สรุปสเปคไว 14 ข้อ (แนะนำ)' },
    { id: 'สมรรถนะ & ขนาดตัวถัง', label: 'สมรรถนะ & ขนาด (12)' },
    { id: 'การชาร์จบ้าน & ข้างนอก', label: 'เวลาชาร์จ & ค่าไฟ (4)' },
    { id: 'ฟีเจอร์ (มี / ไม่มี)', label: 'ฟีเจอร์ มี/ไม่มี (18)' },
    { id: 'จุดใช้งานจริงที่สำคัญ', label: 'จุดใช้งานสำคัญ (6)' },
    { id: 'ข้อดี · ข้อเสีย', label: 'ข้อดี · ข้อเสีย' },
    { id: 'all', label: `ดูครบทั้งหมด (${rows.length} ข้อ)` },
  ];

  const activeSourceRows = activeGroupFilter === 'quick' ? quickRows : rows;

  const rowDiffFlags = activeSourceRows.map((row) => {
    if (selectedCars.length <= 1) return true;
    const keys = new Set(selectedCars.map((car) => row.getCompareKey(car, getTrimIdx(car))));
    return keys.size > 1;
  });

  const diffCount = rowDiffFlags.filter(Boolean).length;
  const visibleRows = activeSourceRows.filter((row, i) => {
    if (showDiffOnly && !rowDiffFlags[i]) return false;
    if (activeGroupFilter === 'quick') return true;
    if (activeGroupFilter !== 'all' && row.group !== activeGroupFilter) return false;
    return true;
  });

  const currentAngleObj = ANGLE_TABS.find((t) => t.id === photoAngle) ?? ANGLE_TABS[0];

  const labelColWidth = 220;
  const carColMinWidth = 250;
  const totalTableMinWidth = labelColWidth + selectedCars.length * carColMinWidth;

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
              เปรียบเทียบรถ EV ชนกัน (สูงสุด 4 รุ่น จากทั้งหมด {FULL_EV_CATALOG.length} รุ่น)
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              เทียบภาพ 9 มุม (รวมเปิดกระโปรงหน้า คอนโซลกลาง หลังไปหน้า) ผังที่วางเท้าห้องโดยสาร เวลาชาร์จบ้าน/นอกบ้าน และฟีเจอร์ มี/ไม่มี
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {compareIds.length < 4 && (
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

      {selectedCars.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-4">
          <p className="text-base font-bold text-[#0F172A]">ยังไม่ได้เลือกรุ่นรถสำหรับเปรียบเทียบ</p>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            กดปุ่ม &ldquo;เทียบ&rdquo; จากหน้าแค็ตตาล็อก เลือกรุ่นจากช่องด้านบน หรือเลือกชุดเปรียบเทียบยอดฮิตเพื่อดูสเปคชนกันสูงสุด 4 รุ่น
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
        <>
          {/* 1. Diff-Aware Spec Table with Collapsible Sticky 9-Angle Photo Header */}
          <section className="bg-white border border-slate-200/90 rounded-2xl shadow-2xs">
            <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 rounded-t-2xl shadow-2xs">
              {/* Row A: 9-Angle Switcher + Diff Toggle + Collapse Toggle */}
              <div className="px-4 py-3 bg-[#F8FAFC] border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 rounded-t-2xl">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full">
                  <span className="text-xs font-semibold text-slate-500 whitespace-nowrap mr-1 hidden sm:inline">
                    มุมภาพ (9 มุม):
                  </span>
                  {ANGLE_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPhotoAngle(tab.id)}
                      className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        photoAngle === tab.id
                          ? 'bg-[#1E3A8A] text-white'
                          : 'bg-white text-slate-600 border border-slate-200 hover:text-[#0F172A]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {selectedCars.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setShowDiffOnly((v) => !v)}
                      className={`px-3 py-1.5 inline-flex items-center gap-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                        showDiffOnly
                          ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>
                        {showDiffOnly
                          ? `โชว์เฉพาะจุดต่าง (${diffCount}/${activeSourceRows.length})`
                          : 'โชว์เฉพาะจุดต่าง'}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsPhotoBarCompact((v) => !v)}
                    className="px-3 py-1.5 inline-flex items-center gap-1 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    aria-expanded={!isPhotoBarCompact}
                  >
                    {isPhotoBarCompact ? (
                      <>
                        <ChevronDown className="w-3.5 h-3.5" />
                        <span>แสดงรูปรถ</span>
                      </>
                    ) : (
                      <>
                        <ChevronUp className="w-3.5 h-3.5" />
                        <span>พับย่อแถบรูป</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Row A2: Quick Category Filter Tabs */}
              <div className="px-4 py-2.5 bg-white border-b border-slate-200 flex items-center gap-2 overflow-x-auto no-scrollbar">
                <span className="text-xs font-bold text-slate-500 whitespace-nowrap mr-1">
                  หมวดเทียบ:
                </span>
                {categoryFilterOptions.map((cat) => {
                  const active = activeGroupFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveGroupFilter(cat.id)}
                      className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#0F172A] text-white border-[#0F172A]'
                          : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {/* Row B: Horizontally Synced Sticky Car Columns */}
              <div
                ref={stickyScrollRef}
                onScroll={() => handleSyncScroll('sticky')}
                className="overflow-x-auto no-scrollbar"
              >
                <div
                  className="grid"
                  style={{
                    minWidth: `${totalTableMinWidth}px`,
                    gridTemplateColumns: `${labelColWidth}px repeat(${selectedCars.length}, minmax(${carColMinWidth}px, 1fr))`,
                  }}
                >
                  <div className="px-4 py-3 bg-[#F8FAFC] border-r border-slate-200 flex flex-col justify-between sticky left-0 z-20">
                    <div>
                      <p className="text-xs font-bold text-[#0F172A]">เปรียบเทียบสเปค</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {isPhotoBarCompact
                          ? `มุม: ${currentAngleObj.label}`
                          : 'สลับดูได้ครบทั้ง 9 มุมขณะเลื่อนตาราง'}
                      </p>
                    </div>
                    {!isPhotoBarCompact && (
                      <p className="text-[11px] text-[#1E3A8A] font-medium mt-2">
                        คลิกที่รูปรถเพื่อขยายเต็มจอ 9 มุม
                      </p>
                    )}
                  </div>

                  {selectedCars.map((car, slotIdx) => {
                    const trimIdx = getTrimIdx(car);
                    const activeTrim = getTrimResolvedSpecs(car, trimIdx);
                    return (
                      <div
                        key={car.id}
                        className={`border-r border-slate-200 last:border-r-0 bg-white ${
                          isPhotoBarCompact ? 'px-3 py-2' : 'p-3'
                        }`}
                      >
                        {isPhotoBarCompact ? (
                          <div className="flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#0F172A] truncate">{car.name}</p>
                              <p className="text-[11px] font-bold text-[#D97706] tabular-nums truncate">
                                {activeTrim.name}: {formatTHB(activeTrim.promoPrice)}
                              </p>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => onOpenLightbox(car, currentAngleObj.idx)}
                                className="w-7 h-7 inline-flex items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:text-[#1E3A8A] hover:border-[#1E3A8A] transition-colors cursor-pointer"
                                title={`ดูรูป ${car.name} (${currentAngleObj.label})`}
                                aria-label={`ขยายดูรูป ${car.name}`}
                              >
                                <ZoomIn className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemove(car.id)}
                                className="w-7 h-7 inline-flex items-center justify-center rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                                aria-label={`ลบ ${car.name}`}
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-1.5">
                              <select
                                value={car.id}
                                onChange={(e) => handleReplace(slotIdx, e.target.value)}
                                aria-label={`เปลี่ยนรุ่นรถช่องที่ ${slotIdx + 1}`}
                                className="flex-1 min-w-0 h-8 px-2 text-xs font-bold text-[#0F172A] bg-[#F8FAFC] border border-slate-200 rounded-md focus:outline-none focus:border-[#1E3A8A] cursor-pointer"
                              >
                                {FULL_EV_CATALOG.map((opt) => {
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

                            {car.trims.length > 1 && (
                              <select
                                value={trimIdx}
                                onChange={(e) =>
                                  setSelectedTrimByCarId((prev) => ({
                                    ...prev,
                                    [car.id]: Number(e.target.value),
                                  }))
                                }
                                aria-label={`เลือกรุ่นย่อยของ ${car.name}`}
                                className="w-full h-7 px-2 text-[11px] font-bold text-[#1E3A8A] bg-blue-50/60 border border-blue-200/80 rounded-md focus:outline-none focus:border-[#1E3A8A] cursor-pointer"
                              >
                                {car.trims.map((trim, tIdx) => (
                                  <option key={trim.name} value={tIdx}>
                                    {trim.name} ({new Intl.NumberFormat('th-TH').format(trim.promoPrice)} บ.)
                                  </option>
                                ))}
                              </select>
                            )}

                            <button
                              type="button"
                              onClick={() => onOpenLightbox(car, currentAngleObj.idx)}
                              className="relative block w-full rounded-lg overflow-hidden border border-slate-200 cursor-zoom-in group"
                              title="คลิกเพื่อขยายภาพเต็มจอ 9 มุม"
                            >
                              <SmartCarImage
                                src={car.images[photoAngle] ?? ''}
                                alt={`${car.name} — ${currentAngleObj.label}`}
                                brand={car.brand}
                                modelName={car.name}
                                angleLabel={currentAngleObj.label}
                                className="h-[112px] sm:h-[132px]"
                                imgClassName="object-cover group-hover:scale-[1.03]"
                                fallbackRender={
                                  currentAngleObj.schematicKey ? (
                                    <EVAngleSchematic
                                      car={car}
                                      angle={currentAngleObj.schematicKey}
                                    />
                                  ) : undefined
                                }
                              />
                            </button>

                            <div className="flex items-center justify-between gap-2 text-[11px]">
                              <span className="font-extrabold text-[#D97706] tabular-nums">
                                {formatTHB(activeTrim.promoPrice)}
                              </span>
                              <button
                                type="button"
                                onClick={() => onOpenDetail(car)}
                                className="inline-flex items-center gap-1 font-semibold text-[#1E3A8A] hover:underline whitespace-nowrap cursor-pointer"
                              >
                                <Eye className="w-3 h-3" />
                                <span>ดูหน้าเต็ม</span>
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* SPEC COMPARISON ROWS */}
            <div
              ref={tableScrollRef}
              onScroll={() => handleSyncScroll('table')}
              className="overflow-x-auto portal-scroll rounded-b-2xl"
            >
              <div
                style={{ minWidth: `${totalTableMinWidth}px` }}
                className="divide-y divide-slate-200/90 text-[13.5px] sm:text-sm leading-relaxed"
              >
                {visibleRows.map((row, idx) => {
                  const showGroupHeader = idx === 0 || visibleRows[idx - 1].group !== row.group;

                  let bestScore: number | null = null;
                  if (selectedCars.length > 1 && row.getScore && row.winDirection) {
                    const scores = selectedCars
                      .map((c) => row.getScore!(c, getTrimIdx(c)))
                      .filter((v): v is number => v !== null && v > 0);
                    const distinctScores = new Set(scores);
                    if (scores.length >= 2 && distinctScores.size > 1) {
                      bestScore =
                        row.winDirection === 'higher' ? Math.max(...scores) : Math.min(...scores);
                    }
                  }

                  return (
                    <div
                      key={row.id}
                      className="grid hover:bg-slate-50/70 transition-colors"
                      style={{
                        gridTemplateColumns: `${labelColWidth}px repeat(${selectedCars.length}, minmax(${carColMinWidth}px, 1fr))`,
                      }}
                    >
                      <div className="p-4 bg-[#F8FAFC] font-bold text-slate-800 sticky left-0 z-10 border-r border-slate-200/90">
                        {showGroupHeader && (
                          <span className="block text-xs font-extrabold text-[#1E3A8A] mb-1">
                            {row.group}
                          </span>
                        )}
                        {row.label}
                      </div>

                      {selectedCars.map((car) => {
                        const trimIdx = getTrimIdx(car);
                        const score = row.getScore ? row.getScore(car, trimIdx) : null;
                        const isWinner =
                          bestScore !== null && score !== null && score === bestScore;

                        return (
                          <div
                            key={car.id}
                            className={`p-4 text-[#0F172A] border-r border-slate-200/90 last:border-r-0 ${
                              isWinner ? 'bg-emerald-50/40' : ''
                            }`}
                          >
                            {isWinner && row.winLabel && (
                              <span className="block text-xs font-bold text-emerald-700 mb-1">
                                ★ {row.winLabel}
                              </span>
                            )}
                            {row.render(car, trimIdx)}
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 2. Interactive Cabin Interior Space & Footwell Comparator */}
          <CabinSpaceComparator cars={selectedCars} />

          {/* 3. Visual Scale Studio (Parking Bay 1:1 + Side Height Profile + Spec Bars) */}
          <VisualScaleComparator cars={selectedCars} />

          {/* 4. Multi-Car Thailand Highway Trip & DC Charging Simulator */}
          <TripChargingSimulator
            cars={selectedCars}
            title={`จำลองทริปต่างจังหวัด & เวลาชาร์จจริง (${selectedCars.length} รุ่นที่เลือก)`}
            subtitle="เปรียบเทียบให้เห็นชัดว่าคันไหนวิ่งรวดเดียวถึง หรือแวะชาร์จ DC น้อยรอบกว่าและถึงปลายทางไวกว่ากัน"
          />
        </>
      )}
    </div>
  );
}
