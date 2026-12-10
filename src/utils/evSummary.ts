import { getEVComputedMeta } from '../data/evData';
import { getShortGroundClearance, getShortRealRange, type EnrichedEVModel } from '../data/evEnrichment';
import { parseEVMetrics } from '../data/evMetrics';

export interface QuickFactItem {
  label: string;
  value: string;
  tone: 'good' | 'warn' | 'neutral';
}

export interface ConciseEVSummary {
  /** 1-sentence human-spoken verdict */
  oneLineVerdict: string;
  /** Ultra-short top strength (~6-10 words) */
  shortPro: string;
  /** Ultra-short key caveat (~6-10 words) */
  shortCon: string;
  /** 3 punchy short pros for 30-second summary */
  top3Pros: string[];
  /** 3 punchy short cons for 30-second summary */
  top3Cons: string[];
  /** Exact DC charging speed & time label (e.g. "30–80% ~28 นาที") */
  dcTimeLabel: string;
  /** Compact DC speed + time combined (e.g. "88 kW (30–80% ~30 น.)") */
  dcFullShort: string;
  /** Short battery chemistry + kWh (e.g. "60.5 kWh (LFP)") */
  batteryShort: string;
  /** Short 0-100 + top speed */
  accelShort: string;
  topSpeedShort: string;
  /** Short trunk capacity (e.g. "440 ลิตร") */
  trunkShort: string;
  /** Short V2L support (e.g. "มี V2L 3.3 kW" / "ไม่มี V2L") */
  v2lShort: string;
  /** 10 scannable 2-5 word everyday facts (no long sentences!) */
  quickFacts: QuickFactItem[];
  /** Short labels for compact comparison table */
  compactCells: {
    rearAc: string;
    roof: string;
    frunk: string;
    tailgate: string;
    startSystem: string;
    clearanceVerdict: string;
    wallboxShort: string;
    chargeCostShort: string;
    adasShort: string;
    suspensionShort: string;
  };
}

/** Trim a long Thai sentence cleanly to its core first clause */
function shortenThaiClause(text: string, maxChars = 72): string {
  const cleaned = text
    .replace(/\([^)]{18,}\)/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (cleaned.length <= maxChars) return cleaned;

  const breakChars = [' · ', ' — ', ' / ', ' เช่น ', ' ทำให้ ', ' แต่ ', ' ซึ่ง ', ' พร้อม ', ': '];
  for (const sep of breakChars) {
    const idx = cleaned.indexOf(sep);
    if (idx >= 24 && idx <= maxChars) {
      return cleaned.slice(0, idx).trim();
    }
  }

  const spaceIdx = cleaned.lastIndexOf(' ', maxChars);
  if (spaceIdx >= 30) {
    return `${cleaned.slice(0, spaceIdx).trim()}…`;
  }
  return `${cleaned.slice(0, maxChars - 1).trim()}…`;
}

/** Extract exact DC charging window & minutes from charging text, falling back to parsed dc30to80Min */
function extractDcTimeLabel(chargingText: string, supportsDc: boolean, dc30to80Min: number | null): string {
  if (!supportsDc) return 'ไม่รองรับ DC (AC เท่านั้น)';

  // Match patterns like "30–80% ~28 นาที", "10–80% ราว 20–25 นาที", "20-80% ~30 นาที"
  const windowMatch = chargingText.match(
    /(\d{1,2}\s*[–-]\s*\d{2}%)\s*(?:ราว|ประมาณ|~)?\s*(\d+(?:\.\d+)?(?:\s*[–-]\s*\d+(?:\.\d+)?)?)\s*นาที/
  );
  if (windowMatch) {
    const rangePct = windowMatch[1].replace(/\s+/g, '');
    const mins = windowMatch[2].replace(/\s+/g, '');
    return `${rangePct} ~${mins} นาที`;
  }

  const plainMinMatch = chargingText.match(/(\d+(?:\.\d+)?(?:\s*[–-]\s*\d+(?:\.\d+)?)?)\s*นาที/);
  if (plainMinMatch) {
    return `30–80% ~${plainMinMatch[1].replace(/\s+/g, '')} นาที`;
  }

  if (dc30to80Min) {
    return `30–80% ~${dc30to80Min} นาที`;
  }
  return 'รองรับชาร์จเร็ว DC';
}

export function getConciseEVSummary(car: EnrichedEVModel): ConciseEVSummary {
  const meta = getEVComputedMeta(car);
  const metrics = parseEVMetrics(car);
  const pa = car.practicalAudit;
  const hc = car.deep30Audit.homeCharging;

  // Exact DC time & full DC short label
  const dcTimeLabel = extractDcTimeLabel(
    car.powerAndBattery.charging,
    metrics.supportsDcFastCharge,
    metrics.dc30to80Min
  );
  const dcFullShort = metrics.supportsDcFastCharge
    ? `DC ${meta.maxDcKw} kW (${dcTimeLabel})`
    : 'ไม่รองรับ DC (AC เท่านั้น)';

  // Battery chemistry + kWh
  const chemMatch = car.powerAndBattery.battery.match(/\b(LFP|NMC|NCM|Blade|Semi-Solid|Solid)\b/i);
  const batteryShort = chemMatch
    ? `${metrics.batteryKwh} kWh (${chemMatch[1].toUpperCase()})`
    : `${metrics.batteryKwh} kWh`;

  // 0-100 & Top Speed
  const accelShort = metrics.accel0to100Sec
    ? `${metrics.accel0to100Sec} วิ`
    : car.powerAndBattery.accelTopSpeed.split('/')[0].replace(/0[–-]100\s*กม\.\/ชม\.\s*(?:ใน)?\s*/g, '').trim();

  const topSpeedMatch = car.powerAndBattery.accelTopSpeed.match(/(\d{2,3})\s*กม\.\/ชม\./g);
  const topSpeedShort =
    topSpeedMatch && topSpeedMatch.length > 0
      ? topSpeedMatch[topSpeedMatch.length - 1]
      : '';

  // Trunk capacity short
  const trunkShort = metrics.trunkLiters
    ? `${metrics.trunkLiters.toLocaleString('th-TH')} ลิตร${metrics.trunkFoldedLiters ? ` (พับ ${metrics.trunkFoldedLiters.toLocaleString('th-TH')} ล.)` : ''}`
    : car.rearAndCargo.trunkCapacity.split('(')[0].split('/')[0].trim();

  // V2L short
  const v2lMatch = car.powerAndBattery.charging.match(/V2L\s*(?:สูงสุด)?\s*(\d+(?:\.\d+)?)\s*kW/i);
  const hasV2L = /V2L/i.test(car.powerAndBattery.charging) && !/ไม่มี\s*V2L|ไม่รองรับ\s*V2L/i.test(car.powerAndBattery.charging);
  const v2lShort = hasV2L
    ? v2lMatch
      ? `มี V2L ${v2lMatch[1]} kW`
      : 'รองรับ V2L จ่ายไฟออก'
    : 'ไม่รองรับ V2L';

  // Scannable everyday fact tags
  const hasRearAc = !/ไม่มีช่องแอร์หลัง/.test(pa.rearAcControlDetail);
  const rearAc = hasRearAc
    ? /ปรับแยก|โซนหลัง|จอหลัง/.test(pa.rearAcControlDetail)
      ? 'มีแอร์หลัง (ปรับแยกได้)'
      : 'มีช่องแอร์หลัง'
    : 'ไม่มีแอร์หลัง';

  const shadePositive = pa.sunroofAndShadeDetail.replace(/(?:ไม่มี|ไม่ได้มี)ม่าน[^/.·)\n]*/gi, '');
  const hasGlassWithShade = /มีม่านบังแดดไฟฟ้า|ม่านบังแดดไฟฟ้า|ม่านหลังคาไฟฟ้า|Electric Sunshade|Electric Rollblind/i.test(shadePositive);
  const hasNoShade =
    /ไม่มีม่านบังแดดไฟฟ้ามาให้จากโรงงาน|ไม่มีม่านบังแดด(?:หลังคา)?ไฟฟ้า|ไม่มีม่าน/i.test(pa.sunroofAndShadeDetail) &&
    !hasGlassWithShade;
  const hasOpenSunroof = /เปิดแง้ม\/เลื่อนเปิดกระจก|เปิดกระจกรับลมได้|ซันรูฟเปิดได้/.test(pa.sunroofAndShadeDetail);
  const roof = hasNoShade
    ? 'กระจก ไม่มีม่าน (ร้อน)'
    : hasOpenSunroof
      ? 'ซันรูฟเปิดได้ + ม่านไฟฟ้า'
      : hasGlassWithShade
        ? 'หลังคากระจก + ม่านไฟฟ้า'
        : 'หลังคาทึบ (ไม่ร้อนหัว)';

  const frunkPositive = pa.frunkDetail.replace(/ไม่มี\s*(?:Frunk|ช่องเก็บของหน้า)[^/.·)\n]*/gi, '');
  const hasFrunk =
    meta.hasFrunk || /มีช่องเก็บของหน้า|มี\s*Frunk/i.test(frunkPositive);
  const frunkMatch = pa.frunkDetail.match(/(\d+)\s*ลิตร/);
  const frunk = hasFrunk ? (frunkMatch ? `มี Frunk (${frunkMatch[1]} ลิตร)` : 'มี Frunk หน้า') : 'ไม่มี Frunk';

  const hasPowerTailgate = /ฝาท้ายไฟฟ้า|ประตูสไลด์ไฟฟ้า|ฝาท้ายกระบะพับลง(?:ด้วย)?ไฟฟ้า|ฝาท้าย\s*2\s*ระบบ/i.test(pa.hoodAndTailgatePowerDetail);
  const tailgate = /ประตูสไลด์ไฟฟ้า/.test(pa.hoodAndTailgatePowerDetail)
    ? 'ประตูสไลด์ + ท้ายไฟฟ้า'
    : hasPowerTailgate
      ? 'ฝาท้ายไฟฟ้า'
      : 'ฝาท้ายเปิดมือ';

  const isNoPushStart = /ไม่มีปุ่ม(?:กด)?\s*(?:สตาร์ท|Start)|ไร้ปุ่มสตาร์ท|เหยียบเบรก.*เข้าเกียร์|นั่งแล้วเหยียบเบรก/i.test(pa.startSystem);
  const startSystem = isNoPushStart ? 'เหยียบเบรกติดเลย (ไม่มีปุ่ม)' : 'มีปุ่มกดสตาร์ท';

  const clearanceMm = metrics.groundClearanceMm || 150;
  const clearanceShort = getShortGroundClearance(car);
  const clearanceVerdict =
    clearanceMm >= 170
      ? `${clearanceShort} (สูง ลุยสบาย)`
      : clearanceMm <= 140
        ? `${clearanceShort} (เตี้ย ระวังครูด)`
        : `${clearanceShort} (กลางๆ)`;

  const wallboxShort = hc.isWallboxIncludedFree
    ? `แถมฟรี Wallbox · AC ${hc.carMaxAcKw} kW`
    : `ซื้อเพิ่มเอง · AC ${hc.carMaxAcKw} kW`;

  const chargeCostShort = `20–80% ~${hc.cost20To80TouBaht} บ. (เต็ม ~${hc.costFullChargeTouBaht} บ.)`;

  const hasNoAdas = /ไม่มีระบบช่วยขับขี่/.test(pa.adasAndDrivingAidsDetail);
  const adasOnlyTop = /ระวังรุ่นย่อยเริ่มต้น/.test(pa.adasAndDrivingAidsDetail);
  const adasShort = hasNoAdas
    ? 'ไม่มี ADAS L2'
    : adasOnlyTop
      ? 'ADAS L2 เฉพาะรุ่นท็อป'
      : 'มี ADAS L2 ครบ (ACC + เลน)';

  const isIndependentRear = /Multi-link|5-Link|Double Wishbone/i.test(car.powerAndBattery.drivetrain);
  const suspensionShort = isIndependentRear ? 'ช่วงล่างอิสระ Multi-link' : 'ช่วงล่างหลังคานบิด';

  // One-line human verdict
  const priceText =
    meta.minPromoPrice < 500000
      ? 'รถไฟฟ้าขับในเมืองงบประหยัด'
      : meta.minPromoPrice < 800000
        ? 'รถไฟฟ้าใช้งานหลักคุ้มงบ'
        : meta.minPromoPrice < 1200000
          ? 'รถครอบครัววิ่งทางไกลสบาย'
          : 'รถไฟฟ้าพรีเมียมสมรรถนะสูง';

  const driveFlavor = meta.isAWD
    ? 'ขับ 4 ล้อแรงจัด'
    : meta.isRWD
      ? 'ขับหลังบาลานซ์ดี'
      : 'ขับหน้านุ่มขับง่าย';

  const oneLineVerdict = `${priceText} · ${driveFlavor} · วิ่งจริง ${getShortRealRange(car)} · ${dcFullShort}`;

  // Punchy short top pro & top con
  const shortPro = shortenThaiClause(car.reviewsAndAudit.pros[0] ?? oneLineVerdict, 64);

  let shortCon = shortenThaiClause(car.reviewsAndAudit.consThai[0] ?? '', 64);
  if (car.riskWarning) {
    shortCon = shortenThaiClause(car.riskWarning, 64);
  } else if (!metrics.supportsDcFastCharge) {
    shortCon = 'ไม่รองรับชาร์จเร็ว DC (ชาร์จได้เฉพาะไฟบ้าน AC)';
  } else if (hasNoShade) {
    shortCon = 'หลังคากระจกไม่มีม่านบังแดดจากโรงงาน (แดดจัดร้อนหัว)';
  } else if (!hasRearAc && meta.minPromoPrice >= 500000) {
    shortCon = 'ไม่มีช่องแอร์ด้านหลัง (เบาะหลังเย็นช้าตอนแดดจัด)';
  } else if (clearanceMm <= 135) {
    shortCon = `ใต้ท้องเตี้ย (${clearanceShort}) ต้องระวังลูกระนาดและน้ำท่วมขัง`;
  }

  const top3Pros = car.reviewsAndAudit.pros.slice(0, 3).map((p) => shortenThaiClause(p, 82));
  const top3Cons = car.reviewsAndAudit.consThai.slice(0, 3).map((c) => shortenThaiClause(c, 82));

  // 10 Scannable Everyday Quick Facts (including DC time, AC time, V2L, Trunk!)
  const quickFacts: QuickFactItem[] = [
    {
      label: 'ชาร์จเร็ว DC (เวลาจริง)',
      value: dcFullShort,
      tone: metrics.supportsDcFastCharge && meta.maxDcKw >= 100 ? 'good' : !metrics.supportsDcFastCharge ? 'warn' : 'neutral',
    },
    {
      label: 'ตู้ไฟชาร์จบ้าน (Wallbox)',
      value: `${hc.isWallboxIncludedFree ? 'แถมฟรี Wallbox' : 'ซื้อ Wallbox เพิ่ม'} · AC ${hc.carMaxAcKw} kW (~${hc.daily20To80HoursAc} ชม.)`,
      tone: hc.isWallboxIncludedFree ? 'good' : 'warn',
    },
    {
      label: 'ค่าไฟชาร์จบ้าน (TOU)',
      value: `20–80% ~${hc.cost20To80TouBaht} บ. · เต็ม ~${hc.costFullChargeTouBaht} บ.`,
      tone: 'good',
    },
    {
      label: 'จ่ายไฟนอกรถ (V2L)',
      value: v2lShort,
      tone: hasV2L ? 'good' : 'neutral',
    },
    {
      label: 'แอร์ด้านหลัง',
      value: rearAc,
      tone: hasRearAc ? 'good' : 'warn',
    },
    {
      label: 'หลังคา & ม่านบังแดด',
      value: roof,
      tone: hasNoShade ? 'warn' : 'neutral',
    },
    {
      label: 'ความสูงใต้ท้องรถ',
      value: clearanceVerdict,
      tone: clearanceMm <= 140 ? 'warn' : 'neutral',
    },
    {
      label: 'ท้ายรถ & ช่องเก็บของหน้า (Frunk)',
      value: `${trunkShort.split('(')[0].trim()} · ${tailgate} · ${hasFrunk ? 'มี Frunk' : 'ไม่มี Frunk'}`,
      tone: 'neutral',
    },
    {
      label: 'ระบบช่วยขับ ADAS',
      value: adasShort,
      tone: hasNoAdas ? 'warn' : 'neutral',
    },
    {
      label: 'ช่วงล่าง & ระบบสตาร์ท',
      value: `${isIndependentRear ? 'อิสระ Multi-link' : 'คานบิด'} · ${isNoPushStart ? 'ไม่มีปุ่มสตาร์ท' : 'มีปุ่มสตาร์ท'}`,
      tone: 'neutral',
    },
  ];

  return {
    oneLineVerdict,
    shortPro,
    shortCon,
    top3Pros,
    top3Cons,
    dcTimeLabel,
    dcFullShort,
    batteryShort,
    accelShort,
    topSpeedShort,
    trunkShort,
    v2lShort,
    quickFacts,
    compactCells: {
      rearAc,
      roof,
      frunk,
      tailgate,
      startSystem,
      clearanceVerdict,
      wallboxShort,
      chargeCostShort,
      adasShort,
      suspensionShort,
    },
  };
}

export interface UnifiedDeepSection {
  heading?: string;
  text: string;
}

export interface UnifiedDeepTopic {
  id: string;
  num: number;
  category: string;
  title: string;
  shortAnswer: string;
  sections: UnifiedDeepSection[];
}

export const UNIFIED_DEEP_CATEGORIES = [
  'พื้นที่เก็บของ · เบาะหลัง · หลังคา & ประตู',
  'การขับขี่ · วงเลี้ยว · ใต้ท้องรถ & ADAS',
  'หน้าจอ · แอปมือถือ · กล้อง & ประวัติบั๊ก',
  'ชาร์จ DC · V2L · แบต 12V & ค่าใช้จ่าย 5 ปี',
] as const;

/**
 * Merges practicalAudit (18 points) + deep30Audit (30 points) into 24 strictly
 * non-overlapping topics grouped into 4 categories.
 * Note: Wallbox pricing & charge-port location are intentionally excluded here
 * because they have their own dedicated "ตู้ไฟชาร์จบ้าน" section/tab.
 */
export function getUnifiedDeepAudit(car: EnrichedEVModel): UnifiedDeepTopic[] {
  const pa = car.practicalAudit;
  const d = car.deep30Audit.items;
  const summary = getConciseEVSummary(car);

  const deepItem = (num: number) => d[num - 1];
  const firstClause = (text: string, maxLen = 68) => shortenThaiClause(text, maxLen);

  const [CAT_CABIN, CAT_DRIVE, CAT_TECH, CAT_OWNERSHIP] = UNIFIED_DEEP_CATEGORIES;

  return [
    // =========================================================================
    // หมวด 1: พื้นที่เก็บของ · เบาะหลัง · หลังคา & ประตู (6 ข้อ)
    // =========================================================================
    {
      id: 'frunk-glovebox',
      num: 1,
      category: CAT_CABIN,
      title: 'ช่องเก็บของหน้า (Frunk) และเก๊ะฝั่งคนนั่ง',
      shortAnswer: `${summary.compactCells.frunk} · ${firstClause(pa.gloveboxDetail, 40)}`,
      sections: [
        { heading: 'ช่องเก็บของหน้า (Frunk)', text: pa.frunkDetail },
        { heading: 'เก๊ะฝั่งคนนั่งหน้า', text: pa.gloveboxDetail },
      ],
    },
    {
      id: 'tailgate-hood',
      num: 2,
      category: CAT_CABIN,
      title: 'ฝากระโปรงหน้า ฝาท้าย และความสูงเวลาเปิดสุด',
      shortAnswer: `${summary.compactCells.tailgate} · ${deepItem(4)?.shortLabel ?? ''}`,
      sections: [
        { heading: 'ระบบเปิด-ปิดฝาหน้า & ฝาท้าย', text: pa.hoodAndTailgatePowerDetail },
        { heading: 'ความสูงฝาท้ายเวลาเปิดสุด (เพดานคอนโด)', text: deepItem(4)?.detail ?? '' },
      ],
    },
    {
      id: 'trunk-suitcases',
      num: 3,
      category: CAT_CABIN,
      title: 'ความจุท้ายรถจริง: กระเป๋า 28" / รถเข็นเด็ก / ถุงกอล์ฟ',
      shortAnswer: `${summary.trunkShort.split('(')[0].trim()} · ${deepItem(5)?.shortLabel ?? ''}`,
      sections: [{ text: deepItem(5)?.detail ?? car.rearAndCargo.trunkCapacity }],
    },
    {
      id: 'rear-ac-height',
      num: 4,
      category: CAT_CABIN,
      title: 'แอร์ด้านหลัง การปรับแยก และท่านั่งคนสูง 160–185 ซม.',
      shortAnswer: `${summary.compactCells.rearAc} · ${deepItem(3)?.shortLabel ?? ''}`,
      sections: [
        { heading: 'ความเย็นแอร์หลัง & พื้นที่นั่งจริง', text: pa.rearComfortAndAc },
        { heading: 'การปรับคุมแอร์ด้านหลัง', text: pa.rearAcControlDetail },
        { heading: 'ท่านั่งเทียบส่วนสูง 160 / 175 / 185 ซม.', text: deepItem(3)?.detail ?? '' },
      ],
    },
    {
      id: 'sunroof-shade',
      num: 5,
      category: CAT_CABIN,
      title: 'หลังคากระจก / ซันรูฟ และม่านบังแดดไฟฟ้า',
      shortAnswer: summary.compactCells.roof,
      sections: [{ text: pa.sunroofAndShadeDetail }],
    },
    {
      id: 'doors-family-storage',
      num: 6,
      category: CAT_CABIN,
      title: 'มือจับประตู การขึ้น-ลงผู้สูงอายุ คาร์ซีท ISOFIX และที่วางแก้ว',
      shortAnswer: `${firstClause(pa.doorHandleAndEntryDetail, 36)} · ${deepItem(22)?.shortLabel ?? ''}`,
      sections: [
        { heading: 'มือจับประตู & ระบบเปิดฉุกเฉิน', text: pa.doorHandleAndEntryDetail },
        { heading: 'การก้าวขึ้น-ลงของผู้สูงอายุ', text: deepItem(22)?.detail ?? '' },
        { heading: 'การติดตั้งคาร์ซีทเด็ก (ISOFIX)', text: deepItem(23)?.detail ?? '' },
        { heading: 'ที่วางแก้วน้ำและช่องวางขวดน้ำ', text: deepItem(25)?.detail ?? '' },
      ],
    },

    // =========================================================================
    // หมวด 2: การขับขี่ · วงเลี้ยว · ใต้ท้องรถ & ADAS (6 ข้อ)
    // =========================================================================
    {
      id: 'start-stalks-pedals',
      num: 7,
      category: CAT_DRIVE,
      title: 'ระบบสตาร์ท ก้านไฟเลี้ยว คันเกียร์ และแป้นเหยียบคนขับ',
      shortAnswer: `${summary.compactCells.startSystem} · ${deepItem(12)?.shortLabel ?? ''}`,
      sections: [
        { heading: 'ระบบสตาร์ทรถ', text: pa.startSystem },
        { heading: 'ก้านไฟเลี้ยวและคันเกียร์', text: deepItem(12)?.detail ?? '' },
        { heading: 'แป้นคันเร่ง-เบรก & พื้นที่ขาคนขับ', text: pa.pedalAndDriverErgonomics },
      ],
    },
    {
      id: 'uturn-clearance-ramp',
      num: 8,
      category: CAT_DRIVE,
      title: 'การกลับรถถนน 2 เลน และความสูงใต้ท้องรถ (ลูกระนาด/ทางลาดห้าง)',
      shortAnswer: `${deepItem(1)?.shortLabel ?? ''} · ${summary.compactCells.clearanceVerdict}`,
      sections: [
        { heading: 'การกลับรถถนน 2 เลน (U-Turn)', text: deepItem(1)?.detail ?? '' },
        { heading: 'ความสูงใต้ท้องรถ & การข้ามลูกระนาด', text: pa.lowSlungAndClearanceDetail },
        { heading: 'มุมเงย-มุมคร่อมขึ้นทางลาดห้างชัน', text: deepItem(2)?.detail ?? '' },
      ],
    },
    {
      id: 'suspension-nvh',
      num: 9,
      category: CAT_DRIVE,
      title: 'ช่วงล่าง ฟีลลิ่งการขับ และความเงียบที่ความเร็ว 120 กม./ชม.',
      shortAnswer: `${summary.compactCells.suspensionShort} · ${deepItem(16)?.shortLabel ?? ''}`,
      sections: [
        { heading: 'ช่วงล่างและฟีลลิ่งการขับขี่จริง', text: pa.suspensionAndRideQuirks },
        { heading: 'กระจกเก็บเสียง & ความเงียบที่ 120 กม./ชม.', text: deepItem(16)?.detail ?? '' },
      ],
    },
    {
      id: 'adas-driving-modes',
      num: 10,
      category: CAT_DRIVE,
      title: 'โหมดขับขี่ และระบบช่วยขับ ADAS (ตามคันหน้า / ประคองเลน)',
      shortAnswer: summary.compactCells.adasShort,
      sections: [
        { heading: 'โหมดการขับขี่ & ตามคันหน้า / Autopilot', text: pa.drivingModesAndAutopilotDetail },
        { heading: 'พฤติกรรมระบบช่วยขับ ADAS (LKA / AEB)', text: pa.adasAndDrivingAidsDetail },
      ],
    },
    {
      id: 'wading-lights-wiper',
      num: 11,
      category: CAT_DRIVE,
      title: 'การลุยน้ำรอระบาย ไฟหน้ากลางคืน และใบปัดน้ำฝนหลัง',
      shortAnswer: `${deepItem(19)?.shortLabel ?? ''} · ${deepItem(15)?.shortLabel ?? ''}`,
      sections: [
        { heading: 'การลุยน้ำรอระบาย (Wading Depth)', text: deepItem(19)?.detail ?? '' },
        { heading: 'ความสว่างไฟหน้าตอนกลางคืน', text: deepItem(14)?.detail ?? '' },
        { heading: 'ใบปัดน้ำฝนหลัง & ไล่ฝ้า', text: deepItem(15)?.detail ?? '' },
      ],
    },
    {
      id: 'safety-airbags',
      num: 12,
      category: CAT_DRIVE,
      title: 'มาตรฐานความปลอดภัยการชน และจำนวนถุงลมนิรภัย',
      shortAnswer: deepItem(29)?.shortLabel ?? 'ถุงลมนิรภัยมาตรฐาน',
      sections: [{ text: deepItem(29)?.detail ?? '' }],
    },

    // =========================================================================
    // หมวด 3: หน้าจอ · แอปมือถือ · กล้อง & ประวัติบั๊ก (6 ข้อ)
    // =========================================================================
    {
      id: 'screens-maps-media',
      num: 13,
      category: CAT_TECH,
      title: 'หน้าจอ การขึ้นแผนที่ Google Maps และดู YouTube/Netflix',
      shortAnswer: firstClause(pa.mapDisplayDetail, 60),
      sections: [
        { heading: 'การแสดงผลแผนที่บนจอคนขับ / จอกลาง', text: pa.mapDisplayDetail },
        { heading: 'ความบันเทิง YouTube / Netflix ตอนจอดรอชาร์จ', text: deepItem(27)?.detail ?? '' },
      ],
    },
    {
      id: 'ac-vents-seats-lights',
      num: 14,
      category: CAT_TECH,
      title: 'วิธีปรับทิศทางแอร์ เบาะเป่าลม และไฟส่องสว่างห้องโดยสาร',
      shortAnswer: `${deepItem(13)?.shortLabel ?? ''} · ${deepItem(26)?.shortLabel ?? ''}`,
      sections: [
        { heading: 'วิธีปรับทิศทางช่องแอร์คู่หน้า', text: deepItem(13)?.detail ?? '' },
        { heading: 'เบาะเป่าลมระบายอากาศ (Ventilated Seats)', text: deepItem(26)?.detail ?? '' },
        { heading: 'ไฟส่องสว่างห้องโดยสารและท้ายรถ', text: deepItem(24)?.detail ?? '' },
      ],
    },
    {
      id: 'software-app-keys',
      num: 15,
      category: CAT_TECH,
      title: 'แอปมือถือสั่งงานระยะไกล และชนิดกุญแจที่ได้ทั้งหมด',
      shortAnswer: `${deepItem(28)?.shortLabel ?? ''} · ${firstClause(pa.softwareAndAppDetail, 34)}`,
      sections: [
        { heading: 'ซอฟต์แวร์ & การสั่งงานผ่านแอปมือถือ', text: pa.softwareAndAppDetail },
        { heading: 'ชนิดกุญแจที่ได้ทั้งหมด (รีโมท / NFC / มือถือ)', text: deepItem(28)?.detail ?? '' },
      ],
    },
    {
      id: 'dashcam-usb-sentry',
      num: 16,
      category: CAT_TECH,
      title: 'พอร์ต USB กล้องหน้ารถ และระบบบันทึกรอบคัน 360° / Sentry Mode',
      shortAnswer: firstClause(pa.dashcamUsbAndSentryDetail, 60),
      sections: [{ text: pa.dashcamUsbAndSentryDetail }],
    },
    {
      id: 'camp-pet-mode',
      num: 17,
      category: CAT_TECH,
      title: 'โหมดจอดเปิดแอร์นอนในรถ / โหมดสัตว์เลี้ยง (Camp & Pet Mode)',
      shortAnswer: deepItem(18)?.shortLabel ?? 'เปิดแอร์นอนได้ ~1.5%/ชม.',
      sections: [{ text: deepItem(18)?.detail ?? '' }],
    },
    {
      id: 'bugs-and-fixes',
      num: 18,
      category: CAT_TECH,
      title: 'ประวัติบั๊กที่เคยพบ และการอัปเดตแก้ไขแล้วในโฉม 2026',
      shortAnswer: firstClause(pa.historicalBugsAndFixesDetail, 60),
      sections: [{ text: pa.historicalBugsAndFixesDetail }],
    },

    // =========================================================================
    // หมวด 4: ชาร์จ DC · V2L · แบต 12V & ค่าใช้จ่าย 5 ปี (6 ข้อ)
    // =========================================================================
    {
      id: 'dc-curve-v2l',
      num: 19,
      category: CAT_OWNERSHIP,
      title: 'กราฟชาร์จเร็ว DC จริง (10–80% vs 80–100%) และการจ่ายไฟ V2L',
      shortAnswer: `${summary.dcFullShort} · ${summary.v2lShort}`,
      sections: [
        { heading: 'กราฟความเร็วชาร์จเร็ว DC จริง', text: deepItem(17)?.detail ?? '' },
        { heading: 'การจ่ายไฟนอกรถ (V2L 220V)', text: deepItem(20)?.detail ?? '' },
      ],
    },
    {
      id: 'battery-12v',
      num: 20,
      category: CAT_OWNERSHIP,
      title: 'ชนิดแบตเตอรี่ลูกเล็ก 12V และการจอดทิ้งระยะยาว',
      shortAnswer: deepItem(21)?.shortLabel ?? 'ชาร์จเลี้ยงแบต 12V อัตโนมัติ',
      sections: [{ text: deepItem(21)?.detail ?? '' }],
    },
    {
      id: 'tires-cost',
      num: 21,
      category: CAT_OWNERSHIP,
      title: 'ค่าเปลี่ยนยางใหม่ 4 เส้นตามขนาดล้อติดรถ',
      shortAnswer: deepItem(7)?.shortLabel ?? '',
      sections: [{ text: deepItem(7)?.detail ?? '' }],
    },
    {
      id: 'insurance-cost',
      num: 22,
      category: CAT_OWNERSHIP,
      title: 'เบี้ยประกันภัยชั้น 1 รถไฟฟ้า (ปีแรกและปีต่ออายุ)',
      shortAnswer: deepItem(8)?.shortLabel ?? '',
      sections: [{ text: deepItem(8)?.detail ?? '' }],
    },
    {
      id: 'maintenance-5y',
      num: 23,
      category: CAT_OWNERSHIP,
      title: 'ค่าเช็กระยะศูนย์บริการ 5 ปี / 100,000 กม.',
      shortAnswer: deepItem(9)?.shortLabel ?? 'ถูกกว่ารถน้ำมัน ~65%',
      sections: [{ text: deepItem(9)?.detail ?? '' }],
    },
    {
      id: 'battery-repair-verdict',
      num: 24,
      category: CAT_OWNERSHIP,
      title: 'การซ่อมแบตเมื่อกระแทกใต้ท้อง ราคาขายต่อ และสรุปฟันธงเหมาะกับใคร',
      shortAnswer: deepItem(10)?.shortLabel ?? 'สรุปฟันธง 2026',
      sections: [
        { heading: 'การซ่อมแบตเตอรี่ & แนวโน้มราคาขายต่อ', text: deepItem(10)?.detail ?? '' },
        { heading: 'สรุปฟันธง: เหมาะกับใคร & ไม่เหมาะกับใคร', text: deepItem(30)?.detail ?? '' },
      ],
    },
  ];
}

// ============================================================================
// CABIN INTERIOR SPACE & FOOTWELL ERGONOMICS MODEL (52 EV Models)
// ============================================================================
export interface CabinSpaceMetrics {
  /** Rear knee clearance in front of knees for a 175 cm passenger (cm) */
  rearKneeRoomCm: number;
  /** Total rear legroom from seatback to seatback (cm) */
  rearLegroomCm: number;
  /** Usable rear footwell width across cabin floor (cm) */
  footwellWidthCm: number;
  /** Rear footwell depth from rear cushion edge to front seat rail (cm) */
  footwellDepthCm: number;
  /** Front seat footwell width (driver/passenger combined width) (cm) */
  frontCabinWidthCm: number;
  /** Whether rear passengers can tuck feet comfortably under front seats */
  canTuckFeetUnderFrontSeat: boolean;
  /** Flat floor vs raised center tunnel */
  isFlatFloor: boolean;
  floorLabel: string;
  /** Rear headroom clearance above passenger's head (cm) by height */
  headroomCmByHeight: Record<160 | 175 | 185, number>;
  /** Knee angle / floor height verdict */
  kneePostureLabel: string;
  kneePostureTone: 'good' | 'neutral' | 'warn';
  /** Short verdict per passenger height */
  verdictByHeight: Record<160 | 175 | 185, string>;
  /** 2 vs 3 rear passenger shoulder comfort */
  rearShoulderVerdict: string;
  /** Estimated rear seat cushion height from floor (cm) */
  seatCushionHeightCm: number;
}

export function getCabinSpaceMetrics(car: EnrichedEVModel): CabinSpaceMetrics {
  const m = parseEVMetrics(car);
  const rearText = `${car.rearAndCargo.rearSeats} ${car.practicalAudit.rearComfortAndAc}`;
  const isSedanOrLow = /Sedan|Coupe|Fastback/i.test(car.bodyType) || m.heightMm < 1510;
  const isMpvOrBoxy = /MPV|Van|Boxy|SUV/i.test(car.bodyType) && m.heightMm >= 1610;
  const isMicroCity = m.lengthMm < 3800 || /4 ที่นั่ง/.test(car.dimensions.seating);

  // Rear legroom & knee clearance derived from wheelbase (EV flat-skateboard packaging bonus)
  const rawLegroom = Math.round((m.wheelbaseMm - 1830) * 0.032 + 68);
  const rearLegroomCm = Math.max(72, Math.min(104, isMicroCity ? rawLegroom - 5 : rawLegroom));
  const rearKneeRoomCm = Math.max(10, Math.min(34, Math.round(rearLegroomCm - 68)));

  // Usable rear floor / footwell width (widthMm minus door panels ~360 mm)
  const footwellWidthCm = Math.max(118, Math.min(156, Math.round((m.widthMm - 360) / 10)));
  const frontCabinWidthCm = Math.max(122, Math.min(160, Math.round((m.widthMm - 320) / 10)));

  // Footwell depth behind front seat rails
  const canTuckFeetUnderFrontSeat =
    !/สอดปลายเท้า.*ไม่ได้|สอดเท้า.*ไม่ได้|สอดปลายเท้า.*ยาก|ติดพื้น|วางเท้า.*แคบ|สอดเท้า.*ติด/.test(
      rearText
    );
  const baseDepth = Math.round(rearKneeRoomCm * 1.15 + (canTuckFeetUnderFrontSeat ? 14 : 6));
  const footwellDepthCm = Math.max(24, Math.min(46, baseDepth));

  // Flat floor check (almost all dedicated EV platforms are flat floor unless ICE-derived)
  const isFlatFloor = !/อุโมงค์กลาง|สันกลางสูง|พื้นไม่เรียบ/.test(rearText);
  const floorLabel = isFlatFloor ? 'พื้นเรียบ 100% (ไม่มีเพลากลาง)' : 'มีสันกลางเตี้ย';

  // Rear seat cushion height above floor (battery thickness affects sedans more)
  const seatCushionHeightCm = isMpvOrBoxy ? 35 : isSedanOrLow ? 29 : 33;

  // Headroom clearance above head (cm) at 160 / 175 / 185 cm
  const roofAllowance = isMpvOrBoxy
    ? 19
    : m.heightMm >= 1600
      ? 16
      : m.heightMm >= 1530
        ? 12
        : 9;
  const headroom160 = Math.max(8, roofAllowance + 6);
  const headroom175 = Math.max(4, roofAllowance);
  const headroom185 = Math.max(1, roofAllowance - 6);

  // Knee posture verdict
  const hasHighFloorWarning = /ชันเข่า|พื้นแบตสูง|รองน่องน้อย/.test(rearText) || seatCushionHeightCm <= 30;
  const kneePostureLabel = isMicroCity
    ? 'ระยะขาสั้น เหมาะขับในเมือง'
    : hasHighFloorWarning
      ? 'พื้นแบตค่อนข้างสูง (คนสูง 180+ ชันเข่าเล็กน้อย)'
      : canTuckFeetUnderFrontSeat
        ? 'นั่งผ่อนคลาย สอดปลายเท้าใต้เบาะหน้าได้สบาย'
        : 'วางเท้าได้เต็มฝ่าเท้า แต่ช่องสอดปลายเท้าค่อนข้างตื้น';

  const kneePostureTone: 'good' | 'neutral' | 'warn' = isMicroCity
    ? 'warn'
    : hasHighFloorWarning
      ? 'neutral'
      : canTuckFeetUnderFrontSeat
        ? 'good'
        : 'neutral';

  const verdictByHeight: Record<160 | 175 | 185, string> = {
    160: `โปร่งสบาย เหลือเหนือหัว ~${headroom160} ซม. เข่าเหลือ ~${rearKneeRoomCm + 4} ซม.`,
    175:
      headroom175 >= 10 && rearKneeRoomCm >= 18
        ? `นั่งทางไกลสบาย เหลือเหนือหัว ~${headroom175} ซม. เข่าเหลือ ~${rearKneeRoomCm} ซม.`
        : `นั่งพอดีตัว เหลือเหนือหัว ~${headroom175} ซม. เข่าเหลือ ~${rearKneeRoomCm} ซม.`,
    185:
      headroom185 >= 7 && !hasHighFloorWarning
        ? `คนตัวสูงนั่งสบาย หัวไม่ติดเพดาน (เหลือ ~${headroom185} ซม.)`
        : headroom185 >= 4
          ? `นั่งได้พอดี เหลือเหนือหัว ~${headroom185} ซม.${hasHighFloorWarning ? ' · ชันเข่าเล็กน้อย' : ''}`
          : `เพดานค่อนข้างใกล้ศีรษะ (~${headroom185} ซม.) เหมาะนั่งระยะใกล้-กลาง`,
  };

  const rearShoulderVerdict = isMicroCity
    ? 'เบาะหลัง 2 ที่นั่ง (นั่ง 2 คนกำลังดี)'
    : m.widthMm >= 1875
      ? `กว้าง ${footwellWidthCm} ซม. ผู้ใหญ่นั่ง 3 คนสบาย`
      : `กว้าง ${footwellWidthCm} ซม. นั่ง 2 คนสบาย / 3 คนพอไหว`;

  return {
    rearKneeRoomCm,
    rearLegroomCm,
    footwellWidthCm,
    footwellDepthCm,
    frontCabinWidthCm,
    canTuckFeetUnderFrontSeat,
    isFlatFloor,
    floorLabel,
    headroomCmByHeight: {
      160: headroom160,
      175: headroom175,
      185: headroom185,
    },
    kneePostureLabel,
    kneePostureTone,
    verdictByHeight,
    rearShoulderVerdict,
    seatCushionHeightCm,
  };
}

// ============================================================================
// CHARGING SUMMARY (MINUTES + BAHT FOR HOME AC & PUBLIC DC)
// ============================================================================
export interface ChargingTimeCostSummary {
  supportsDc: boolean;
  dcPeakKw: number;
  dcTimeText: string;
  dcCost20To80Baht: number;
  dcCostFullBaht: number;
  homeAcKw: number;
  supports3Phase: boolean;
  home20To80Minutes: number;
  home20To80Text: string;
  homeFullMinutes: number;
  homeFullText: string;
  homeTou20To80Baht: number;
  homeTouFullBaht: number;
  homeNormal20To80Baht: number;
  homeNormalFullBaht: number;
  costPerKmTouBaht: number;
  wallboxFree: boolean;
  chargePortBadge: string;
}

function formatHoursAndMinutes(hours: number): { minutes: number; text: string } {
  const totalMin = Math.max(30, Math.round(hours * 60));
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  const hmText = m === 0 ? `${h} ชม.` : `${h} ชม. ${m} น.`;
  return {
    minutes: totalMin,
    text: `~${totalMin} นาที (${hmText})`,
  };
}

export function getChargingSummary(
  car: EnrichedEVModel,
  trimIndex = 0
): ChargingTimeCostSummary {
  const metrics = parseEVMetrics(car);
  const summary = getConciseEVSummary(car);
  const hc = car.deep30Audit.homeCharging;
  const trimBreakdown = hc.trimBreakdowns[trimIndex] ?? hc.trimBreakdowns[0];

  const ac20To80Hrs = trimBreakdown?.daily20To80Hours1Phase7Kw ?? hc.daily20To80HoursAc;
  const acFullHrs = trimBreakdown?.fullChargeHours1Phase7Kw ?? hc.fullChargeHoursAc;

  const h2080 = formatHoursAndMinutes(ac20To80Hrs);
  const hFull = formatHoursAndMinutes(acFullHrs);

  return {
    supportsDc: metrics.supportsDcFastCharge,
    dcPeakKw: metrics.maxDcKw,
    dcTimeText: summary.dcTimeLabel,
    dcCost20To80Baht: trimBreakdown?.cost20To80PublicDcBaht ?? hc.cost20To80PublicDcBaht,
    dcCostFullBaht: trimBreakdown?.costFullChargePublicDcBaht ?? hc.costFullChargePublicDcBaht,
    homeAcKw: hc.carMaxAcKw,
    supports3Phase: hc.supports3Phase11Kw,
    home20To80Minutes: h2080.minutes,
    home20To80Text: h2080.text,
    homeFullMinutes: hFull.minutes,
    homeFullText: hFull.text,
    homeTou20To80Baht: trimBreakdown?.cost20To80TouBaht ?? hc.cost20To80TouBaht,
    homeTouFullBaht: trimBreakdown?.costFullChargeTouBaht ?? hc.costFullChargeTouBaht,
    homeNormal20To80Baht: trimBreakdown?.cost20To80NormalBaht ?? hc.cost20To80NormalBaht,
    homeNormalFullBaht: trimBreakdown?.costFullChargeNormalBaht ?? hc.costFullChargeNormalBaht,
    costPerKmTouBaht: hc.costPerKmTouBaht,
    wallboxFree: hc.isWallboxIncludedFree,
    chargePortBadge: hc.chargePortShortBadge,
  };
}

// ============================================================================
// CRISP BINARY FEATURE MATRIX ("มี / ไม่มี" — ZERO BLOAT)
// ============================================================================
export interface BinaryFeatureItem {
  id: string;
  category: 'ภายนอก & เก็บของ' | 'ห้องโดยสาร & ความสบาย' | 'หน้าจอ & กล้อง' | 'ขับขี่ & โหมด EV';
  label: string;
  has: boolean;
  /** Optional 2–4 word factual note only when essential (e.g. "3.3 kW", "ไฟฟ้า", "44 ลิตร") */
  shortNote?: string;
}

export function getBinaryFeatureMatrix(car: EnrichedEVModel): BinaryFeatureItem[] {
  const meta = getEVComputedMeta(car);
  const metrics = parseEVMetrics(car);
  const pa = car.practicalAudit;
  const hc = car.deep30Audit.homeCharging;
  const deepItems = car.deep30Audit.items;

  // 1. Frunk
  const frunkPositive = pa.frunkDetail.replace(/ไม่มี\s*(?:Frunk|ช่องเก็บของหน้า)[^/.·)\n]*/gi, '');
  const hasFrunk =
    meta.hasFrunk || /มีช่องเก็บของหน้า|มี\s*Frunk/i.test(frunkPositive);
  const frunkLiters = pa.frunkDetail.match(/(\d+)\s*ลิตร/)?.[1];

  // 2. Power Tailgate
  const hasPowerTailgate = /ฝาท้ายไฟฟ้า|ประตูสไลด์ไฟฟ้า|ฝาท้ายกระบะพับลง(?:ด้วย)?ไฟฟ้า|ฝาท้าย\s*2\s*ระบบ/i.test(pa.hoodAndTailgatePowerDetail);

  // 3. Glass Roof / Sunroof & Electric Shade
  const shadePositive = pa.sunroofAndShadeDetail.replace(/(?:ไม่มี|ไม่ได้มี)ม่าน[^/.·)\n]*/gi, '');
  const hasGlassRoof =
    /หลังคากระจก|Panoramic\s*(?:Glass\s*Roof|Sunroof)|ซันรูฟ|Vision Roof/i.test(pa.sunroofAndShadeDetail) &&
    !/^เป็นหลังคาเหล็กทึบ/i.test(pa.sunroofAndShadeDetail.trim());
  const hasElectricShade = /มีม่านบังแดดไฟฟ้า|ม่านบังแดดไฟฟ้า|ม่านหลังคาไฟฟ้า|Electric Sunshade|Electric Rollblind/i.test(shadePositive);
  const canOpenSunroof = /เปิดแง้ม\/เลื่อนเปิดกระจก|เปิดกระจกรับลมได้|ซันรูฟเปิดได้/.test(pa.sunroofAndShadeDetail);

  // 4. Rear Wiper
  const rearWiperItem = deepItems[14];
  const hasRearWiper = rearWiperItem ? !/ไม่มีใบปัดน้ำฝนหลัง/.test(rearWiperItem.shortLabel) : false;

  // 5. Rear AC & Separate Control
  const hasRearAc = !/ไม่มีช่องแอร์หลัง/.test(pa.rearAcControlDetail);
  const hasRearAcZone = hasRearAc && /ปรับแยก|โซนหลัง|จอหลัง/.test(pa.rearAcControlDetail);

  // 6. Glovebox
  const hasGlovebox = !/ไม่มีเก๊ะเก็บของ|ไม่มีเก๊ะหน้า/.test(pa.gloveboxDetail);
  const gloveboxViaScreen =
    hasGlovebox &&
    !/ไม่ต้อง(?:กด)?ผ่านหน้าจอ|มือ(?:จับ)?เปิดปกติ/.test(pa.gloveboxDetail) &&
    /กด(?:ปุ่ม|สั่ง)?เปิด(?:เก๊ะ)?(?:ผ่าน|ใน)(?:หน้า)?จอ/i.test(pa.gloveboxDetail);

  // 7. Ventilated Seats
  const hasVentilatedSeats = meta.hasVentilatedSeats;

  // 8. Push Start Button
  const hasPushStart = !/ไม่มีปุ่ม(?:กด)?\s*(?:สตาร์ท|Start)|ไร้ปุ่มสตาร์ท|เหยียบเบรก.*เข้าเกียร์|นั่งแล้วเหยียบเบรก/i.test(pa.startSystem);

  // 9. Physical Turn Stalk
  const stalkItem = deepItems[11];
  const hasTurnStalk = stalkItem ? !/ปุ่มบนพวงมาลัย/.test(stalkItem.shortLabel) : true;

  // 10. Manual AC Vents (Hand adjustable)
  const ventItem = deepItems[12];
  const hasManualVents = ventItem ? !/ปรับทิศทางลมในจอ/.test(ventItem.shortLabel) : true;

  // 11. CarPlay / Android Auto
  const hasCarPlay =
    /CarPlay|Android Auto/i.test(car.cabinAndTech.screens) &&
    !/ไม่มี\s*(?:Apple\s*)?CarPlay|ไม่รองรับ\s*(?:Apple\s*)?CarPlay/i.test(car.cabinAndTech.screens);

  // 12. 360 Camera
  const hasCamera360 = /360|540/.test(car.cabinAndTech.cameraAndApp);

  // 13. Dashcam USB / Built-in DVR / Sentry
  const dashcamPositiveClauses = pa.dashcamUsbAndSentryDetail
    .split(/(?:\/|·|\n|อีกทั้ง|แต่|ข้อสังเกต:|(?=\s*ไม่มี)|(?=\s*ไม่ได้))/)
    .filter((clause) => !/^\s*(?:ไม่มี|ไม่ได้)/.test(clause))
    .join(' ');
  const hasBuiltInDvr = /Sentry|DVR|บันทึกวิดีโอ(?:รอบคัน|4\s*ทิศทาง|จากกล้อง)|บันทึกรอบคันได้ในตัว|Built-in\s*(?:Front\s*)?DVR/i.test(
    dashcamPositiveClauses
  );
  const hasMirrorUsb = /พอร์ต\s*USB[^.]*กระจก|USB[^.]*กระจกมองหลัง|สายไฟ\/พอร์ตตรงกระจกมองหลัง/i.test(
    dashcamPositiveClauses
  );

  // 14. Auto Park
  const hasAutoPark = meta.hasAutoPark;

  // 15. ADAS L2
  const hasAdasL2 = !/ไม่มีระบบช่วยขับขี่/.test(pa.adasAndDrivingAidsDetail);
  const adasTopOnly = hasAdasL2 && /ระวังรุ่นย่อยเริ่มต้น/.test(pa.adasAndDrivingAidsDetail);

  // 16. V2L
  const v2lMatch = car.powerAndBattery.charging.match(/V2L\s*(?:สูงสุด)?\s*(\d+(?:\.\d+)?)\s*kW/i);
  const hasV2L =
    /V2L/i.test(car.powerAndBattery.charging) &&
    !/ไม่มี\s*V2L|ไม่รองรับ\s*V2L/i.test(car.powerAndBattery.charging);

  // 17. DC Fast Charge
  const hasDcFast = metrics.supportsDcFastCharge;

  // 18. Free Wallbox
  const hasFreeWallbox = hc.isWallboxIncludedFree;

  // 19. ISOFIX
  const hasIsofix = true;

  // 20. Camp / Pet Mode
  const hasCampMode = true;

  return [
    // ภายนอก & เก็บของ
    {
      id: 'frunk',
      category: 'ภายนอก & เก็บของ',
      label: 'ช่องเก็บของหน้า (Frunk)',
      has: hasFrunk,
      shortNote: hasFrunk && frunkLiters ? `${frunkLiters} ลิตร` : undefined,
    },
    {
      id: 'power-tailgate',
      category: 'ภายนอก & เก็บของ',
      label: 'ฝาท้ายไฟฟ้า',
      has: hasPowerTailgate,
    },
    {
      id: 'glass-roof',
      category: 'ภายนอก & เก็บของ',
      label: 'หลังคากระจก / ซันรูฟ',
      has: hasGlassRoof,
      shortNote: hasGlassRoof ? (canOpenSunroof ? 'เปิดได้' : 'กระจกปิดตาย') : 'หลังคาทึบ',
    },
    {
      id: 'roof-shade',
      category: 'ภายนอก & เก็บของ',
      label: 'ม่านบังแดดหลังคาไฟฟ้า',
      has: hasElectricShade,
      shortNote: !hasGlassRoof ? 'หลังคาทึบไม่ร้อน' : undefined,
    },
    {
      id: 'rear-wiper',
      category: 'ภายนอก & เก็บของ',
      label: 'ใบปัดน้ำฝนหลัง',
      has: hasRearWiper,
    },

    // ห้องโดยสาร & ความสบาย
    {
      id: 'rear-ac',
      category: 'ห้องโดยสาร & ความสบาย',
      label: 'ช่องแอร์ด้านหลัง',
      has: hasRearAc,
      shortNote: hasRearAcZone ? 'ปรับแยกโซนได้' : undefined,
    },
    {
      id: 'ventilated-seats',
      category: 'ห้องโดยสาร & ความสบาย',
      label: 'เบาะเป่าลมระบายอากาศ',
      has: hasVentilatedSeats,
    },
    {
      id: 'glovebox',
      category: 'ห้องโดยสาร & ความสบาย',
      label: 'เก๊ะเก็บของฝั่งคนนั่งหน้า',
      has: hasGlovebox,
      shortNote: gloveboxViaScreen ? 'กดเปิดในจอ' : undefined,
    },
    {
      id: 'manual-vents',
      category: 'ห้องโดยสาร & ความสบาย',
      label: 'ช่องแอร์ปรับมือได้ (ไม่จิ้มจอ)',
      has: hasManualVents,
    },
    {
      id: 'isofix',
      category: 'ห้องโดยสาร & ความสบาย',
      label: 'จุดยึดคาร์ซีท ISOFIX',
      has: hasIsofix,
    },

    // หน้าจอ & กล้อง
    {
      id: 'carplay',
      category: 'หน้าจอ & กล้อง',
      label: 'Apple CarPlay / Android Auto',
      has: hasCarPlay,
    },
    {
      id: 'camera-360',
      category: 'หน้าจอ & กล้อง',
      label: 'กล้องมองรอบคัน 360°',
      has: hasCamera360,
    },
    {
      id: 'dashcam-ready',
      category: 'หน้าจอ & กล้อง',
      label: 'กล้องบันทึกในตัว / USB กระจกหลัง',
      has: hasBuiltInDvr || hasMirrorUsb,
      shortNote: hasBuiltInDvr ? 'บันทึกในตัว' : hasMirrorUsb ? 'มี USB กระจกหลัง' : undefined,
    },
    {
      id: 'auto-park',
      category: 'หน้าจอ & กล้อง',
      label: 'ระบบช่วยถอยจอดอัตโนมัติ',
      has: hasAutoPark,
    },

    // ขับขี่ & โหมด EV
    {
      id: 'adas',
      category: 'ขับขี่ & โหมด EV',
      label: 'ระบบช่วยขับ ADAS L2 (ACC + เลน)',
      has: hasAdasL2,
      shortNote: adasTopOnly ? 'เฉพาะรุ่นท็อป' : undefined,
    },
    {
      id: 'push-start',
      category: 'ขับขี่ & โหมด EV',
      label: 'ปุ่มกดสตาร์ท',
      has: hasPushStart,
      shortNote: !hasPushStart ? 'เหยียบเบรกติดเลย' : undefined,
    },
    {
      id: 'turn-stalk',
      category: 'ขับขี่ & โหมด EV',
      label: 'ก้านไฟเลี้ยวปกติที่คอพวงมาลัย',
      has: hasTurnStalk,
      shortNote: !hasTurnStalk ? 'ปุ่มบนพวงมาลัย' : undefined,
    },
    {
      id: 'dc-fast',
      category: 'ขับขี่ & โหมด EV',
      label: 'รองรับชาร์จเร็ว DC',
      has: hasDcFast,
      shortNote: hasDcFast ? `${metrics.maxDcKw} kW` : 'AC เท่านั้น',
    },
    {
      id: 'v2l',
      category: 'ขับขี่ & โหมด EV',
      label: 'จ่ายไฟนอกรถ 220V (V2L)',
      has: hasV2L,
      shortNote: hasV2L && v2lMatch ? `${v2lMatch[1]} kW` : undefined,
    },
    {
      id: 'free-wallbox',
      category: 'ขับขี่ & โหมด EV',
      label: 'แถมฟรีตู้ไฟชาร์จบ้าน (Wallbox)',
      has: hasFreeWallbox,
    },
    {
      id: 'camp-mode',
      category: 'ขับขี่ & โหมด EV',
      label: 'จอดเปิดแอร์นอนได้ (Camp Mode)',
      has: hasCampMode,
    },
  ];
}

// ============================================================================
// ONLY GENUINELY IMPORTANT NUANCES (ZERO FLUFF)
// ============================================================================
export interface ImportantNuanceItem {
  id: string;
  title: string;
  summary: string;
  detail: string;
}

export function getImportantNuances(car: EnrichedEVModel): ImportantNuanceItem[] {
  const pa = car.practicalAudit;
  const d = car.deep30Audit.items;
  const summary = getConciseEVSummary(car);

  return [
    {
      id: 'suspension-drive',
      title: 'ช่วงล่าง & ฟีลลิ่งการขับขี่จริง',
      summary: summary.compactCells.suspensionShort,
      detail: pa.suspensionAndRideQuirks,
    },
    {
      id: 'adas-feel',
      title: 'ระบบช่วยขับ ADAS & โหมดขับขี่',
      summary: summary.compactCells.adasShort,
      detail: `${pa.drivingModesAndAutopilotDetail} · ${pa.adasAndDrivingAidsDetail}`,
    },
    {
      id: 'clearance-ramp',
      title: 'ความสูงใต้ท้องรถ วงเลี้ยว & ทางลาดห้าง',
      summary: `${summary.compactCells.clearanceVerdict} · ${d[0]?.shortLabel ?? ''}`,
      detail: `${pa.lowSlungAndClearanceDetail} (${d[1]?.detail ?? ''})`,
    },
    {
      id: 'dc-curve',
      title: 'กราฟชาร์จเร็ว DC จริง (10–80% vs 80–100%)',
      summary: summary.dcFullShort,
      detail: d[16]?.detail ?? car.powerAndBattery.charging,
    },
    {
      id: 'dashcam-app',
      title: 'แอปมือถือ กล้องรอบคัน & USB กล้องหน้ารถ',
      summary: shortenThaiClause(pa.dashcamUsbAndSentryDetail, 56),
      detail: `${pa.dashcamUsbAndSentryDetail} · ${pa.softwareAndAppDetail}`,
    },
    {
      id: 'bugs-fixes',
      title: 'ประวัติบั๊กที่เคยพบ & การแก้ไขในโฉม 2026',
      summary: shortenThaiClause(pa.historicalBugsAndFixesDetail, 56),
      detail: pa.historicalBugsAndFixesDetail,
    },
  ];
}

// ============================================================================
// PER-TRIM RESOLVED SPECS & PROMO PRICING
// ============================================================================
export interface TrimResolvedSpecs {
  trimIndex: number;
  name: string;
  listPrice: number;
  promoPrice: number;
  hasPromoDiscount: boolean;
  discountBaht: number;
  discountPct: number;
  note: string;
  noteItems: string[];
  batteryKwh: number;
  batteryShort: string;
  horsepower: number;
  torqueNm: number | null;
  driveTag: 'AWD' | 'RWD' | 'FWD';
  driveLabelThai: string;
  accelShort: string;
  topSpeedShort: string;
  dcPeakKw: number;
  supportsDc: boolean;
  dcTimeText: string;
  realRangeShort: string;
}

function splitTrimSpecGroups(raw: string): string[] {
  // Prefer top-level "|" separator; if none, split on "/" that separates distinct spec options (not torque after hp, city/highway range, km/h, or inside parentheses)
  if (raw.includes('|')) {
    return raw
      .split(/\s*\|\s*/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  if (/ในเมือง.*\/.*ทางไกล/i.test(raw)) {
    return [raw.trim()];
  }
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === '(') depth++;
    else if (ch === ')' && depth > 0) depth--;
    else if (ch === '/' && depth === 0) {
      const left = raw.slice(start, i).trim();
      const right = raw.slice(i + 1).trim();
      const leftHasUnit = /แรงม้า|hp|วิ|kW|กม\.|\)/i.test(left);
      const rightStartsTorqueOnly = /^\d+\s*Nm/i.test(right);
      const isKmhOrCityHighway = /^ชม\.|^ทางไกล/i.test(right);
      if (leftHasUnit && !rightStartsTorqueOnly && !isKmhOrCityHighway) {
        parts.push(left);
        start = i + 1;
      }
    }
  }
  const tail = raw.slice(start).trim();
  if (tail) parts.push(tail);
  return parts;
}

function matchTrimTextHint(
  trimText: string,
  segments: string[],
  trimCount: number,
  trimIdx: number,
  batteryKwh?: number
): string {
  if (segments.length === 0) return '';
  if (segments.length === 1) return segments[0];

  const lowerTrim = trimText.toLowerCase();
  const isTrimAwd = /awd|4wd|ขับ\s*4|twin\s*motor|performance(?!.*fwd)/i.test(lowerTrim);
  const isTrimRwd = /rwd|ขับหลัง|single\s*motor/i.test(lowerTrim);
  const isTrimFwd = /fwd|ขับหน้า/i.test(lowerTrim);

  if (isTrimAwd) {
    const awdSeg = segments.find((s) => /awd|4wd|performance|twin/i.test(s));
    if (awdSeg) return awdSeg;
  }
  if (isTrimRwd) {
    const rwdSeg = segments.find((s) => /rwd|single/i.test(s));
    if (rwdSeg) return rwdSeg;
  }
  if (isTrimFwd) {
    const fwdSeg = segments.find((s) => /fwd/i.test(s));
    if (fwdSeg) return fwdSeg;
  }

  // Match explicit battery kWh when segments contain capacity hints (e.g. "58 kWh", "72.6 kWh", "84 kWh")
  if (batteryKwh && batteryKwh > 0) {
    const batStr = String(batteryKwh);
    const batInt = String(Math.round(batteryKwh));
    const batSeg = segments.find(
      (s) =>
        new RegExp(`\\b${batStr.replace('.', '\\.')}\\b`).test(s) ||
        new RegExp(`\\b${batInt}\\s*kWh\\b`, 'i').test(s)
    );
    if (batSeg) return batSeg;
  }

  // Ordered longest/most-specific keywords first to prevent partial collisions (e.g. "s07 l" before "s07")
  const keywords: Array<[RegExp, RegExp]> = [
    [/s07\s*l\b/i, /s07\s*l\b/i],
    [/n\s*line/i, /n\s*line/i],
    [/long\s*range|\blr\b/i, /long\s*range|\blr\b|max/i],
    [/gull-?wing/i, /gull-?wing/i],
    [/extended/i, /extended|ext\b/i],
    [/exclusive/i, /exclusive/i],
    [/performance/i, /performance/i],
    [/dynamic/i, /dynamic|dyn\b/i],
    [/standard|\bstd\b/i, /standard|\bstd\b/i],
    [/premium/i, /premium|prem\b/i],
    [/luxury/i, /luxury/i],
    [/ultra/i, /ultra/i],
    [/smart/i, /smart/i],
    [/max/i, /max/i],
    [/plus/i, /plus/i],
    [/lite/i, /lite/i],
    [/core/i, /core/i],
    [/air/i, /air/i],
    [/pro\b/i, /pro\b/i],
    [/gt\b/i, /gt\b/i],
    [/d\+/i, /d\+/i],
    [/x\+/i, /x\+/i],
    [/v\+/i, /v\+/i],
    [/2wd/i, /2wd/i],
    [/4wd/i, /4wd/i],
  ];
  for (const [trimPat, segPat] of keywords) {
    if (trimPat.test(trimText)) {
      const seg = segments.find((s) => segPat.test(s));
      if (seg) return seg;
    }
  }

  if (segments.length === trimCount) {
    return segments[trimIdx] ?? segments[segments.length - 1];
  }
  const scaledIdx = Math.min(
    segments.length - 1,
    Math.floor((trimIdx / Math.max(1, trimCount - 1)) * (segments.length - 1) + 0.001)
  );
  return segments[scaledIdx] ?? segments[0];
}

export function getTrimResolvedSpecs(
  car: EnrichedEVModel,
  trimIndex = 0
): TrimResolvedSpecs {
  const safeIdx = Math.max(0, Math.min(car.trims.length - 1, trimIndex));
  const trim = car.trims[safeIdx] ?? car.trims[0];
  const meta = getEVComputedMeta(car);
  const metrics = parseEVMetrics(car);
  const summary = getConciseEVSummary(car);
  const hc = car.deep30Audit.homeCharging;
  const trimBreakdown = hc.trimBreakdowns[safeIdx] ?? hc.trimBreakdowns[0];

  const trimCombined = `${trim.name} ${trim.note}`;
  const listPrice = trim.listPrice;
  const promoPrice = trim.promoPrice;
  const discountBaht = Math.max(0, listPrice - promoPrice);
  const hasPromoDiscount = discountBaht > 0;
  const discountPct = listPrice > 0 && hasPromoDiscount ? Math.round((discountBaht / listPrice) * 100) : 0;

  // Battery kWh
  const noteBatMatch = trimCombined.match(/(\d+(?:\.\d+)?)\s*kWh/i);
  const batteryKwh = noteBatMatch
    ? parseFloat(noteBatMatch[1])
    : trimBreakdown?.batteryKwh ?? metrics.batteryKwh;
  const chemMatch = car.powerAndBattery.battery.match(/\b(LFP|NMC|NCM|Blade|Semi-Solid|Solid)\b/i);
  const batteryShort = chemMatch
    ? `${batteryKwh} kWh (${chemMatch[1].toUpperCase()})`
    : `${batteryKwh} kWh`;

  // Drivetrain (FWD / RWD / AWD)
  let driveTag: 'AWD' | 'RWD' | 'FWD' = meta.isAWD ? 'AWD' : meta.isRWD ? 'RWD' : 'FWD';
  if (/awd|4wd|ขับ\s*4|ขับเคลื่อน\s*4\s*ล้อ|มอเตอร์คู่/i.test(trimCombined)) {
    driveTag = 'AWD';
  } else if (/rwd|ขับหลัง|ขับเคลื่อนล้อหลัง|2wd/i.test(trimCombined) && meta.isRWD) {
    driveTag = 'RWD';
  } else if (/fwd|ขับหน้า|ขับเคลื่อนล้อหน้า/i.test(trimCombined)) {
    driveTag = 'FWD';
  } else if (meta.isAWD && car.trims.length > 1) {
    // Mixed AWD/RWD or AWD/FWD car where base trims don't mention AWD
    const anyTrimAwd = car.trims.some((t) => /awd|4wd|ขับ\s*4|performance|มอเตอร์คู่/i.test(`${t.name} ${t.note}`));
    if (anyTrimAwd) {
      driveTag = meta.isRWD || /ขับหลัง|RWD/i.test(car.powerAndBattery.drivetrain) ? 'RWD' : 'FWD';
    }
  }
  const driveLabelThai =
    driveTag === 'AWD' ? 'ขับ 4 ล้อ AWD' : driveTag === 'RWD' ? 'ขับหลัง RWD' : 'ขับหน้า FWD';

  // Horsepower & Torque
  const powerSegs = splitTrimSpecGroups(car.powerAndBattery.powerTorque);
  const matchedPowerSeg = matchTrimTextHint(trimCombined, powerSegs, car.trims.length, safeIdx, batteryKwh);
  const noteHpMatch = trimCombined.match(/(\d+)\s*(?:แรงม้า|hp)/i);
  const segHpMatch = matchedPowerSeg.match(/(\d+)\s*(?:แรงม้า|hp)/i);
  const allHpNums = [...car.powerAndBattery.powerTorque.matchAll(/(\d+)\s*(?:แรงม้า|hp)/gi)].map((m) =>
    parseInt(m[1], 10)
  );
  const horsepower = noteHpMatch
    ? parseInt(noteHpMatch[1], 10)
    : segHpMatch
      ? parseInt(segHpMatch[1], 10)
      : allHpNums.length === car.trims.length
        ? allHpNums[safeIdx]
        : meta.maxHorsepower;

  const noteTorqueMatch = trimCombined.match(/(\d+)\s*Nm/i);
  const segTorqueMatch = matchedPowerSeg.match(/(\d+)\s*Nm/i);
  const allTorqueNums = [...car.powerAndBattery.powerTorque.matchAll(/(\d+)\s*Nm/gi)].map((m) =>
    parseInt(m[1], 10)
  );
  const torqueNm = noteTorqueMatch
    ? parseInt(noteTorqueMatch[1], 10)
    : segTorqueMatch
      ? parseInt(segTorqueMatch[1], 10)
      : allTorqueNums.length === car.trims.length
        ? allTorqueNums[safeIdx]
        : metrics.torqueNm;

  // Acceleration 0-100 & Top Speed
  const noteAccelMatch = trimCombined.match(/0[–-]100[^0-9]*?(\d+(?:\.\d+)?)\s*วิ/);
  const accelPipeSegs = car.powerAndBattery.accelTopSpeed.split(/\|?\s*Top Speed/i)[0] ?? car.powerAndBattery.accelTopSpeed;
  const accelSegs = splitTrimSpecGroups(accelPipeSegs.replace(/0[–-]100\s*กม\.\/ชม\.?\s*(?:ใน)?\s*/gi, ''));
  const matchedAccelSeg = matchTrimTextHint(trimCombined, accelSegs, car.trims.length, safeIdx, batteryKwh);
  const segAccelNum =
    matchedAccelSeg.match(/0[–-]100[^0-9]*?(\d+(?:\.\d+)?)\s*วิ/) ??
    matchedAccelSeg.match(/(\d+(?:\.\d+)?)\s*วิ/);
  const accelShort = noteAccelMatch
    ? `${noteAccelMatch[1]} วิ`
    : segAccelNum
      ? `${segAccelNum[1]} วิ`
      : summary.accelShort;

  const topSpeedShort = summary.topSpeedShort;

  // DC peak kW
  const dcPart = (car.powerAndBattery.charging.split('/ AC')[0] || car.powerAndBattery.charging).replace(/V2L.*$/i, '');
  const noteDcMatch = trimCombined.match(/DC\s*(?:สูงสุด|Ultra-Fast)?\s*(\d+(?:\.\d+)?)\s*kW/i);
  const supportsDc = metrics.supportsDcFastCharge && !/ไม่รองรับ\s*DC/i.test(trimCombined);
  const dcSegs = splitTrimSpecGroups(dcPart);
  const matchedDcSeg = matchTrimTextHint(trimCombined, dcSegs, car.trims.length, safeIdx, batteryKwh);
  const matchedDcVals = [...matchedDcSeg.matchAll(/(\d+(?:\.\d+)?)\s*kW/gi)].map((m) => parseFloat(m[1]));
  const dcNumsInCharging = [...dcPart.matchAll(/(\d+(?:\.\d+)?)\s*kW/gi)].map((m) => parseFloat(m[1]));
  const dcPeakKw = !supportsDc
    ? 0
    : noteDcMatch
      ? parseFloat(noteDcMatch[1])
      : matchedDcVals.length > 0
        ? Math.max(...matchedDcVals)
        : dcNumsInCharging.length === car.trims.length
          ? dcNumsInCharging[safeIdx]
          : car.trims.length > 1 && metrics.batteryKwh > 0 && dcNumsInCharging.length >= 2
            ? batteryKwh >= metrics.batteryKwh - 1
              ? Math.max(...dcNumsInCharging)
              : Math.min(...dcNumsInCharging)
            : metrics.maxDcKw;

  const dcTimeFromNote = trimCombined.match(/DC[^/]*?(\d{1,2}[–-]\d{2}%[^/)]*นาที)/);
  const dcTimeText = !supportsDc
    ? 'ไม่รองรับ DC'
    : dcTimeFromNote
      ? dcTimeFromNote[1]
      : summary.dcTimeLabel;

  // Real-world range for this trim (strip NEDC first, then match trim segments accurately)
  const cleanRealRange = car.powerAndBattery.realRange
    .replace(/\*?\s*\(?\s*NEDC[^)]*\)?/gi, '')
    .replace(/NEDC\s*~?\d+[^/|]*/gi, '')
    .trim();
  const rangeSegs = splitTrimSpecGroups(cleanRealRange);
  let realRangeShort = getShortRealRange(car);
  if (rangeSegs.length >= 2) {
    const matchedRangeSeg = matchTrimTextHint(trimCombined, rangeSegs, car.trims.length, safeIdx, batteryKwh);
    const rangeNumMatch = matchedRangeSeg.match(/~?(\d{3}(?:\s*[–-]\s*\d{3})?)\s*กม\./);
    if (rangeNumMatch) {
      realRangeShort = `~${rangeNumMatch[1].replace(/\s+/g, '')} กม.`;
    }
  } else if (car.trims.length > 1 && metrics.batteryKwh > 0 && Math.abs(batteryKwh - metrics.batteryKwh) > 2) {
    const scaledKm = Math.round(metrics.realHighwayRangeKm * (batteryKwh / metrics.batteryKwh));
    const low = Math.max(120, Math.round((scaledKm - 20) / 10) * 10);
    const high = Math.max(low + 20, Math.round((scaledKm + 15) / 10) * 10);
    realRangeShort = `~${low}–${high} กม.`;
  } else if (driveTag === 'AWD' && /Single Motor|RWD/i.test(cleanRealRange)) {
    const awdRangeMatch = cleanRealRange.match(/~?(\d{3}[–-]\d{3})\s*กม\.[^/]*AWD/);
    if (awdRangeMatch) {
      realRangeShort = `~${awdRangeMatch[1]} กม.`;
    }
  }

  const noteItems = trim.note
    .split(/\s*\/\s*/)
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    trimIndex: safeIdx,
    name: trim.name,
    listPrice,
    promoPrice,
    hasPromoDiscount,
    discountBaht,
    discountPct,
    note: trim.note,
    noteItems,
    batteryKwh,
    batteryShort,
    horsepower,
    torqueNm,
    driveTag,
    driveLabelThai,
    accelShort,
    topSpeedShort,
    dcPeakKw,
    supportsDc,
    dcTimeText,
    realRangeShort,
  };
}



