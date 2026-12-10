import { formatTHB, getEVComputedMeta, type EVModel } from './evData';
import { parseEVMetrics } from './evMetrics';
import type { EVPracticalAudit } from './evSub2MCatalog';

export interface EVTrimChargingBreakdown {
  trimName: string;
  promoPrice: number;
  batteryKwh: number;
  fullChargeHours1Phase7Kw: number;
  daily20To80Hours1Phase7Kw: number;
  fullChargeHours3Phase11Kw: number | null;
  daily20To80Hours3Phase11Kw: number | null;
  cost20To80TouBaht: number;
  costFullChargeTouBaht: number;
  cost20To80NormalBaht: number;
  costFullChargeNormalBaht: number;
  cost20To80PublicDcBaht: number;
  costFullChargePublicDcBaht: number;
}

export interface EVHomeChargingBreakdown {
  /** Whether the wallbox is included for free or needs to be purchased */
  isWallboxIncludedFree: boolean;
  /** Wallbox hardware + standard installation price text */
  wallboxHardwareAndInstallPriceText: string;
  /** Estimated out-of-pocket cost for home electrical sub-board (ตู้ไฟแยกวงจร EV + เบรกเกอร์ RCBO + สายไฟ + มิเตอร์ TOU) */
  electricalCabinetAndMeterSetupCostText: string;
  /** Max AC charging power supported by the car's On-Board Charger (OBC) in kW */
  carMaxAcKw: number;
  /** Whether the car supports 3-Phase 11 kW AC charging */
  supports3Phase11Kw: boolean;
  /** Recommended home wallbox output specification (e.g. 7.4 kW 1-Phase 32A or 11 kW 3-Phase 16A) */
  wallboxOutputSpec: string;
  /** Explicit comparison between 1-Phase 30(100)A and 3-Phase 15(45)A home meter */
  phaseComparisonDetail: string;
  /** Exact charge port position on the vehicle body + garage parking/mounting tip */
  chargePortPosition: string;
  /** Short badge for charge port location */
  chargePortShortBadge: string;
  /** Usable battery capacity in kWh (primary/max trim) */
  batteryKwh: number;
  /** Time to charge 0-100% on home AC (hours) */
  fullChargeHoursAc: number;
  /** Time to charge 20-80% on home AC (hours) */
  daily20To80HoursAc: number;
  /** Cost per 0-100% full charge on TOU Off-Peak meter (~3.10 THB/kWh incl. Ft, VAT & 8% charging loss) */
  costFullChargeTouBaht: number;
  /** Cost per 20-80% daily charge on TOU Off-Peak meter */
  cost20To80TouBaht: number;
  /** Cost per 0-100% full charge on normal progressive home meter (~4.55 THB/kWh incl. Ft, VAT & 8% loss) */
  costFullChargeNormalBaht: number;
  /** Cost per 20-80% charge on normal home meter */
  cost20To80NormalBaht: number;
  /** Cost per 0-100% full charge at public DC Fast Charger (~7.90 THB/kWh) */
  costFullChargePublicDcBaht: number;
  /** Cost per 20-80% charge at public DC Fast Charger */
  cost20To80PublicDcBaht: number;
  /** Real energy cost per km on TOU Off-Peak (THB/km) */
  costPerKmTouBaht: number;
  /** Real energy cost per km on Normal meter (THB/km) */
  costPerKmNormalBaht: number;
  /** Per-trim charging & cost breakdown */
  trimBreakdowns: EVTrimChargingBreakdown[];
  /** Concise summary string for cards & tables */
  conciseSummary: string;
}

export interface EV30PointItem {
  number: number;
  category:
    | 'มิติการขับจริง วงเลี้ยว ทางลาดชัน และการจัดของ'
    | 'ตู้ไฟชาร์จบ้าน ค่าไฟต่อครั้ง และค่าใช้จ่ายแฝง 5 ปี'
    | 'สรีรศาสตร์และจุดจุกจิกตอนขับขี่ทุกวัน'
    | 'กราฟชาร์จจริง โหมดจอดนอน ลุยน้ำ และแบต 12V'
    | 'ความสบายครอบครัว ผู้สูงอายุ คาร์ซีท และที่วางแก้ว'
    | 'แอปความบันเทิง กุญแจ ความปลอดภัย และสรุปฟันธง';
  title: string;
  shortLabel: string;
  detail: string;
  highlightBadge?: string;
}

export interface EV30PointAudit {
  homeCharging: EVHomeChargingBreakdown;
  items: EV30PointItem[];
  /** Quick simulation metrics used by visual diagrams */
  simMetrics: {
    uTurnRoadWidthNeededM: number;
    uTurnTwoLaneVerdict: string;
    rampScrapeRiskLevel: 'ต่ำมาก (ปลอดภัย)' | 'ปานกลาง (ชะลอเมื่อนั่งเต็ม)' | 'สูง (ต้องหยอดเอียงขึ้น)';
    approachAngleEstDeg: number;
    breakoverAngleEstDeg: number;
    tailgateOpenHeightMm: number;
    fits28InchSuitcases: number;
    fits20InchSuitcases: number;
    fitsStrollerAndGolfBag: string;
    wadingDepthCm: number;
    tireSizeAndSetPrice: string;
    insuranceYear1Range: string;
  };
}

function parseAcKw(chargingText: string, carId: string): number {
  if (/wuling-air-ev/.test(carId)) return 6.6;
  if (/changan-lumin/.test(carId)) return 3.3;
  const acMatch = chargingText.match(/AC\s*(?:สูงสุด)?\s*(\d+(?:\.\d+)?)\s*kW/i);
  if (acMatch) {
    return Number(acMatch[1]);
  }
  if (/11\s*kW/i.test(chargingText)) return 11;
  if (/6\.6\s*kW/i.test(chargingText)) return 6.6;
  return 7.0;
}

function getExactChargePortInfo(carId: string): { shortBadge: string; fullDetail: string } {
  if (/mg-zs-ev|mg-es|omoda-c5-ev|omoda-4-ev|neta-v|wuling-air|changan-lumin|chery-q/.test(carId)) {
    return {
      shortBadge: 'ด้านหน้ารถ (กระจังหน้า)',
      fullDetail:
        'ฝาชาร์จอยู่ด้านหน้ารถ (บริเวณกระจังหน้า) — แนะนำให้หันหน้ารถเข้าหาผนังโรงรถแล้วติดตู้ Wallbox ไว้ที่ผนังด้านหน้ารถ สายชาร์จจะสั้นและเสียบง่ายที่สุด (แต่ถ้าไปชาร์จปั๊มสาธารณะต้องเอาหน้ารถพุ่งเข้าซอง)',
    };
  }
  if (/byd-dolphin|byd-atto-3|byd-atto-2|byd-atto-1|byd-m6|gac-aion-ut|gac-aion-y-plus|gac-aion-es|geely-ex5|gwm-ora-5-plus-ev|jaecoo-5-ev|neta-x/.test(carId)) {
    return {
      shortBadge: 'แก้มหน้าขวา (ฝั่งคนขับ)',
      fullDetail:
        'ฝาชาร์จอยู่บริเวณแก้มหน้าขวา (เหนือซุ้มล้อหน้าฝั่งคนขับ) — ลงจากฝั่งคนขับแล้วหยิบหัวชาร์จเสียบได้ทันที แนะนำติดตู้ Wallbox ไว้ที่เสาหรือผนังฝั่งขวาค่อนไปทางหน้ารถ',
    };
  }
  if (/ora-good-cat|ora-07|gac-aion-v|hyptec-ht|jaecoo-6-ev|mg-urban|changan-nevo-q05|geely-ex2|leapmotor-b03x|vinfast-vf5|wuling-binguo/.test(carId)) {
    return {
      shortBadge: 'แก้มหน้าซ้าย (ฝั่งคนนั่ง)',
      fullDetail:
        'ฝาชาร์จอยู่บริเวณแก้มหน้าซ้าย (เหนือซุ้มล้อหน้าฝั่งผู้โดยสาร) — ข้อดีคือเวลาจอดเทียบฟุตบาทริมถนนฝั่งซ้ายจะเสียบสายชาร์จง่ายมาก ส่วนที่บ้านแนะนำติดตู้ Wallbox ที่ผนังฝั่งซ้ายค่อนไปทางหน้ารถ',
    };
  }
  if (
    /tesla-|mg4-|mg-s5-|mg-maxus|mg-cyberster|deepal-|volvo-ex30|zeekr-x|nio-firefly|mini-|bmw-|hyundai-ioniq|kia-ev5|leapmotor-c10|smart-|honda-e-n1/.test(
      carId
    )
  ) {
    return {
      shortBadge: 'แก้มหลังซ้าย (ฝั่งคนนั่ง)',
      fullDetail:
        'ฝาชาร์จอยู่บริเวณแก้มท้ายซ้าย (ฝั่งผู้โดยสารด้านหลัง) — เวลาถอยหลังเข้าซองจอดตามสถานีชาร์จ DC หรือที่บ้าน สายชาร์จจะดึงมาเสียบถึงทันทีโดยไม่ต้องอ้อมหน้ารถ แนะนำติดตู้ Wallbox ที่ผนังด้านหลังหรือเสาฝั่งซ้ายของโรงรถ',
    };
  }
  return {
    shortBadge: 'แก้มหลังขวา (ฝั่งคนขับ)',
    fullDetail:
      'ฝาชาร์จอยู่บริเวณแก้มท้ายขวา (ฝั่งคนขับด้านหลัง) — สะดวกมากสำหรับคนขับเพราะเปิดประตูลงมาแล้วเดินถอยหลัง 2 ก้าวเสียบสายชาร์จได้เลย แนะนำถอยหลังเข้าซองจอดและติดตู้ Wallbox ไว้ที่ผนังฝั่งขวาด้านในโรงรถ',
  };
}

function buildTrimBreakdowns(
  car: EVModel,
  defaultKwh: number,
  carMaxAcKw: number
): EVTrimChargingBreakdown[] {
  const efficiencyMultiplier = 1.08;
  const touOffPeakRate = 3.1;
  const normalHomeRate = 4.55;
  const publicDcRate = 7.9;

  // Extract all distinct kWh numbers mentioned in battery text
  const batteryMatches = Array.from(
    car.powerAndBattery.battery.matchAll(/(\d+(?:\.\d+)?)\s*kWh/gi),
    (m) => Number(m[1])
  ).filter((n) => n >= 15 && n <= 135);
  const uniqueKwhs = Array.from(new Set(batteryMatches)).sort((a, b) => a - b);

  const supports3Phase = carMaxAcKw >= 10.5;
  const onePhaseKw = Math.min(carMaxAcKw, 7.0) * 0.94;
  const threePhaseKw = supports3Phase ? carMaxAcKw * 0.94 : null;

  return car.trims.map((trim, idx) => {
    // Check if trim name or note directly mentions kWh
    const directMatch = (trim.name + ' ' + trim.note).match(/(\d+(?:\.\d+)?)\s*kWh/i);
    let trimKwh = defaultKwh;
    if (directMatch) {
      trimKwh = Number(directMatch[1]);
    } else if (uniqueKwhs.length > 1) {
      if (/Standard|เริ่มต้น|Dynamic|410|400|Pro|Lite/i.test(trim.name)) {
        trimKwh = uniqueKwhs[0];
      } else if (/Extended|Long|Performance|AWD|510|520|Max|Ultra/i.test(trim.name)) {
        trimKwh = uniqueKwhs[uniqueKwhs.length - 1];
      } else {
        trimKwh = uniqueKwhs[Math.min(idx, uniqueKwhs.length - 1)];
      }
    } else if (uniqueKwhs.length === 1) {
      trimKwh = uniqueKwhs[0];
    }

    const gridFull = trimKwh * efficiencyMultiplier;
    const grid20To80 = gridFull * 0.6;

    return {
      trimName: trim.name,
      promoPrice: trim.promoPrice,
      batteryKwh: trimKwh,
      fullChargeHours1Phase7Kw: Number((trimKwh / Math.max(2.0, onePhaseKw)).toFixed(1)),
      daily20To80Hours1Phase7Kw: Number(((trimKwh * 0.6) / Math.max(2.0, onePhaseKw)).toFixed(1)),
      fullChargeHours3Phase11Kw: threePhaseKw
        ? Number((trimKwh / threePhaseKw).toFixed(1))
        : null,
      daily20To80Hours3Phase11Kw: threePhaseKw
        ? Number(((trimKwh * 0.6) / threePhaseKw).toFixed(1))
        : null,
      cost20To80TouBaht: Math.round(grid20To80 * touOffPeakRate),
      costFullChargeTouBaht: Math.round(gridFull * touOffPeakRate),
      cost20To80NormalBaht: Math.round(grid20To80 * normalHomeRate),
      costFullChargeNormalBaht: Math.round(gridFull * normalHomeRate),
      cost20To80PublicDcBaht: Math.round(grid20To80 * publicDcRate),
      costFullChargePublicDcBaht: Math.round(gridFull * publicDcRate),
    };
  });
}

export function buildEVHomeChargingBreakdown(
  car: EVModel,
  practicalAudit: EVPracticalAudit
): EVHomeChargingBreakdown {
  const metrics = parseEVMetrics(car);
  const batteryKwh = metrics.batteryKwh || 50;
  const carMaxAcKw = parseAcKw(car.powerAndBattery.charging, car.id);
  const supports3Phase11Kw = carMaxAcKw >= 10.5;

  // Charging efficiency factor (~92% OBC efficiency => ~1.08x grid energy drawn)
  const efficiencyMultiplier = 1.08;
  const touOffPeakRate = 3.1; // ~2.63 base + Ft + VAT 7%
  const normalHomeRate = 4.55; // ~4.18 base + Ft + VAT 7%
  const publicDcRate = 7.9; // Average PTT EV Station / EA / PEA Peak DC rate

  const gridKwhFull = batteryKwh * efficiencyMultiplier;
  const gridKwh20To80 = gridKwhFull * 0.6;

  const costFullChargeTouBaht = Math.round(gridKwhFull * touOffPeakRate);
  const cost20To80TouBaht = Math.round(gridKwh20To80 * touOffPeakRate);
  const costFullChargeNormalBaht = Math.round(gridKwhFull * normalHomeRate);
  const cost20To80NormalBaht = Math.round(gridKwh20To80 * normalHomeRate);
  const costFullChargePublicDcBaht = Math.round(gridKwhFull * publicDcRate);
  const cost20To80PublicDcBaht = Math.round(gridKwh20To80 * publicDcRate);

  const effectiveAcKw = Math.max(2.0, carMaxAcKw * 0.94);
  const fullChargeHoursAc = Number((batteryKwh / effectiveAcKw).toFixed(1));
  const daily20To80HoursAc = Number(((batteryKwh * 0.6) / effectiveAcKw).toFixed(1));

  const realCityOrMixedKm = Math.max(160, metrics.realCityRangeKm || metrics.realHighwayRangeKm || 350);
  const costPerKmTouBaht = Number((costFullChargeTouBaht / realCityOrMixedKm).toFixed(2));
  const costPerKmNormalBaht = Number((costFullChargeNormalBaht / realCityOrMixedKm).toFixed(2));

  const isTesla = /tesla-/.test(car.id);
  const isMicro = /wuling-air-ev|changan-lumin|chery-q/.test(car.id);
  const isDeepPromoNoWallbox =
    isTesla || /mg-urban|neta-v-ii/.test(car.id) || /ไม่แถม/.test(practicalAudit.homeChargerCost);

  const isWallboxIncludedFree = !isDeepPromoNoWallbox && !isMicro;

  let wallboxHardwareAndInstallPriceText: string;
  if (isTesla) {
    wallboxHardwareAndInstallPriceText =
      'ไม่แถมเครื่องชาร์จบ้าน! ต้องซื้อ Tesla Wall Connector ราคา 23,000 บาท + ค่าช่างมาตรฐานติดตั้งเดินสายไฟ 9,000–16,000 บาท (รวมจ่ายจริง ~32,000–39,000 บาท)';
  } else if (isMicro) {
    wallboxHardwareAndInstallPriceText =
      'แถมสายชาร์จพกพา (Portable Charger 2.0–3.3 kW) เสียบเต้ารับกราวด์ที่บ้านได้ (ค่าเดินปลั๊กเฉพาะ EV + เบรกเกอร์กันดูด ~3,500–6,500 บาท หรือซื้อตู้ Wallbox 7 kW ติดเพิ่ม ~14,000–18,000 บาท)';
  } else if (isDeepPromoNoWallbox) {
    wallboxHardwareAndInstallPriceText =
      'ราคาโปรหั่นส่วนลดหนักบางดีลเลอร์ไม่แถม Wallbox (หากซื้อตู้ Wallbox 7.4 kW แบรนด์มาตรฐานพร้อมติดตั้งเดินสาย 20 ม. ราคา ~18,000–25,000 บาท)';
  } else {
    wallboxHardwareAndInstallPriceText =
      'แถมฟรี! ตู้ชาร์จบ้าน (Home Wallbox 7.4 kW) มูลค่า ~25,000–35,000 บาท พร้อมบริการช่างติดตั้งมาตรฐานและสายไฟฟรี 20–30 เมตรแรก';
  }

  const electricalCabinetAndMeterSetupCostText =
    carMaxAcKw >= 11
      ? 'ตู้ไฟแยกวงจร EV (Consumer Unit + เบรกเกอร์กันดูด RCBO Type B/A + กันฟ้าผ่า Surge Protection) มักรวมในแพ็กเกจติดตั้งมาตรฐาน หากเดินสายไฟเกินระยะฟรีคิดเพิ่ม ~350–500 บ./เมตร · ค่าขออัปเกรดมิเตอร์ TOU การไฟฟ้า (MEA/PEA) 1 เฟส 30(100)A ~4,500–6,800 บาท หรือ 3 เฟส 15(45)A ~12,500–16,000 บาท'
      : 'ตู้ไฟย่อยแยกวงจร EV (ตู้ Consumer Unit กันน้ำ + เบรกเกอร์ RCBO 40A ตัดไฟรั่ว + สายเมน THW 6–10 sq.mm.) รวมในชุดติดตั้งมาตรฐาน (หากซื้อตู้เบรกเกอร์แยกเองราคา ~3,500–6,500 บาท) · ค่าขอเปลี่ยนมิเตอร์เป็นแบบ TOU 30(100)A กับการไฟฟ้า (MEA/PEA) ~4,500–6,800 บาท';

  const onePhase20To80H = Number(((batteryKwh * 0.6) / (Math.min(carMaxAcKw, 7.0) * 0.94)).toFixed(1));
  const onePhaseFullH = Number((batteryKwh / (Math.min(carMaxAcKw, 7.0) * 0.94)).toFixed(1));

  const wallboxOutputSpec =
    carMaxAcKw >= 11
      ? `ตัวรถรับไฟ AC สูงสุด ${carMaxAcKw} kW (3 เฟส) — ติดไฟบ้าน 1 เฟส 30(100)A วิ่ง 7 kW ชาร์จ 20–80% ใน ~${onePhase20To80H} ชม. (0–100% ~${onePhaseFullH} ชม.) หรือติดไฟบ้าน 3 เฟส 15(45)A วิ่งเต็ม 11 kW ชาร์จ 20–80% เหลือเพียง ~${daily20To80HoursAc} ชม. (0–100% ~${fullChargeHoursAc} ชม.)`
      : carMaxAcKw >= 6.6
        ? `ตัวรถรับไฟ AC สูงสุด ${carMaxAcKw} kW (1 เฟส 32A) — ใช้มิเตอร์บ้าน 1 เฟส 30(100)A คู่กับตู้ Wallbox 7.4 kW ได้เต็มสปีด! ชาร์จ 20–80% ใช้เวลาเพียง ~${daily20To80HoursAc} ชม. (0–100% ~${fullChargeHoursAc} ชม.) ไม่จำเป็นต้องเสียเงินขอมิเตอร์ 3 เฟส`
        : `ตัวรถรับไฟ AC สูงสุด ${carMaxAcKw} kW (1 เฟส 16A) — ชาร์จไฟบ้าน 20–80% ใช้เวลา ~${daily20To80HoursAc} ชม. (0–100% ~${fullChargeHoursAc} ชม.) ใช้มิเตอร์บ้าน 1 เฟสปกติได้สบาย`;

  const phaseComparisonDetail = supports3Phase11Kw
    ? `รุ่นนี้ชุดแปลงไฟในรถ (OBC) รองรับ 3 เฟส ${carMaxAcKw} kW: ① ถ้าบ้านเป็นมิเตอร์ 1 เฟส 30(100)A ไฟจะเข้าสูงสุด 7.0 kW (ชาร์จ 20–80% ใน ~${onePhase20To80H} ชม. เพียงพอสำหรับเสียบชาร์จข้ามคืน) ② ถ้าบ้านมีมิเตอร์ 3 เฟส 15(45)A และใช้ตู้ Wallbox 11–22 kW ไฟจะเข้าเต็ม ${carMaxAcKw} kW (ชาร์จ 20–80% ไวขึ้นเหลือ ~${daily20To80HoursAc} ชม.)`
    : `รุ่นนี้ชุดแปลงไฟในรถ (OBC) รองรับไฟแบบ 1 เฟส สูงสุด ${carMaxAcKw} kW: ใช้มิเตอร์บ้าน 1 เฟส 30(100)A คู่กับตู้ Wallbox 7.4 kW ก็วิ่งเต็มเพดาน ${carMaxAcKw} kW แล้ว (แม้บ้านจะเป็นไฟ 3 เฟส รถก็จะดึงไฟแค่ 1 เฟส ${carMaxAcKw} kW เท่าเดิม จึงไม่ต้องเสียเงินอัปเกรดเป็นมิเตอร์ 3 เฟส)`;

  const portInfo = getExactChargePortInfo(car.id);
  const trimBreakdowns = buildTrimBreakdowns(car, batteryKwh, carMaxAcKw);

  const conciseSummary = `รับไฟบ้าน AC ${carMaxAcKw} kW (${daily20To80HoursAc} ชม. ได้ 20–80%) · ชาร์จบ้านครั้งละ ~${cost20To80TouBaht} บ. (20–80% มิเตอร์ TOU) หรือชาร์จเต็ม 0–100% ครั้งละ ~${costFullChargeTouBaht} บ. (มิเตอร์ปกติ ~${costFullChargeNormalBaht} บ.) เฉลี่ยกิโลเมตรละ ${costPerKmTouBaht} บาท`;

  return {
    isWallboxIncludedFree,
    wallboxHardwareAndInstallPriceText,
    electricalCabinetAndMeterSetupCostText,
    carMaxAcKw,
    supports3Phase11Kw,
    wallboxOutputSpec,
    phaseComparisonDetail,
    chargePortPosition: portInfo.fullDetail,
    chargePortShortBadge: portInfo.shortBadge,
    batteryKwh,
    fullChargeHoursAc,
    daily20To80HoursAc,
    costFullChargeTouBaht,
    cost20To80TouBaht,
    costFullChargeNormalBaht,
    cost20To80NormalBaht,
    costFullChargePublicDcBaht,
    cost20To80PublicDcBaht,
    costPerKmTouBaht,
    costPerKmNormalBaht,
    trimBreakdowns,
    conciseSummary,
  };
}

export function getEV30PointDeepAudit(
  car: EVModel,
  practicalAudit: EVPracticalAudit
): EV30PointAudit {
  const metrics = parseEVMetrics(car);
  const meta = getEVComputedMeta(car);
  const homeCharging = buildEVHomeChargingBreakdown(car, practicalAudit);

  // Compute spatial & simulation metrics
  const turningRadiusM = metrics.turningRadiusM ?? (metrics.wheelbaseMm >= 2850 ? 5.8 : 5.3);
  // Real curb-to-curb road width needed for a U-turn is roughly (turningRadius * 2) + 0.7m front bumper sweep
  const uTurnRoadWidthNeededM = Number((turningRadiusM * 2 + 0.65).toFixed(1));
  const uTurnTwoLaneVerdict =
    turningRadiusM <= 5.0
      ? `วงเลี้ยวแคบมาก (${turningRadiusM} ม.) กลับรถบนถนน 2 เลนสวนกันหรือซอยแคบ (~10.5 ม.) พ้นในรวดเดียวไม่ต้องถอยแก้`
      : turningRadiusM <= 5.55
        ? `วงเลี้ยวมาตรฐาน (${turningRadiusM} ม.) กลับรถบนถนน 2 เลนที่มีไหล่ทาง (~11.5 ม.) พ้นในทีเดียว แต่ถ้าซอยแคบไม่มีไหล่ทางอาจต้องถอยตั้งลำ 1 จังหวะ`
        : `วงเลี้ยวค่อนข้างกว้าง (${turningRadiusM} ม. จากฐานล้อยาว ${metrics.wheelbaseMm.toLocaleString()} มม.) เวลากลับรถถนน 2 เลนแคบหรือทางวนในตึกจอดรถเก่า ต้องตีวงชิดซ้ายสุดหรือถอยแก้ 1 จังหวะ`;

  const gc = metrics.groundClearanceMm;
  const wb = metrics.wheelbaseMm;
  // Breakover risk depends on ground clearance vs wheelbase length
  const rampScrapeRiskLevel: EV30PointAudit['simMetrics']['rampScrapeRiskLevel'] =
    gc <= 138 || (gc <= 148 && wb >= 2850)
      ? 'สูง (ต้องหยอดเอียงขึ้น)'
      : gc <= 158
        ? 'ปานกลาง (ชะลอเมื่อนั่งเต็ม)'
        : 'ต่ำมาก (ปลอดภัย)';

  const approachAngleEstDeg = gc >= 175 ? 19 : gc >= 160 ? 16 : gc >= 145 ? 14 : 12;
  const breakoverAngleEstDeg =
    gc >= 175 ? 17 : gc >= 160 ? 15 : gc <= 135 && wb >= 2800 ? 10.5 : 13;

  // Tailgate open height estimation based on body height & liftback/SUV tailgate swing
  const isSedanTrunk =
    /Sedan/i.test(car.bodyType) && !/Fastback|Liftback/i.test(car.bodyType + ' ' + car.rearAndCargo.tailgateAndHood);
  const tailgateOpenHeightMm = isSedanTrunk
    ? metrics.heightMm + 320
    : Math.round(metrics.heightMm * 1.24 + 80);

  const trunkL = metrics.trunkLiters ?? 350;
  const fits28InchSuitcases = trunkL >= 500 ? 2 : trunkL >= 360 ? 1 : 0;
  const fits20InchSuitcases =
    trunkL >= 520 ? 3 : trunkL >= 420 ? 2 : trunkL >= 260 ? 2 : trunkL >= 180 ? 1 : 0;
  const fitsStrollerAndGolfBag =
    trunkL >= 470
      ? 'วางรถเข็นเด็กพับแล้ว + กระเป๋าเดินทางใหญ่ 28 นิ้วได้พร้อมกัน และวางถุงกอล์ฟแนวขวางได้โดยไม่ต้องพับเบาะหลัง'
      : trunkL >= 340
        ? 'วางรถเข็นเด็กพับแล้วคู่กับกระเป๋า 20 นิ้วได้สบาย แต่หากจะใส่ถุงกอล์ฟใบยาวต้องพับเบาะหลัง 1 ฝั่ง (60:40)'
        : 'พื้นที่ท้ายรถกะทัดรัด ใส่รถเข็นเด็กพับเล็กหรือกระเป๋า 20 นิ้วได้ 1–2 ใบ หากขนกระเป๋าใหญ่ 28 นิ้วหรือถุงกอล์ฟต้องพับพนักพิงเบาะหลังช่วย';

  const wadingDepthCm =
    /deepal-e07|geely-riddara-rd6|jaecoo-6-ev|chery-v23/.test(car.id)
      ? 55
      : gc >= 165
        ? 40
        : gc >= 145
          ? 30
          : 25;

  const tireSizeAndSetPrice =
    meta.minPromoPrice <= 500000
      ? 'ล้อขนาด 14–16 นิ้ว · ค่าเปลี่ยนยางใหม่ 4 เส้นประหยัดมากเพียง ~7,500–12,500 บาท (หาซื้อยางง่ายทุกจังหวัด)'
      : meta.minPromoPrice <= 900000
        ? 'ล้ออัลลอยขนาด 17–18 นิ้ว · ค่าเปลี่ยนยาง EV/นุ่มเงียบ 4 เส้นเฉลี่ย ~14,000–22,000 บาท (อายุใช้งาน ~35,000–45,000 กม.)'
        : 'ล้ออัลลอยขนาดใหญ่ 19–20 นิ้ว · ค่าเปลี่ยนยางเกรด EV (เช่น Michelin Pilot Sport EV / Continental eContact) 4 เส้นอยู่ที่ ~28,000–44,000 บาท';

  const insuranceYear1Range =
    meta.minPromoPrice <= 550000
      ? 'เบี้ยประกันชั้น 1 ปีถัดไปราว ~15,000–21,000 บาท/ปี (ทุนประกัน ~80% ของราคารถ)'
      : meta.minPromoPrice <= 1000000
        ? 'เบี้ยประกันชั้น 1 ปีถัดไปราว ~21,000–29,000 บาท/ปี (แคมเปญป้ายแดงปีแรกส่วนใหญ่แถมฟรีประกันชั้น 1 พร้อม พ.ร.บ.)'
        : /tesla-/.test(car.id)
          ? 'เบี้ยประกันชั้น 1 Tesla อยู่ที่ราว ~34,000–48,000 บาท/ปี (เนื่องจากค่าอะไหล่บอดี้และการซ่อมอู่เฉพาะทาง Tesla Approved Body Shop)'
          : 'เบี้ยประกันชั้น 1 ปีถัดไปราว ~27,000–38,000 บาท/ปี (ปีแรกมักแถมฟรีในแคมเปญแนะนำเลือกซ่อมศูนย์)';

  // 30 Deep Items
  const items: EV30PointItem[] = [
    // --- Category 1 (1-5) ---
    {
      number: 1,
      category: 'มิติการขับจริง วงเลี้ยว ทางลาดชัน และการจัดของ',
      title: 'การเลี้ยวกลับรถในถนน 2 เลนไทย (U-Turn Reality)',
      shortLabel: `ใช้พื้นที่ถนน ~${uTurnRoadWidthNeededM} ม.`,
      detail: `${uTurnTwoLaneVerdict} (ใช้ความกว้างถนนรวมหน้ารถกวาดประมาณ ${uTurnRoadWidthNeededM} เมตร)`,
    },
    {
      number: 2,
      category: 'มิติการขับจริง วงเลี้ยว ทางลาดชัน และการจัดของ',
      title: 'มุมเงย-มุมคร่อมขึ้นทางลาดห้างชัน (Ramp & Speed Bump Angle)',
      shortLabel: `ความเสี่ยงขูด: ${rampScrapeRiskLevel}`,
      detail: `มุมปะทะหน้าประมาณ ~${approachAngleEstDeg}° และมุมคร่อมกลางลำตัวรถ ~${breakoverAngleEstDeg}° (ใต้ท้องสูง ${gc} มม. / ฐานล้อ ${wb.toLocaleString()} มม.) — ระดับความเสี่ยงขูดทางลาดห้างชัน: ${rampScrapeRiskLevel}`,
    },
    {
      number: 3,
      category: 'มิติการขับจริง วงเลี้ยว ทางลาดชัน และการจัดของ',
      title: 'ท่านั่งจริงสำหรับคนสูง 160 / 175 / 185 ซม.',
      shortLabel: metrics.heightMm >= 1620 ? 'คนสูง 185 ซม. นั่งโปร่ง' : 'คนสูง 180+ ซม. พอดีหัว',
      detail:
        metrics.heightMm >= 1620
          ? `ตัวรถสูง ${metrics.heightMm.toLocaleString()} มม. คนสูง 160–175 ซม. นั่งโปร่งสบายมาก และคนตัวสูง 185 ซม. นั่งเบาะหลังยังมีพื้นที่เหนือศีรษะเหลือ ~1 กำมือ ไม่ต้องนั่งก้มคอ`
          : `ตัวรถทรงเพรียวสูง ${metrics.heightMm.toLocaleString()} มม. คนสูง 160–175 ซม. นั่งสบายพอดีตัว แต่คนสูง 180–185 ซม. เวลานั่งเบาะหลังศีรษะจะอยู่ใกล้แนวหลังคาลาดและมีมุมชันเข่าจากพื้นแบตเตอรี่เล็กน้อย`,
    },
    {
      number: 4,
      category: 'มิติการขับจริง วงเลี้ยว ทางลาดชัน และการจัดของ',
      title: 'ความสูงฝาท้ายเวลาเปิดสุดบาน (ระวังเพดานคอนโดเตี้ย)',
      shortLabel: `เปิดสูงสุด ~${(tailgateOpenHeightMm / 1000).toFixed(2)} ม.`,
      detail: isSedanTrunk
        ? `ฝากระโปรงท้ายแบบรถเก๋งซีดาน ยกเปิดสูงสุดเพียง ~${(tailgateOpenHeightMm / 1000).toFixed(2)} เมตร ไม่ชนท่อน้ำหรือเพดานลานจอดรถเตี้ยแน่นอน และกดปิดง่ายทุกส่วนสูง`
        : `ฝาท้ายยกเปิดขึ้นสูงสุดจากพื้นราว ~${(tailgateOpenHeightMm / 1000).toFixed(2)} เมตร (${/ฝาท้ายไฟฟ้า|Power/i.test(practicalAudit.hoodAndTailgatePowerDetail) ? 'เป็นฝาท้ายไฟฟ้าที่กดล็อกจำกัดระดับความสูงไม่ให้ชนเพดานเตี้ยได้' : 'ฝาท้ายเปิดมือ คนสูง 155–160 ซม. ต้องเอื้อมดึงสายจับด้านในเพื่อปิดลงมา'})`,
    },
    {
      number: 5,
      category: 'มิติการขับจริง วงเลี้ยว ทางลาดชัน และการจัดของ',
      title: 'การจัดวางกระเป๋าเดินทาง รถเข็นเด็ก และถุงกอล์ฟจริง',
      shortLabel: `ใบใหญ่ 28" ${fits28InchSuitcases} ใบ + 20" ${fits20InchSuitcases} ใบ`,
      detail: `เมื่อกางเบาะนั่งครบทุกที่นั่ง (ความจุ ${trunkL.toLocaleString()} ลิตร): ใส่กระเป๋าเดินทางใบใหญ่ 28 นิ้วได้ ~${fits28InchSuitcases} ใบ + กระเป๋า Cabin 20 นิ้วได้อีก ~${fits20InchSuitcases} ใบ · ${fitsStrollerAndGolfBag}`,
    },

    // --- Category 2 (6-10) ---
    {
      number: 6,
      category: 'ตู้ไฟชาร์จบ้าน ค่าไฟต่อครั้ง และค่าใช้จ่ายแฝง 5 ปี',
      title: 'ราคาตู้ไฟชาร์จบ้าน · กำลังไฟที่จ่ายได้ (kW) · ค่าไฟชาร์จต่อครั้ง',
      shortLabel: `ชาร์จบ้าน ~${homeCharging.cost20To80TouBaht}–${homeCharging.costFullChargeTouBaht} บ./ครั้ง`,
      highlightBadge: `เฉลี่ย ${homeCharging.costPerKmTouBaht} บ./กม.`,
      detail: `${homeCharging.wallboxHardwareAndInstallPriceText} / ${homeCharging.wallboxOutputSpec} / ค่าไฟชาร์จที่บ้านต่อครั้ง (แบต ${homeCharging.batteryKwh} kWh): มิเตอร์ TOU Off-Peak ชาร์จ 20–80% เพียงครั้งละ ~${homeCharging.cost20To80TouBaht} บาท (ชาร์จเต็ม 0–100% ครั้งละ ~${homeCharging.costFullChargeTouBaht} บาท) | มิเตอร์บ้านปกติ ชาร์จ 20–80% ครั้งละ ~${homeCharging.cost20To80NormalBaht} บาท (0–100% ครั้งละ ~${homeCharging.costFullChargeNormalBaht} บาท) | ชาร์จตู้ DC นอกบ้าน 20–80% ครั้งละ ~${homeCharging.cost20To80PublicDcBaht} บาท (0–100% ~${homeCharging.costFullChargePublicDcBaht} บาท)`,
    },
    {
      number: 7,
      category: 'ตู้ไฟชาร์จบ้าน ค่าไฟต่อครั้ง และค่าใช้จ่ายแฝง 5 ปี',
      title: 'ค่าเปลี่ยนยาง 4 เส้นตามขนาดล้อจริงติดรถ',
      shortLabel: tireSizeAndSetPrice.split('·')[0].trim(),
      detail: tireSizeAndSetPrice,
    },
    {
      number: 8,
      category: 'ตู้ไฟชาร์จบ้าน ค่าไฟต่อครั้ง และค่าใช้จ่ายแฝง 5 ปี',
      title: 'เบี้ยประกันภัยชั้น 1 รถไฟฟ้า (ปีแรกและปีต่ออายุ)',
      shortLabel: insuranceYear1Range.match(/~[\d,]+–[\d,]+\s*บาท/)?.[0] ?? 'เช็กเบี้ยตามทุนประกัน',
      detail: insuranceYear1Range,
    },
    {
      number: 9,
      category: 'ตู้ไฟชาร์จบ้าน ค่าไฟต่อครั้ง และค่าใช้จ่ายแฝง 5 ปี',
      title: 'ค่าเช็กระยะศูนย์บริการ 5 ปี / 100,000 กม.',
      shortLabel: 'ถูกกว่ารถน้ำมัน ~65%',
      detail:
        'ไม่มีการเปลี่ยนถ่ายน้ำมันเครื่อง หัวเทียน หรือสายพานเหมือนรถน้ำมัน (เช็กระยะทุก 10,000–20,000 กม. เปลี่ยนเฉพาะกรองแอร์ น้ำมันเบรก และน้ำมันเกียร์เฟืองทด ~1,500–3,500 บาท/ครั้ง ยกเว้นรอบใหญ่ 60,000–80,000 กม. ที่มีค่าเปลี่ยนน้ำยาหล่อเย็นแบตเตอรี่ราว ~4,500–8,500 บาท)',
    },
    {
      number: 10,
      category: 'ตู้ไฟชาร์จบ้าน ค่าไฟต่อครั้ง และค่าใช้จ่ายแฝง 5 ปี',
      title: 'การซ่อมแบตเตอรี่เมื่อกระแทกใต้ท้อง & แนวโน้มราคาขายต่อ',
      shortLabel: meta.tierLevel === 'Tier 1' ? 'ศูนย์ Tier 1 ซื้อง่ายขายคล่อง' : 'ควรติดการ์ดใต้ท้องเพิ่ม',
      detail:
        /byd-seal|byd-sealion-7|xpeng-g6|leapmotor-c10/.test(car.id)
          ? 'ใช้โครงสร้างแบตเตอรี่รวมกับตัวถัง (Cell-to-Body / Cell-to-Chassis) แข็งแรงและทนการบิดตัวสูงมาก แต่หากเกิดอุบัติเหตุกระแทกใต้ท้องรุนแรงจะต้องเคลมผ่านประกันภัยชั้น 1 ยกแพ็ก แนะนำให้ติดแผ่นการ์ดเหล็ก/อะลูมิเนียมกันกระแทกใต้ท้องเพิ่มตั้งแต่วันรับรถ'
          : 'แพ็กแบตเตอรี่หุ้มเคสโลหะกันน้ำ IP67/IP68 พร้อมระบบระบายความร้อนด้วยของเหลว สามารถตรวจสอบและซ่อมบำรุงผ่านศูนย์บริการได้ ส่วนราคาขายต่อมือสองในไทยรุ่นที่เป็นแบรนด์ Tier 1 มีดีลเลอร์รองรับและปล่อยต่อได้ง่ายกว่าแบรนด์รองชัดเจน',
    },

    // --- Category 3 (11-16) ---
    {
      number: 11,
      category: 'สรีรศาสตร์และจุดจุกจิกตอนขับขี่ทุกวัน',
      title: 'ตำแหน่งฝาชาร์จไฟ (ซ้าย/ขวา · หน้า/หลัง) เวลาเข้าซองจอดและจุดติดตู้บ้าน',
      shortLabel: homeCharging.chargePortShortBadge,
      detail: homeCharging.chargePortPosition,
    },
    {
      number: 12,
      category: 'สรีรศาสตร์และจุดจุกจิกตอนขับขี่ทุกวัน',
      title: 'ก้านไฟเลี้ยวและคันเกียร์ (ก้านจริง vs ปุ่มพวงมาลัย vs ก้านคอพวงมาลัย)',
      shortLabel: /tesla-model-3/.test(car.id) ? 'ไฟเลี้ยวปุ่มบนพวงมาลัย' : 'มีก้านไฟเลี้ยวปกติ',
      detail:
        /tesla-model-3/.test(car.id)
          ? 'โฉม Highland ตัดก้านไฟเลี้ยวและก้านเกียร์ออก! ย้ายไฟเลี้ยวไปเป็นปุ่มกดสัมผัสบนก้านพวงมาลัยฝั่งซ้าย และใช้การปัดหน้าจอ 15.4 นิ้วเพื่อเข้าเกียร์ D/R (มีปุ่มเกียร์สำรองบนเพดาน) ต้องใช้เวลาปรับตัวเวลาเลี้ยวในวงเวียน'
          : 'มีก้านไฟเลี้ยวแบบก้านโยกจริงที่คอพวงมาลัย (ส่วนใหญ่ก้านไฟเลี้ยวอยู่ฝั่งซ้ายตามมาตรฐานรถยุโรป/สากล) และคันเกียร์ออกแบบให้เข้าเกียร์ D/N/R/P ได้สะดวกรวดเร็วโดยไม่ต้องละสายตา',
    },
    {
      number: 13,
      category: 'สรีรศาสตร์และจุดจุกจิกตอนขับขี่ทุกวัน',
      title: 'วิธีปรับทิศทางช่องแอร์คู่หน้า (มือปัดได้เอง vs ต้องจิ้มในหน้าจอ)',
      shortLabel:
        /tesla-|byd-seal$|deepal-s07|deepal-l07|xpeng-g6/.test(car.id)
          ? 'ปรับทิศทางลมในจอสัมผัส'
          : 'ใช้มือจับปัดบานเกล็ดได้เลย',
      detail:
        /tesla-|byd-seal$|deepal-s07|deepal-l07|xpeng-g6/.test(car.id)
          ? 'ช่องแอร์คู่หน้าเป็นแบบซ่อนเรียบขับเคลื่อนด้วยมอเตอร์ไฟฟ้า (ไม่สามารถเอามือจับปัดบานเกล็ดซ้าย-ขวาเองได้ ต้องใช้นิ้วลากปรับทิศทางลมแอร์บนหน้าจอกลางหรือสั่งด้วยเสียง)'
          : 'ช่องแอร์คู่หน้ามีก้านบานเกล็ดจริง! คนขับและคนนั่งสามารถเอามือจับปัดหันทิศทางลมแอร์ขึ้น-ลง/ซ้าย-ขวาได้ทันทีขณะขับรถโดยไม่ต้องกดเข้าเมนูในหน้าจอสัมผัส',
    },
    {
      number: 14,
      category: 'สรีรศาสตร์และจุดจุกจิกตอนขับขี่ทุกวัน',
      title: 'ความสว่างไฟหน้าตอนกลางคืน & ไฟตัดหมอกเวลาฝนตกหนัก',
      shortLabel: 'ไฟหน้า LED สว่างคมชัด',
      detail:
        'ใช้ชุดโคมไฟหน้า LED โปรเจคเตอร์/มัลติรีเฟลกเตอร์พร้อมไฟ Daytime Running Light และระบบเปิด-ปิดไฟหน้าอัตโนมัติ (ข้อแนะนำสำหรับผู้ใช้ไทย: หากขับทางไกลต่างจังหวัดตอนกลางคืนบ่อย แนะนำติดฟิล์มบานหน้าความเข้มไม่เกิน 40–60% เพื่อให้ลำแสงไฟหน้า LED ส่องเห็นหลุมบ่อชัดเจนเวลาฝนตกถนนดำ)',
    },
    {
      number: 15,
      category: 'สรีรศาสตร์และจุดจุกจิกตอนขับขี่ทุกวัน',
      title: 'ใบปัดน้ำฝนกระจกหลัง & ระบบไล่ฝ้ากระจกมองข้าง',
      shortLabel:
        /hyundai-ioniq-5/.test(car.id)
          ? 'มีใบปัดน้ำฝนหลัง (เฉพาะ N Line 2026)'
          : /Sedan|Fastback|Coupe|Pickup|Multitruck/i.test(car.bodyType) || /gac-aion-y-plus|deepal-e07|geely-riddara-rd6/.test(car.id)
            ? 'ไม่มีใบปัดน้ำฝนหลัง (มีไล่ฝ้า)'
            : 'มีใบปัดน้ำฝนหลัง + ไล่ฝ้า',
      detail:
        /hyundai-ioniq-5/.test(car.id)
          ? 'โฉมก่อนไมเนอร์เชนจ์ (Premium / Exclusive) ไม่มีใบปัดน้ำฝนกระจกหลัง อาศัยไล่ฝ้าและลมรีดน้ำบนสปอยเลอร์ ส่วนโฉมปรับใหม่ N Line MY2025–2026 เพิ่มใบปัดน้ำฝนกระจกหลังมาให้ครบแล้ว'
          : /Sedan|Fastback|Coupe|Pickup|Multitruck/i.test(car.bodyType) || /gac-aion-y-plus|deepal-e07|geely-riddara-rd6/.test(car.id)
            ? 'ไม่มีใบปัดน้ำฝนที่กระจกบานหลังตามรูปทรงตัวถัง (อาศัยเส้นลวดไล่ฝ้ากระจกหลังและการเคลือบน้ำยากันน้ำเกาะกระจกช่วยเวลาฝนตกหนัก)'
            : 'มีชุดใบปัดน้ำฝนกระจกหลังพร้อมหัวฉีดน้ำล้างและระบบไล่ฝ้ากระจกหลัง/กระจกมองข้างครบ ช่วยให้มองกระจกมองหลังชัดเจนแม้ขับลุยฝนตกหนักหรือถนนฝุ่นโคลนในไทย',
    },
    {
      number: 16,
      category: 'สรีรศาสตร์และจุดจุกจิกตอนขับขี่ทุกวัน',
      title: 'กระจกเก็บเสียง (Acoustic Glass) & ความเงียบที่ความเร็ว 120 กม./ชม.',
      shortLabel:
        meta.minPromoPrice >= 950000 ? 'กระจก 2 ชั้น เก็บเสียงเงียบมาก' : 'เก็บเสียงในเมืองเงียบดี',
      detail:
        meta.minPromoPrice >= 950000
          ? 'ใช้กระจกบังลมหน้าและกระจกคู่หน้าแบบสองชั้นอัดซ้อนเก็บเสียง (Double-layered Acoustic Glass) ช่วยตัดเสียงลมและเสียงมอเตอร์ไซค์รอบข้างได้ดีมาก วิ่งทางด่วน 110–120 กม./ชม. ห้องโดยสารยังเงียบคุยกันสบาย'
          : 'ใช้กระจกนิรภัยมาตรฐานพร้อมซีลยางขอบประตู 2 ชั้น ขับในเมืองความเร็วไม่เกิน 90 กม./ชม. เงียบกว่ารถเครื่องยนต์สันดาปชัดเจน แต่ที่ความเร็ว 110–120 กม./ชม. จะได้ยินเสียงยางบดถนนและเสียงลมบ้างตามพิกัดรถ',
    },

    // --- Category 4 (17-21) ---
    {
      number: 17,
      category: 'กราฟชาร์จจริง โหมดจอดนอน ลุยน้ำ และแบต 12V',
      title: 'กราฟความเร็วชาร์จ DC จริง (Charging Curve 10–80% vs 80–100%)',
      shortLabel:
        meta.maxDcKw >= 150
          ? `Peak ${meta.maxDcKw} kW (10–80% ไวมาก)`
          : meta.maxDcKw > 0
            ? `Peak ${meta.maxDcKw} kW (เน้นชาร์จถึง 80%)`
            : 'รองรับเฉพาะไฟบ้าน AC',
      detail:
        meta.maxDcKw === 0
          ? 'ไม่รองรับการชาร์จเร็วกระแสตรง DC (ชาร์จไฟบ้าน AC เท่านั้น)'
          : `กำลังไฟชาร์จสูงสุด ${meta.maxDcKw} kW จะทำได้เต็มที่ในช่วงแบตเตอรี่ 10–55% จากนั้นระบบ BMS จะค่อยๆ ลดกระแสไฟลงเพื่อถนอมเซลล์แบต ช่วงที่คุ้มเวลาที่สุดตอนเดินทางไกลคือชาร์จถึงแค่ 80% แล้วออกเดินทางต่อ (เพราะช่วง 80–100% สุดท้ายระบบจะชะลอไฟและปรับสมดุลเซลล์แบตใช้เวลาอีก ~20–30 นาที)`,
    },
    {
      number: 18,
      category: 'กราฟชาร์จจริง โหมดจอดนอน ลุยน้ำ และแบต 12V',
      title: 'โหมดจอดเปิดแอร์นอนในรถ / โหมดสัตว์เลี้ยง (Camp Mode / Pet Mode)',
      shortLabel: 'เปิดแอร์นอนได้ กินแบต ~1.5%/ชม.',
      detail:
        'สามารถเปิดแอร์จอดรอลูกหน้าโรงเรียนหรือเปิดโหมดแคมป์ปิ้งนอนในรถได้จริงโดยไม่มีควันไอเสียพิษ อัตราการกินไฟแอร์ขณะจอดตอนกลางคืนเฉลี่ยเพียง ~1.0–1.5 kWh ต่อชั่วโมง (หรือแบตลดลงแค่ชั่วโมงละ ~1.5–2.5% เท่านั้น นอนเปิดแอร์ฉ่ำๆ 8 ชั่วโมงใช้ไฟไปเพียง ~12–18%)',
    },
    {
      number: 19,
      category: 'กราฟชาร์จจริง โหมดจอดนอน ลุยน้ำ และแบต 12V',
      title: 'ความสามารถในการลุยน้ำท่วมรอระบายในกรุงเทพฯ (Wading Depth)',
      shortLabel: `ลุยน้ำรอระบายได้ ~${wadingDepthCm} ซม.`,
      detail: `ชุดแบตเตอรี่แรงดันสูงซีลกันน้ำมาตรฐาน IP67/IP68 ลุยน้ำท่วมขังรอระบายระดับความลึกไม่เกิน ~${wadingDepthCm} ซม. (ประมาณครึ่งล้อถึงขอบดุมล้อ) ได้ด้วยความเร็วต่ำ 5–10 กม./ชม. โดยแนะนำให้ปิดแอร์ขณะลุยน้ำลึกเพื่อไม่ให้ใบพัดลมระบายความร้อนด้านหน้าตีน้ำกระจาย`,
    },
    {
      number: 20,
      category: 'กราฟชาร์จจริง โหมดจอดนอน ลุยน้ำ และแบต 12V',
      title: 'การจ่ายไฟ V2L ต่อเครื่องใช้ไฟฟ้าแคมป์ปิ้ง / ไฟดับที่บ้าน',
      shortLabel: /V2L/i.test(car.powerAndBattery.charging) ? 'มี V2L จ่ายไฟ 220V ได้จริง' : 'ไม่มีฟีเจอร์จ่ายไฟ V2L',
      detail:
        /V2L/i.test(car.powerAndBattery.charging)
          ? `รองรับระบบ V2L (Vehicle-to-Load) จ่ายไฟบ้าน 220V ออกมาจากหัวชาร์จรถ (${car.powerAndBattery.charging}) สามารถเสียบปลั๊กพ่วงต่อเตาปิ้งย่างไฟฟ้า หม้อหุงข้าว พัดลม เครื่องชงกาแฟ หรือจ่ายไฟสำรองให้ตู้เย็นและเร้าเตอร์ Wi-Fi ตอนไฟที่บ้านดับได้นานข้ามวัน`
          : 'รุ่นนี้ไม่รองรับการปล่อยกระแสไฟ 220V V2L ออกภายนอกตัวรถ (จ่ายไฟได้เฉพาะช่อง 12V และพอร์ต USB ภายในห้องโดยสาร)',
    },
    {
      number: 21,
      category: 'กราฟชาร์จจริง โหมดจอดนอน ลุยน้ำ และแบต 12V',
      title: 'ชนิดแบตเตอรี่ลูกเล็ก 12V (LFP 12V vs ตะกั่วกรด) & การจอดทิ้งระยะยาว',
      shortLabel: /byd-/.test(car.id) ? 'ใช้แบต 12V แบบ LFP อายุยาว' : 'มีระบบชาร์จเลี้ยงแบต 12V อัตโนมัติ',
      detail:
        /byd-/.test(car.id)
          ? 'จุดเด่นของ BYD ยุคใหม่คือเปลี่ยนแบตเตอรี่ลูกเล็ก 12V จากตะกั่วกรดมาเป็น "แบตเตอรี่ลิเธียม LFP 12V" น้ำหนักเบาและอายุการใช้งานยาวนานมาก พร้อมระบบดึงไฟจากแบตลูกใหญ่มาชาร์จเลี้ยงอัตโนมัติ'
          : 'มีระบบ Intelligent 12V Battery Recharge ที่คอยนำไฟจากแบตเตอรี่ขับเคลื่อนลูกใหญ่มาชาร์จเติมให้แบต 12V อัตโนมัติ (หากต้องจอดรถทิ้งไว้ที่สนามบินนานเกิน 14–20 วัน แนะนำให้ชาร์จแบตหลักไว้ที่ 50–70% ก่อนจอด)',
    },

    // --- Category 5 (22-26) ---
    {
      number: 22,
      category: 'ความสบายครอบครัว ผู้สูงอายุ คาร์ซีท และที่วางแก้ว',
      title: 'ความง่ายในการก้าวขึ้น-ลงของผู้สูงอายุ (Step-in Height)',
      shortLabel:
        metrics.heightMm >= 1600
          ? 'เบาะสูงระดับสะโพก ผู้สูงอายุขึ้นง่าย'
          : 'เบาะนั่งต่ำ ต้องย่อตัวตอนก้าวขึ้น',
      detail:
        metrics.heightMm >= 1600
          ? 'ระดับความสูงเบาะนั่งอยู่ในระดับเดียวกับสะโพกและกรอบประตูเปิดกว้าง ผู้สูงอายุหรือคนที่มีอาการปวดเข่าสามารถก้าวหย่อนตัวลงนั่งและลุกออกจากรถได้ง่ายโดยไม่ต้องย่อเข่าลึก'
          : 'ด้วยทรงรถสปอร์ตซีดาน/แฮทช์แบ็กจุดศูนย์ถ่วงต่ำ ระดับเบาะนั่งจะอยู่ค่อนข้างต่ำและแนวหลังคาลาด ผู้สูงอายุต้องก้มศีรษะและย่อเข่าเวลาหย่อนตัวลงนั่ง',
    },
    {
      number: 23,
      category: 'ความสบายครอบครัว ผู้สูงอายุ คาร์ซีท และที่วางแก้ว',
      title: 'การติดตั้งคาร์ซีทเด็ก (ISOFIX) & พื้นที่นั่งเมื่อใส่คาร์ซีท',
      shortLabel: 'มีจุดยึด ISOFIX มาตรฐาน',
      detail:
        metrics.widthMm >= 1860
          ? `ตัวรถกว้างถึง ${metrics.widthMm.toLocaleString()} มม. มีจุดยึดคาร์ซีท ISOFIX ที่เบาะหลังซ้าย-ขวา เมื่อติดตั้งคาร์ซีทเด็ก 1 ตัวแล้ว พื้นที่เบาะหลังที่เหลือยังกว้างพอให้ผู้ใหญ่อีก 2 คนนั่งคู่ไปด้วยได้ไม่อึดอัด`
          : `มีจุดยึดคาร์ซีทเด็ก ISOFIX มาตรฐานที่เบาะหลัง แต่ด้วยความกว้างตัวถัง ${metrics.widthMm.toLocaleString()} มม. หากติดตั้งคาร์ซีทขนาดใหญ่ 1 ตัวแล้ว เบาะหลังจะเหมาะสำหรับให้ผู้ใหญ่นั่งประกบดูแลเด็กอีก 1 คนมากกว่านั่ง 2 คน`,
    },
    {
      number: 24,
      category: 'ความสบายครอบครัว ผู้สูงอายุ คาร์ซีท และที่วางแก้ว',
      title: 'ไฟส่องสว่างในห้องโดยสารตอนกลางคืน & ไฟส่องห้องสัมภาระท้ายรถ',
      shortLabel: 'มีไฟส่องสว่างห้องโดยสารและท้ายรถ',
      detail:
        /mg4-electric/.test(car.id)
          ? 'ข้อสังเกตสำคัญ: มีไฟส่องสว่างเพดานคู่หน้าและไฟท้ายรถ แต่ไม่มีโคมไฟเพดานตรงกลางสำหรับเบาะแถวหลัง ทำให้ตอนกลางคืนแถวหลังค่อนข้างมืด (เจ้าของส่วนใหญ่ติดไฟ LED แม่เหล็กแบบชาร์จ USB เพิ่มที่เพดานหลังในงบ 200 บาท)'
          : 'มีไฟส่องสว่างภายในห้องโดยสารครบทั้งด้านหน้า ด้านหลัง และไฟส่องห้องเก็บสัมภาระท้ายรถ ช่วยให้หยิบของและจัดกระเป๋าในที่จอดรถมืดตอนกลางคืนได้สะดวก',
    },
    {
      number: 25,
      category: 'ความสบายครอบครัว ผู้สูงอายุ คาร์ซีท และที่วางแก้ว',
      title: 'ที่วางแก้วน้ำเยติ 30 ออนซ์ · ช่องวางขวดน้ำข้างประตู · แท่นวางมือถือ',
      shortLabel: 'วางแก้วกาแฟ/ขวดน้ำได้ครบ',
      detail: `คอนโซลกลางมีหลุมวางแก้วน้ำคู่หน้า ${/ที่วางแขนกลาง/.test(car.rearAndCargo.rearSeats) && !/ไม่มีที่วางแขนกลาง/.test(car.rearAndCargo.rearSeats) ? '+ ที่วางแก้วในพนักวางแขนเบาะหลัง' : ''} และแผงประตูด้านข้างมีช่องใส่ขวดน้ำดื่ม 600 มล. – 1.5 ลิตร พร้อมจุดวางสมาร์ตโฟนที่หยิบใช้งานสะดวก (${car.cabinAndTech.chargingPorts})`,
    },
    {
      number: 26,
      category: 'ความสบายครอบครัว ผู้สูงอายุ คาร์ซีท และที่วางแก้ว',
      title: 'ระบบเบาะเป่าลมระบายอากาศ (Ventilated Seats) สำหรับแดดเมืองไทย',
      shortLabel: meta.hasVentilatedSeats ? 'มีเบาะเป่าลมคู่หน้า เย็นสบายหลัง' : 'ไม่มีเบาะเป่าลมระบายอากาศ',
      detail: meta.hasVentilatedSeats
        ? `มีระบบเบาะเป่าลมระบายความร้อน (Ventilated Seats) (${car.cabinAndTech.seatsAndSteering}) ช่วยลดอาการแผ่นหลังและต้นขาอับชื้นเหงื่อออกเวลาขึ้นรถหลังจากจอดตากแดดตอนเที่ยงในไทยได้ดีมาก`
        : 'ไม่มีระบบพัดลมเป่าลมระบายอากาศในตัวเบาะนั่ง (ใช้วิธีสั่งเปิดแอร์ล่วงหน้าผ่านแอปมือถือ 5–10 นาทีก่อนเดินไปขึ้นรถเพื่อลดความร้อนสะสมที่ผิวเบาะแทน)',
    },

    // --- Category 6 (27-30) ---
    {
      number: 27,
      category: 'แอปความบันเทิง กุญแจ ความปลอดภัย และสรุปฟันธง',
      title: 'การดู YouTube / Netflix / ฟังเพลงบนจอกลางตอนจอดรอชาร์จ',
      shortLabel: 'รองรับความบันเทิงบนจอกลาง',
      detail:
        /tesla-|volvo-ex30|byd-|xpeng-|deepal-|zeekr-|gac-/.test(car.id)
          ? `จอกลางขนาดใหญ่ (${car.cabinAndTech.screens}) รองรับการเปิดแอปสตรีมมิงความบันเทิง YouTube / Spotify / ดูวิดีโอขณะจอดรอชาร์จไฟได้เต็มตา พร้อมลำโพงรอบห้องโดยสาร`
          : `เชื่อมต่อความบันเทิงผ่านสมาร์ตโฟน (${car.cabinAndTech.screens}) และสามารถต่อกล่อง CarPlay AI Box เสริมที่พอร์ต USB เพื่อเปิดดู YouTube และ Netflix บนจอกลางขณะจอดรอชาร์จได้ง่าย`,
    },
    {
      number: 28,
      category: 'แอปความบันเทิง กุญแจ ความปลอดภัย และสรุปฟันธง',
      title: 'ชนิดกุญแจที่ได้ทั้งหมด (รีโมท · การ์ด NFC · มือถือ Digital Key)',
      shortLabel: /byd-|tesla-|zeekr-|volvo-|xpeng-|deepal-|gac-/.test(car.id) ? 'รองรับการ์ด NFC / มือถือเป็นกุญแจ' : 'กุญแจรีโมท Smart Key',
      detail:
        /tesla-/.test(car.id)
          ? 'ให้คีย์การ์ด NFC 2 ใบ และใช้สมาร์ตโฟนเป็น Phone Key (Bluetooth) เดินเข้าใกล้รถแล้วดึงมือจับเปิดได้ทันทีโดยไม่ต้องควักกุญแจออกจากกระเป๋า'
          : /byd-/.test(car.id)
            ? 'ครบที่สุด! ได้ทั้งก้านกุญแจรีโมท Smart Key จริง + การ์ดแตะกระจกมองข้าง NFC Key Card + ใช้สมาร์ตโฟน/Apple Wallet เป็น Digital Key เปิดและขับรถได้แม้ลืมกุญแจบ้าน'
            : 'มาพร้อมกุญแจรีโมทอัจฉริยะ Smart Keyless Entry และรองรับการสั่งล็อก/ปลดล็อกรถผ่านแอปพลิเคชันบนสมาร์ตโฟน',
    },
    {
      number: 29,
      category: 'แอปความบันเทิง กุญแจ ความปลอดภัย และสรุปฟันธง',
      title: 'มาตรฐานความปลอดภัยการชน & จำนวนถุงลมนิรภัยรอบคัน',
      shortLabel:
        meta.minPromoPrice <= 450000 && /neta-v|wuling-air|changan-lumin/.test(car.id)
          ? 'ถุงลมคู่หน้า 2 ใบ (เน้นขับในเมือง)'
          : 'ถุงลมนิรภัย 6–7 ใบ + โครงสร้างนิรภัย',
      detail:
        meta.minPromoPrice <= 450000 && /neta-v|wuling-air|changan-lumin/.test(car.id)
          ? 'ติดตั้งถุงลมนิรภัยคู่หน้า 2 ตำแหน่งพร้อมระบบเบรก ABS/EBD และโครงสร้างตัวถังซับแรงกระแทก เหมาะสำหรับการใช้งานในเขตเมืองความเร็วต่ำถึงปานกลาง'
          : 'ติดตั้งถุงลมนิรภัยรอบคัน 6–7 ตำแหน่ง (คู่หน้า, ด้านข้าง และม่านถุงลมนิรภัยยาวถึงผู้โดยสารตอนหลัง) พร้อมระบบควบคุมการทรงตัว ESC และโครงสร้างตัวถังเหล็กกล้าแรงดึงสูงปกป้องห้องโดยสารและแพ็กแบตเตอรี่',
    },
    {
      number: 30,
      category: 'แอปความบันเทิง กุญแจ ความปลอดภัย และสรุปฟันธง',
      title: 'สรุปฟันธง 2026: รุ่นนี้เหมาะกับใครที่สุด & ไม่เหมาะกับใคร',
      shortLabel: 'บทสรุปช่วยตัดสินใจก่อนจอง',
      detail:
        meta.maxDcKw === 0
          ? `เหมาะที่สุดสำหรับ: คนที่หาซื้อรถคันที่ 2–3 ของบ้านไว้ขับรับ-ส่งลูก จ่ายตลาด หรือมุดซอยแคบในเมืองระยะทางไม่เกิน 50–100 กม./วัน และมีที่ชาร์จที่บ้าน · ไม่เหมาะกับ: คนที่ใช้เป็นรถคันเดียวของบ้านหรือต้องขับออกต่างจังหวัดเพราะไม่รองรับตู้ชาร์จเร็ว DC`
          : meta.minPromoPrice <= 650000
            ? `เหมาะที่สุดสำหรับ: คนวัยทำงานหรือครอบครัวเริ่มต้นที่ต้องการเปลี่ยนจากรถอีโคคาร์น้ำมันมาเป็น EV เพื่อประหยัดค่าน้ำมันเหลือ กม.ละ ~${homeCharging.costPerKmTouBaht} บาท ในงบผ่อนสบาย ~6,000–9,000 บ./เดือน · ไม่เหมาะกับ: คนที่ต้องบรรทุกผู้โดยสารตัวใหญ่เต็ม 5 คนพร้อมสัมภาระหนักวิ่งทางไกลความเร็วสูงทุกสัปดาห์`
            : `เหมาะที่สุดสำหรับ: ครอบครัวและผู้ที่ต้องการใช้เป็นรถคันหลักทั้งขับทำงานทุกวันและออกทริปต่างจังหวัดสบายๆ ด้วยระยะวิ่งจริง ${car.powerAndBattery.realRange} และชาร์จ DC ${meta.maxDcKw} kW (${formatTHB(meta.minPromoPrice)}) · ข้อควรเช็กก่อนจอง: ทดลองนั่งเบาะหลังและลองขับผ่านลูกระนาดจริงที่โชว์รูมเพื่อเช็กฟีลลิ่งช่วงล่างว่าถูกใจสมาชิกในบ้านหรือไม่`,
    },
  ];

  return {
    homeCharging,
    items,
    simMetrics: {
      uTurnRoadWidthNeededM,
      uTurnTwoLaneVerdict,
      rampScrapeRiskLevel,
      approachAngleEstDeg,
      breakoverAngleEstDeg,
      tailgateOpenHeightMm,
      fits28InchSuitcases,
      fits20InchSuitcases,
      fitsStrollerAndGolfBag,
      wadingDepthCm,
      tireSizeAndSetPrice,
      insuranceYear1Range,
    },
  };
}
