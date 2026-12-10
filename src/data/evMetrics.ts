import { getEVComputedMeta, type EVModel } from './evData';

export interface ParsedEVMetrics {
  widthMm: number;
  lengthMm: number;
  heightMm: number;
  wheelbaseMm: number;
  turningRadiusM: number | null;
  groundClearanceMm: number;
  trunkLiters: number | null;
  trunkFoldedLiters: number | null;
  carryOnBags20Inch: number | null;
  batteryKwh: number;
  realCityRangeKm: number;
  realHighwayRangeKm: number;
  maxDcKw: number;
  supportsDcFastCharge: boolean;
  dc30to80Min: number | null;
  horsepower: number;
  torqueNm: number | null;
  accel0to100Sec: number | null;
  minPromoPrice: number;
}

export interface ThaiTripRoute {
  id: string;
  label: string;
  shortLabel: string;
  distanceKm: number;
  note: string;
}

export const THAI_TRIP_ROUTES: ThaiTripRoute[] = [
  {
    id: 'bkk-pattaya',
    label: 'กทม. – พัทยา (150 กม.)',
    shortLabel: 'พัทยา',
    distanceKm: 150,
    note: 'มอเตอร์เวย์สาย 7 วิ่งสบาย ตู้ DC แน่นตลอดสาย',
  },
  {
    id: 'bkk-huahin',
    label: 'กทม. – หัวหิน (200 กม.)',
    shortLabel: 'หัวหิน',
    distanceKm: 200,
    note: 'พระราม 2 – เพชรเกษม มีจุดชาร์จปั๊มใหญ่เพียบ',
  },
  {
    id: 'bkk-khaoyai',
    label: 'กทม. – เขาใหญ่ (205 กม.)',
    shortLabel: 'เขาใหญ่',
    distanceKm: 205,
    note: 'มีช่วงขึ้นเนินเขาเล็กน้อย กินไฟเพิ่ม ~5–10%',
  },
  {
    id: 'bkk-khonkaen',
    label: 'กทม. – ขอนแก่น (450 กม.)',
    shortLabel: 'ขอนแก่น',
    distanceKm: 450,
    note: 'มิตรภาพ ระยะกลาง แวะชาร์จแถวโคราชหรือสีคิ้ว',
  },
  {
    id: 'bkk-chiangmai',
    label: 'กทม. – เชียงใหม่ (700 กม.)',
    shortLabel: 'เชียงใหม่',
    distanceKm: 700,
    note: 'สายเอเชีย – พหลโยธิน ทางไกลยอดฮิต มีขึ้นเขาดอยขุนตาล',
  },
  {
    id: 'bkk-phuket',
    label: 'กทม. – ภูเก็ต (840 กม.)',
    shortLabel: 'ภูเก็ต',
    distanceKm: 840,
    note: 'สายใต้ยาวข้ามวัน ต้องวางแผนจุดแวะชาร์จให้แม่น',
  },
];

export interface TripSimParams {
  distanceKm: number;
  cruiseSpeedKmh: 90 | 100 | 110 | 120;
  startSocPct: number;
  reserveSocPct: number;
  dcRateThbPerKwh: number;
}

export interface TripStopPoint {
  stopNumber: number;
  atKm: number;
  chargeMinutes: number;
  addedKwh: number;
}

export interface TripSimResult {
  carId: string;
  carName: string;
  effectiveRangeFullKm: number;
  firstLegRangeKm: number;
  subsequentLegRangeKm: number;
  dcStopsCount: number;
  stops: TripStopPoint[];
  totalChargeMinutes: number;
  drivingMinutes: number;
  totalTripMinutes: number;
  estimatedDcCostThb: number;
  arrivalSocPct: number;
  notSuitableForHighway: boolean;
  warningText?: string;
}

function parseFirstNumber(text: string): number | null {
  const cleaned = text.replace(/,/g, '');
  const m = cleaned.match(/(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : null;
}

function parseAllNumbers(text: string): number[] {
  const cleaned = text.replace(/,/g, '');
  return [...cleaned.matchAll(/(\d+(?:\.\d+)?)/g)].map((m) => Number(m[1]));
}

export function parseEVMetrics(car: EVModel): ParsedEVMetrics {
  const meta = getEVComputedMeta(car);

  // 1. Dimensions W x L x H (mm)
  const dimClean = car.dimensions.w_l_h.replace(/,/g, '');
  const dimMatch = dimClean.match(/(\d{3,4})\s*[x×]\s*(\d{3,4})\s*[x×]\s*(\d{3,4})/i);
  const widthMm = dimMatch ? Number(dimMatch[1]) : 1800;
  const lengthMm = dimMatch ? Number(dimMatch[2]) : 4300;
  const heightMm = dimMatch ? Number(dimMatch[3]) : 1580;

  // 2. Wheelbase (mm)
  const wbClean = car.dimensions.wheelbase.replace(/,/g, '');
  const wbMatch = wbClean.match(/(\d{4})/);
  const wheelbaseMm = wbMatch ? Number(wbMatch[1]) : Math.round(lengthMm * 0.61);

  // 3. Turning radius (m)
  const trNums = parseAllNumbers(car.dimensions.turningRadius);
  const turningRadiusM = trNums.find((n) => n >= 3.5 && n <= 8.0) ?? null;

  // 4. Ground clearance (mm)
  const gcNums = parseAllNumbers(car.dimensions.groundClearance);
  const validGc = gcNums.filter((n) => n >= 100 && n <= 280);
  const groundClearanceMm =
    validGc.length > 0 ? Math.round(validGc.reduce((a, b) => a + b, 0) / validGc.length) : 150;

  // 5. Trunk capacity (L)
  const trunkClean = car.rearAndCargo.trunkCapacity.replace(/,/g, '');
  const trunkMatches = [...trunkClean.matchAll(/(\d{2,4})\s*ลิตร/g)].map((m) => Number(m[1]));
  let trunkLiters: number | null = null;
  let trunkFoldedLiters: number | null = null;
  if (trunkMatches.length >= 1) {
    // Handle case like Wuling Air EV where only folded capacity is listed ("พับเบาะหลังได้ ~704 ลิตร")
    if (/พื้นที่ท้ายเหลือน้อยมาก/.test(trunkClean)) {
      trunkLiters = 55;
      trunkFoldedLiters = trunkMatches[0];
    } else {
      trunkLiters = trunkMatches[0];
      if (trunkMatches.length >= 2 && trunkMatches[1] > trunkMatches[0]) {
        trunkFoldedLiters = trunkMatches[1];
      }
    }
  } else if (/กระบะท้าย/.test(trunkClean)) {
    trunkLiters = 1200;
  }

  const carryOnBags20Inch =
    trunkLiters !== null
      ? trunkLiters < 100
        ? 0
        : trunkLiters < 210
          ? 1
          : Math.min(10, Math.max(2, Math.round(trunkLiters / 72)))
      : null;

  // 6. Battery (kWh) — pick highest trim capacity for top comparison capability
  const batClean = car.powerAndBattery.battery.replace(/,/g, '');
  const batMatches = [...batClean.matchAll(/(\d+(?:\.\d+)?)\s*(?:\/\s*(\d+(?:\.\d+)?))?\s*kWh/gi)];
  const batCandidates: number[] = [];
  for (const m of batMatches) {
    if (m[1]) batCandidates.push(Number(m[1]));
    if (m[2]) batCandidates.push(Number(m[2]));
  }
  const batteryKwh =
    batCandidates.length > 0 ? Math.max(...batCandidates) : parseFirstNumber(batClean) ?? 50;

  // 7. Real-world city vs highway range (km)
  const rangeText = car.powerAndBattery.realRange
    .replace(/,/g, '')
    .replace(/\*?\s*\(?\s*NEDC[^)]*\)?/gi, '')
    .replace(/\d+(?:\s*[–-]\s*\d+)?\s*กม\.\/ชม\.?/gi, '');
  const cityPart = rangeText.split(/ทางไกล/)[0] ?? rangeText;
  const hwPart = rangeText.includes('ทางไกล') ? rangeText.split(/ทางไกล/)[1] : '';

  const extractKm = (part: string) =>
    [...part.matchAll(/(\d{3})(?:\s*[–-]\s*(\d{3}))?\s*กม\./g)].flatMap((m) =>
      [m[1], m[2]].filter(Boolean).map((n) => Number(n))
    );
  const cityNums = extractKm(cityPart).filter((n) => n >= 120 && n <= 800);
  const hwNums = extractKm(hwPart).filter((n) => n >= 120 && n <= 800);

  const realCityRangeKm =
    cityNums.length > 0 ? Math.max(...cityNums) : meta.maxRealRangeKm || 320;
  const realHighwayRangeKm =
    hwNums.length > 0
      ? Math.round((Math.min(...hwNums) + Math.max(...hwNums)) / 2)
      : Math.round(realCityRangeKm * 0.86);

  // 8. DC charging speed & 30-80% time
  const chgText = car.powerAndBattery.charging.replace(/,/g, '');
  const supportsDcFastCharge = meta.maxDcKw > 0 && !/ไม่รองรับ\s*DC/i.test(chgText);

  let dc30to80Min: number | null = null;
  if (supportsDcFastCharge) {
    const minMatch = chgText.match(/(\d+(?:\.\d+)?)\s*(?:[–-]\s*(\d+(?:\.\d+)?))?\s*นาที/);
    if (minMatch) {
      const a = Number(minMatch[1]);
      const b = minMatch[2] ? Number(minMatch[2]) : a;
      let rawMin = Math.round((a + b) / 2);
      // Normalize 10-80% or 0-80% down to equivalent 30-80% window for apples-to-apples comparison
      if (/10[–-]80%/.test(chgText)) {
        rawMin = Math.round(rawMin * (50 / 70));
      } else if (/0[–-]80%/.test(chgText)) {
        rawMin = Math.round(rawMin * (50 / 80));
      } else if (/10[–-]70%/.test(chgText)) {
        rawMin = Math.round(rawMin * (50 / 60));
      }
      dc30to80Min = Math.max(12, rawMin);
    } else if (meta.maxDcKw > 0) {
      // Physics estimate for 50% SoC replenishment at ~72% average charging curve efficiency
      dc30to80Min = Math.max(15, Math.round(((batteryKwh * 0.5) / (meta.maxDcKw * 0.72)) * 60));
    }
  }

  // 9. Torque (Nm) & 0-100 (sec)
  const torqueMatches = [...car.powerAndBattery.powerTorque.replace(/,/g, '').matchAll(/(\d+)\s*Nm/gi)].map(
    (m) => Number(m[1])
  );
  const torqueNm = torqueMatches.length > 0 ? Math.max(...torqueMatches) : null;

  const accelMatch = car.powerAndBattery.accelTopSpeed.match(/0[–-]100[^0-9]*?(\d+(?:\.\d+)?)\s*วิ/);
  const accel0to100Sec = accelMatch ? Number(accelMatch[1]) : null;

  return {
    widthMm,
    lengthMm,
    heightMm,
    wheelbaseMm,
    turningRadiusM,
    groundClearanceMm,
    trunkLiters,
    trunkFoldedLiters,
    carryOnBags20Inch,
    batteryKwh,
    realCityRangeKm,
    realHighwayRangeKm,
    maxDcKw: meta.maxDcKw,
    supportsDcFastCharge,
    dc30to80Min,
    horsepower: meta.maxHorsepower,
    torqueNm,
    accel0to100Sec,
    minPromoPrice: meta.minPromoPrice,
  };
}

const SPEED_EFFICIENCY_FACTOR: Record<TripSimParams['cruiseSpeedKmh'], number> = {
  90: 1.0,
  100: 0.92,
  110: 0.83,
  120: 0.74,
};

export function simulateHighwayTrip(car: EVModel, params: TripSimParams): TripSimResult {
  const m = parseEVMetrics(car);
  const speedFactor = SPEED_EFFICIENCY_FACTOR[params.cruiseSpeedKmh];

  // Top speed check for micro city EVs
  const topSpeedMatch = car.powerAndBattery.accelTopSpeed.match(/(\d{2,3})\s*กม\.\/ชม\./);
  const topSpeed = topSpeedMatch ? Number(topSpeedMatch[1]) : 160;
  const actualSpeed = Math.min(params.cruiseSpeedKmh, Math.max(80, topSpeed - 5));

  const effectiveRangeFullKm = Math.max(100, Math.round(m.realHighwayRangeKm * speedFactor));
  const usableFirstPct = Math.max(10, params.startSocPct - params.reserveSocPct) / 100;
  const usableNextPct = Math.max(15, 80 - params.reserveSocPct) / 100;

  const firstLegRangeKm = Math.round(effectiveRangeFullKm * usableFirstPct);
  const subsequentLegRangeKm = Math.max(60, Math.round(effectiveRangeFullKm * usableNextPct));

  const drivingMinutes = Math.round((params.distanceKm / actualSpeed) * 60);

  if (!m.supportsDcFastCharge) {
    const canReachWithoutCharge = params.distanceKm <= firstLegRangeKm;
    return {
      carId: car.id,
      carName: car.name,
      effectiveRangeFullKm,
      firstLegRangeKm,
      subsequentLegRangeKm,
      dcStopsCount: canReachWithoutCharge ? 0 : 1,
      stops: [],
      totalChargeMinutes: canReachWithoutCharge ? 0 : 240,
      drivingMinutes,
      totalTripMinutes: drivingMinutes + (canReachWithoutCharge ? 0 : 240),
      estimatedDcCostThb: 0,
      arrivalSocPct: canReachWithoutCharge
        ? Math.max(0, Math.round(params.startSocPct - (params.distanceKm / effectiveRangeFullKm) * 100))
        : 0,
      notSuitableForHighway: true,
      warningText: 'รุ่นนี้ไม่รองรับชาร์จเร็ว DC (ชาร์จได้เฉพาะ AC ไฟบ้าน) ไม่เหมาะวิ่งทริปข้ามจังหวัด',
    };
  }

  const stops: TripStopPoint[] = [];
  let coveredKm = firstLegRangeKm;
  let totalChargeMinutes = 0;
  let totalAddedKwh = 0;

  const base30to80Min = m.dc30to80Min ?? 30;
  const chargeDeltaPct = Math.max(20, 80 - params.reserveSocPct);
  const singleStopMinutes = Math.round(base30to80Min * (chargeDeltaPct / 50));
  const singleStopKwh = Number(((m.batteryKwh * chargeDeltaPct) / 100).toFixed(1));

  while (coveredKm < params.distanceKm && stops.length < 10) {
    const remainingKm = params.distanceKm - coveredKm;
    // On the final stop, only charge enough to arrive with reserveSocPct (min 20% top-up, max 80%)
    const neededPctForRemaining = Math.ceil((remainingKm / effectiveRangeFullKm) * 100);
    const isFinalStop = neededPctForRemaining <= chargeDeltaPct;
    const stopPct = isFinalStop
      ? Math.min(chargeDeltaPct, Math.max(20, neededPctForRemaining + 5))
      : chargeDeltaPct;
    const stopMinutes = Math.max(10, Math.round(base30to80Min * (stopPct / 50)));
    const addedKwh = Number(((m.batteryKwh * stopPct) / 100).toFixed(1));

    stops.push({
      stopNumber: stops.length + 1,
      atKm: coveredKm,
      chargeMinutes: stopMinutes,
      addedKwh,
    });
    totalChargeMinutes += stopMinutes;
    totalAddedKwh += addedKwh;
    coveredKm += Math.round((stopPct / 100) * effectiveRangeFullKm);
  }

  // Estimate arrival SoC
  let arrivalSocPct: number;
  if (stops.length === 0) {
    arrivalSocPct = Math.max(
      0,
      Math.round(params.startSocPct - (params.distanceKm / effectiveRangeFullKm) * 100)
    );
  } else {
    const lastStop = stops[stops.length - 1];
    const lastLegKm = Math.max(0, params.distanceKm - lastStop.atKm);
    const socAfterLastCharge = Math.min(
      80,
      params.reserveSocPct + Math.round((lastStop.addedKwh / m.batteryKwh) * 100)
    );
    arrivalSocPct = Math.max(
      params.reserveSocPct,
      Math.round(socAfterLastCharge - (lastLegKm / effectiveRangeFullKm) * 100)
    );
  }

  const estimatedDcCostThb = Math.round(totalAddedKwh * params.dcRateThbPerKwh);
  let warningText: string | undefined;
  if (topSpeed <= 115) {
    warningText = `Top Speed รุ่นนี้อยู่ที่ ~${topSpeed} กม./ชม. ควรวิ่งความเร็วไม่เกิน 90–100 กม./ชม.`;
  } else if (m.maxDcKw <= 45 && stops.length >= 2) {
    warningText = `ชาร์จ DC สูงสุด ${m.maxDcKw} kW ทำให้เวลารอชาร์จรวมค่อนข้างนานเมื่อวิ่งทางไกล`;
  }

  return {
    carId: car.id,
    carName: car.name,
    effectiveRangeFullKm,
    firstLegRangeKm,
    subsequentLegRangeKm,
    dcStopsCount: stops.length,
    stops,
    totalChargeMinutes,
    drivingMinutes,
    totalTripMinutes: drivingMinutes + totalChargeMinutes,
    estimatedDcCostThb,
    arrivalSocPct,
    notSuitableForHighway: false,
    warningText,
  };
}

export function formatMinutesThai(totalMinutes: number): string {
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hrs === 0) return `${mins} นาที`;
  if (mins === 0) return `${hrs} ชม.`;
  return `${hrs} ชม. ${mins} นาที`;
}
