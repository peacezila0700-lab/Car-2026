export interface EVTrim {
  name: string;
  listPrice: number;
  promoPrice: number;
  note: string;
}

export interface EVDimensions {
  w_l_h: string;
  wheelbase: string;
  groundClearance: string;
  turningRadius: string;
  seating: string;
}

export interface EVRearAndCargo {
  rearSeats: string;
  trunkCapacity: string;
  tailgateAndHood: string;
}

export interface EVPowerAndBattery {
  drivetrain: string;
  powerTorque: string;
  accelTopSpeed: string;
  battery: string;
  realRange: string;
  charging: string;
}

export interface EVCabinAndTech {
  screens: string;
  roofAndMirrors: string;
  seatsAndSteering: string;
  chargingPorts: string;
  cameraAndApp: string;
}

export interface EVReviewsAndAudit {
  pros: string[];
  consThai: string[];
  consGlobalAndFixes: string[];
}

export interface EVImages {
  front: string;
  side?: string;
  rear: string;
  dashboard: string;
  rearSeats: string;
  trunkOpen: string;
  hoodOpen?: string;
  centerConsole?: string;
  rearToFront?: string;
}

export interface EVModel {
  id: string;
  name: string;
  brand: string;
  bodyType: string;
  origin: string;
  tier: string;
  trims: EVTrim[];
  dimensions: EVDimensions;
  rearAndCargo: EVRearAndCargo;
  powerAndBattery: EVPowerAndBattery;
  cabinAndTech: EVCabinAndTech;
  reviewsAndAudit: EVReviewsAndAudit;
  images: EVImages;
}

export type TierLevel = "Tier 1" | "Tier 2" | "Tier 3" | "High Risk";
export type OriginFilter = "all" | "ckd" | "cbu";

export interface EVComputedMeta {
  minPromoPrice: number;
  maxPromoPrice: number;
  minListPrice: number;
  maxDiscount: number;
  maxDcKw: number;
  maxRealRangeKm: number;
  maxHorsepower: number;
  isCKD: boolean;
  isCBU: boolean;
  originLabel: string;
  tierLevel: TierLevel;
  isRWD: boolean;
  isAWD: boolean;
  hasVentilatedSeats: boolean;
  hasAutoPark: boolean;
  hasFrunk: boolean;
  hasPowerTailgate: boolean;
  bodyGroup: string;
}

// ฐานข้อมูลรถยนต์ไฟฟ้า EV ในไทย งบไม่เกิน 1 ล้านบาท (อัปเดต Motor Expo ธ.ค. 2569 / 2026)
// รวมครบทั้ง 30 รุ่นปัจจุบัน พร้อมสเปคแยกรุ่นย่อย รายละเอียดเบาะหลัง/ท้ายรถ/ออปชัน และรูปถ่ายจริง 5 มุม

export const ALL_EV_DATA: EVModel[] = [
  // ==================== กลุ่มที่ 1: City Car & Hatchback ====================
  {
    id: "byd-atto-1",
    name: "BYD ATTO 1 (Seagull)",
    brand: "BYD",
    bodyType: "City Car / Hatchback",
    origin: "ประกอบไทย / นำเข้า (เช็กสต็อกส่งมอบ)",
    tier: "Tier 1 (ศูนย์แน่นสุดในไทย)",
    trims: [
      { name: "Dynamic (300 กม.)", listPrice: 429900, promoPrice: 369900, note: "แบต 30.08 kWh / DC 30 kW / พวงมาลัยปรับ 2 ทิศ / เบาะปรับมือ" },
      { name: "Premium (380 กม.)", listPrice: 459900, promoPrice: 399900, note: "แบต 38.88 kWh / DC 40 kW / พวงมาลัยปรับ 4 ทิศ / เบาะคนขับไฟฟ้า 6 ทิศ / ชาร์จไร้สาย" }
    ],
    dimensions: {
      w_l_h: "1,720 x 3,925 x 1,590 มม.",
      wheelbase: "2,500 มม.",
      groundClearance: "120 มม. (เตี้ยมาก ต้องระวังลูกระนาดสูงและน้ำท่วมขัง)",
      turningRadius: "4.95 ม. (กลับรถในซอยแคบคล่องตัวมาก)",
      seating: "4 ที่นั่ง (เบาะหลังนั่ง 2 คนกำลังดี ไม่มีพนักพิงศีรษะตรงกลาง)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแบบชิ้นเดียว (พับได้แต่ไม่เรียบเสมอกับพื้นท้ายรถ) / ปรับเอนไม่ได้ / พื้นเรียบสอดเท้าใต้เบาะหน้าได้ / ไม่มีที่วางแขนกลางหลัง / ไม่มีช่องแอร์หลัง",
      trunkCapacity: "230 ลิตร (วางกระเป๋าเดินทาง 20 นิ้วได้ 2 ใบแนวตั้ง) / พับเบาะได้ 930 ลิตร",
      tailgateAndHood: "ฝาท้ายเปิดมือ (ไม่มีไฟฟ้า) / ฝากระโปรงหน้าใช้ไม้ค้ำยัน / ไม่มีช่องเก็บของหน้า (Frunk)"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด (Torsion Beam) / ดิสก์เบรก 4 ล้อ",
      powerTorque: "74 แรงม้า / แรงบิด 135 Nm",
      accelTopSpeed: "0–50 กม./ชม. ใน 4.9 วิ (0–100 ~13 วิ) / ความเร็วสูงสุด 150 กม./ชม.",
      battery: "30.08 / 38.88 kWh (BYD Blade Battery LFP) / ระบายความร้อนด้วยน้ำ",
      realRange: "วิ่งจริงในเมือง ~260–310 กม. / ทางไกล 100 กม./ชม. ~230–270 กม.",
      charging: "DC สูงสุด 30 / 40 kW (30–80% ราว 22–30 นาที) / AC 6.6 kW / รองรับ V2L (ต้องซื้อสายเพิ่ม)"
    },
    cabinAndTech: {
      screens: "จอกลาง 10.1 นิ้ว หมุนแนวตั้ง-นอนได้ + เรือนไมล์ดิจิทัล 7 นิ้ว / รองรับ Apple CarPlay & Android Auto (แบบสาย)",
      roofAndMirrors: "หลังคาทึบ (ข้อดีคือไม่ร้อนหัวเวลาจอดตากแดด) / กระจกมองข้างปรับไฟฟ้า (พับมือในรุ่นเริ่ม, พับไฟฟ้าในรุ่น Premium)",
      seatsAndSteering: "พวงมาลัยปรับ 2 ทิศ (Dynamic) / 4 ทิศ (Premium) / เบาะหนังสังเคราะห์ คนขับไฟฟ้า 6 ทิศ (Premium) / ไม่มีเบาะเป่าลม",
      chargingPorts: "แท่นชาร์จไร้สาย 15W (รุ่น Premium) + USB-A 1 + USB-C 1 + ช่อง 12V ด้านหน้า (ไม่มีช่องเสียบด้านหลัง)",
      cameraAndApp: "กล้องมองหลัง + เซนเซอร์กะระยะ (ไม่มีกล้อง 360° และไม่มีถอยจอดอัตโนมัติ) / มีกล้องบันทึกภาพหน้าโรงงาน (รุ่นบน) / สั่งเปิดแอร์-ล็อกรถผ่าน BYD App + NFC Card"
    },
    reviewsAndAudit: {
      pros: [
        "ราคาโปร 3.69–3.99 แสน ถูกที่สุดในกลุ่มรถแบรนด์หลักที่ไว้ใจได้เรื่องศูนย์บริการและอะไหล่",
        "ได้ดิสก์เบรก 4 ล้อและโครงสร้างตัวถัง e-Platform 3.0 ที่แข็งแรงกว่า Micro EV ทั่วไป",
        "วงเลี้ยวแคบ 4.95 ม. มุดซอยและหาที่จอดในกรุงเทพฯ ง่ายมาก"
      ],
      consThai: [
        "ผู้ใช้ไทยบ่นตรงกันว่าท้องรถเตี้ย 120 มม. นั่ง 4 คนขึ้นลูกระนาดสูงหรือทางลาดห้างมีโอกาสครูดใต้ท้อง",
        "ช่วงความเร็ว 0–60 กม./ชม. พุ่งดี แต่เกิน 80 กม./ชม. ขึ้นไปเร่งแซงบนถนน 2 เลนอืดชัดเจน",
        "ชาร์จ DC แค่ 30–40 kW ใช้เวลาต่อคิวนาน ไม่เหมาะวิ่งข้ามจังหวัดบ่อย"
      ],
      consGlobalAndFixes: [
        "รีวิวต่างประเทศ (UK/EU) ชมเรื่องการเก็บเสียงและความนุ่มนวลเกินราคา แต่ติเรื่องไม่มีใบปัดน้ำฝนกระจกหลังและพื้นที่วางแก้วคอนโซลกลางตื้น",
        "อัปเดตปี 2026: รุ่นสเปคไทย/ส่งออกปรับกันชนหน้า-หลังยาวขึ้นจากสเปคจีนรุ่นแรก ทำให้ซับแรงกระแทกและเก็บของท้ายได้ดีขึ้น"
      ]
    },
    images: {
      front: "https://www.byd.com.et/media/tlfp0aqf/20230314%E6%B5%B7%E9%B8%A5%E5%9F%BA%E7%A1%80%E5%9B%BE5621a002%E4%BA%A4%E7%A8%BF.jpg?width=1600&height=600&v=1db810e5d0cb240",
      rear: "https://www.byd.com.et/media/kjpmddkt/20230314%E6%B5%B7%E9%B8%A5%E5%9F%BA%E7%A1%80%E5%9B%BE5698%E4%BA%A4%E7%A8%BF-%E6%8B%B7%E8%B4%9D.jpg?width=1600&height=600&v=1db810e5d0cb240",
      dashboard: "https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_ATTO_1_TH_2026_003.jpg",
      rearSeats: "https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_ATTO_1_TH_2026_004.jpg",
      trunkOpen: "https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_ATTO_1_TH_2026_066.jpg"
    }
  },
  {
    id: "geely-ex2",
    name: "Geely EX2 (Xingyuan)",
    brand: "Geely",
    bodyType: "City Car / Hatchback",
    origin: "นำเข้า CBU (ทำตลาดโดยกลุ่มธนบุรีนอยสเติร์น)",
    tier: "Tier 2 (กลุ่มธนบุรีทุนหนา แต่ศูนย์ ตจว. ยังน้อย)",
    trims: [
      { name: "EX2 Pro", listPrice: 399990, promoPrice: 399990, note: "ได้ขับหลัง + ช่วงล่าง Multi-link + Frunk 70L แต่ตัดกล้อง 360°, เบาะไฟฟ้า, ชาร์จไร้สาย และระบบเบรกฉุกเฉิน AEB" },
      { name: "EX2 Max", listPrice: 429990, promoPrice: 429990, note: "เพิ่มส่วนต่าง 30,000 บ. ได้ครบทั้งกล้อง 360°, เบาะคนขับไฟฟ้า 6 ทิศ, ชาร์จไร้สาย, ระบบ ADAS/AEB และถุงลม 6 ใบ" }
    ],
    dimensions: {
      w_l_h: "1,805 x 4,135 x 1,580 มม. (ตัวถังกว้างระดับ B-Segment นั่งไหล่ไม่เบียด)",
      wheelbase: "2,650 มม.",
      groundClearance: "145 มม. (สูงกว่า Atto 1 ลุยลูกระนาดสบายกว่า)",
      turningRadius: "4.95 ม. (ขับหลังทำให้วงเลี้ยวแคบมาก)",
      seating: "5 ที่นั่ง (พื้นเบาะหลังเรียบ นั่ง 3 คนได้จริง)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 (พับได้เกือบราบ) / ปรับเอนไม่ได้ / สอดเท้าใต้เบาะหน้าได้ / มีช่องแอร์หลัง + ช่องเก็บของใต้เบาะหลัง / ไม่มีที่วางแขนกลางหลัง",
      trunkCapacity: "375 ลิตร (ลึกและกว้างกว่า Atto 1 ชัดเจน) / พับเบาะได้ 1,320 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (เฉพาะรุ่น Max, รุ่น Pro เปิดมือ) / ฝากระโปรงหน้าโช้คไฮดรอลิกคู่ + มี Frunk หน้าใหญ่ถึง 70 ลิตร"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหลัง (RWD) / ช่วงล่างหลังอิสระ Multi-link (หนึ่งเดียวในงบ 4 แสน) / ดิสก์เบรกหน้า-ดรัมหลัง",
      powerTorque: "115 แรงม้า / แรงบิด 150 Nm",
      accelTopSpeed: "0–100 กม./ชม. ใน 11.5 วิ (0–50 ใน 3.9 วิ) / ความเร็วสูงสุด 130 กม./ชม.",
      battery: "39.4 kWh (LFP ระบายความร้อนด้วยน้ำ)",
      realRange: "วิ่งจริงในเมือง ~320–350 กม. / ทางไกล ~290–310 กม.",
      charging: "DC สูงสุด 70 kW (30–80% ราว 21–25 นาที) / AC 6.6 kW / รองรับ V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 14.6 นิ้ว (ระบบ Flyme Auto ลื่นมาก) + เรือนไมล์ 8.8 นิ้ว / Apple CarPlay (ผ่านอัปเดตซอฟต์แวร์)",
      roofAndMirrors: "หลังคาทึบกันร้อน / กระจกมองข้างปรับไฟฟ้า (รุ่น Max พับไฟฟ้าอัตโนมัติ)",
      seatsAndSteering: "พวงมาลัยปรับ 2 ทิศทาง (ขึ้น-ลง ปรับเข้า-ออกไม่ได้) / เบาะคนขับไฟฟ้า 6 ทิศ (Max) / ไม่มีเบาะเป่าลม",
      chargingPorts: "แท่นชาร์จไร้สาย 50W (เฉพาะ Max) + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 360° โปร่งแสงใต้ท้อง 540° (เฉพาะ Max, ไม่มีถอยจอดอัตโนมัติ) / สั่งเปิดแอร์-เช็กสถานะผ่านแอปมือถือได้"
    },
    reviewsAndAudit: {
      pros: [
        "คุ้มค่าที่สุดในงบ 4 แสนบาท ได้ทั้งขับหลัง ช่วงล่างอิสระ Multi-link แบต 39.4 kWh และ Frunk หน้า 70 ลิตร",
        "จอ Flyme Auto 14.6 นิ้ว ตอบสนองไวและใช้งานง่ายกว่าคู่แข่งในระดับราคาเดียวกัน",
        "ชาร์จ DC 70 kW เร็วกว่า Atto 1 เกือบเท่าตัว"
      ],
      consThai: [
        "ความเร็วสูงสุดล็อกไว้ที่ 130 กม./ชม. ขับทางไกลแซงรถบรรทุกที่วิ่ง 110–120 กม./ชม. ต้องเผื่อระยะ",
        "ไม่มีใบปัดน้ำฝนกระจกหลัง เวลาฝนตกหนักมองผ่านกระจกมองหลังลำบาก",
        "ศูนย์บริการต่างจังหวัดยังน้อยมาก และเป็นรถนำเข้า CBU ต้องเผื่อเวลารออะไหล่ตัวถัง"
      ],
      consGlobalAndFixes: [
        "ผู้ใช้ในจีน/มาเลเซีย (Proton e.MAS 5) ติเรื่องพวงมาลัยปรับเข้า-ออกไม่ได้ คนขายาวอาจรู้สึกพวงมาลัยห่างตัว",
        "คำแนะนำ: ห้ามซื้อรุ่น Pro (3.99 แสน) เพราะตัดระบบช่วยเบรกฉุกเฉิน AEB และถุงลมข้างออก เพิ่ม 30,000 บ. ไปรุ่น Max (4.29 แสน) คุ้มกว่ามาก"
      ]
    },
    images: {
      front: "https://www.gneenev.com/d/images/car%20geely.jpg",
      rear: "https://carnewschina.com/wp-content/uploads/2024/07/6ac0164b440f06cce41de00dd849eef7@199684.jpg",
      dashboard: "https://image.made-in-china.com/365f3j00nKoCfMmJeqcb/Stylish-Small-Car-Geely-Xingyuan-New-Energy-Vehicles-Electrical-Car.webp",
      rearSeats: "https://assets.autobuzz.my/wp-content/uploads/2025/04/28150438/2025-Geely-Xingyuan-Auto-Shanghai-18.jpg",
      trunkOpen: "https://www.cevauto.com/wp-content/uploads/2024/10/8ff8094a7df140d586bc902db427e11anoop.webp"
    }
  },
  {
    id: "wuling-binguo-ev",
    name: "Wuling Binguo EV",
    brand: "Wuling",
    bodyType: "City Car / Hatchback",
    origin: "นำเข้า (ทำตลาดโดย EV Primus)",
    tier: "Tier 3 (ศูนย์บริการน้อย เหมาะใช้ในเมืองใหญ่)",
    trims: [
      { name: "Binguo EV Standard Range (333 กม.)", listPrice: 399000, promoPrice: 399000, note: "รุ่นโปรเคลียร์ราคาต่ำกว่า 4 แสน รองรับชาร์จ DC" },
      { name: "Binguo EV Pro (333 กม. ออปชันเต็ม)", listPrice: 429000, promoPrice: 429000, note: "เพิ่มกล้องถอยหลัง, Cruise Control, ล้ออัลลอยและตกแต่งโครเมียม" }
    ],
    dimensions: {
      w_l_h: "1,708 x 3,950 x 1,580 มม.",
      wheelbase: "2,560 มม.",
      groundClearance: "130 มม.",
      turningRadius: "5.1 ม.",
      seating: "4 ที่นั่ง (เบาะหลังนั่งสบาย วางขาเหลือเฟือ)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 50:50 (พับแล้วเป็นขั้นบันไดไม่เรียบ) / ปรับเอนไม่ได้ / สอดเท้าใต้เบาะหน้าได้ / ไม่มีที่วางแขนกลางและไม่มีช่องแอร์หลัง",
      trunkCapacity: "310 ลิตร (ออกแบบเป็นหลุมลึก 2 ชั้น วางของแนวตั้งได้สูง) / พับเบาะได้ 790 ลิตร",
      tailgateAndHood: "ฝาท้ายเปิดมือ / ฝากระโปรงหน้าไม้ค้ำ / ไม่มี Frunk"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด / ดิสก์เบรกหน้า-ดรัมหลัง",
      powerTorque: "68 แรงม้า / แรงบิด 150 Nm",
      accelTopSpeed: "0–100 กม./ชม. ใน 14.9 วิ / ความเร็วสูงสุด 120–130 กม./ชม.",
      battery: "31.9 kWh (LFP)",
      realRange: "วิ่งจริงในเมือง ~240–270 กม. / ทางไกล ~210–230 กม.",
      charging: "DC สูงสุด 35–50 kW (30–80% ราว 35 นาที) / AC 6.6 kW / ไม่มี V2L"
    },
    cabinAndTech: {
      screens: "จอคู่ 10.25 นิ้ว + 10.25 นิ้ว / รองรับ Apple CarPlay & Android Auto (รุ่น Pro)",
      roofAndMirrors: "หลังคาทึบทูโทน / กระจกมองข้างปรับไฟฟ้า (พับมือ)",
      seatsAndSteering: "พวงมาลัยปรับ 2 ทิศทาง / เบาะคนขับปรับไฟฟ้า 6 ทิศทาง / ไม่มีเบาะเป่าลม",
      chargingPorts: "ไม่มีแท่นชาร์จไร้สาย / มีช่อง USB-A ด้านหน้า 2 ช่อง + ช่อง 12V",
      cameraAndApp: "กล้องถอยหลัง (ไม่มีกล้อง 360° และไม่มีถอยจอดอัตโนมัติ) / ไม่มีแอปสั่งเปิดแอร์ทางไกลเต็มระบบ"
    },
    reviewsAndAudit: {
      pros: [
        "ดีไซน์เรโทรน่ารัก ภายในห้องโดยสารดูหรูเกินราคาและหลุมเก็บของท้ายรถลึกจุของได้เยอะ",
        "แรงบิด 150 Nm ออกตัวในเมือง 0–50 กม./ชม. คล่องตัวดี"
      ],
      consThai: [
        "ระบบความปลอดภัยพื้นฐานน้อยมาก (ถุงลมนิรภัยคู่หน้า 2 ใบ ไม่มีระบบช่วยเบรกฉุกเฉิน AEB)",
        "ช่วงล่างหลังคานบิดดีดเด้งบนถนนไม่เรียบ และตัวรถเบาโดนลมรถบรรทุกปะทะแล้วส่าย",
        "อะไหล่ตัวถังกรณีเกิดอุบัติเหตุรอนาน ศูนย์บริการมีจำกัด"
      ],
      consGlobalAndFixes: [
        "ผู้ใช้ในอินโดนีเซียและไทยเตือนเรื่องเก๊ะเก็บของคอนโซลกลางไม่มีฝาปิดและไม่มีที่วางแก้วตรงกลาง ต้องซื้ออุปกรณ์เสริมติดเพิ่มเอง"
      ]
    },
    images: {
      front: "https://www.brownsev.com/images/vehicles/wuling/binguo-ev/related/new-pro/wuling-new-binguoev-pro_0-med_milk-tea-S360-mobile.webp",
      rear: "https://global-img.bitauto.my/usercenter/autoalbum/20260119/428/w1200_m5_yichecar_880892942842419.jpg.webp",
      dashboard: "https://imgcdn.oto.com/large/gallery/interior/110/2845/wuling-binguo-ev-dashboard-view-230796.jpg",
      rearSeats: "https://imgcdn.oto.com/large/gallery/interior/110/2845/wuling-binguo-ev-dashboard-view-230796.jpg",
      trunkOpen: "https://global-img.bitauto.my/usercenter/autoalbum/20260119/428/w1200_m5_yichecar_880892942842419.jpg.webp"
    }
  },
  {
    id: "changan-lumin",
    name: "Changan Lumin (L / L DC)",
    brand: "Changan",
    bodyType: "Micro EV (3 ประตู)",
    origin: "นำเข้า (เครือ Changan Automobile ประเทศไทย)",
    tier: "Tier 1 (อาศัยเครือข่ายศูนย์ Deepal / Changan)",
    trims: [
      { name: "Lumin L (AC Only)", listPrice: 479000, promoPrice: 399000, note: "ชาร์จไฟบ้าน AC ได้อย่างเดียว (ห้ามซื้อรุ่นนี้ถ้าต้องออกนอกบ้านไกล)" },
      { name: "Lumin L DC", listPrice: 499000, promoPrice: 419000, note: "เพิ่มช่องชาร์จเร็ว DC 35 kW (จำเป็นมาก)" }
    ],
    dimensions: {
      w_l_h: "1,700 x 3,270 x 1,545 มม. (สั้นกว่ารถเก๋งทั่วไปกว่า 1 เมตร)",
      wheelbase: "1,980 มม.",
      groundClearance: "150 มม.",
      turningRadius: "4.6 ม. (กลับรถในซอยแคบได้แทบทุกที่)",
      seating: "4 ที่นั่ง (ตัวถัง 3 ประตู เบาะหลังเหมาะกับเด็กหรือระยะสั้น)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 50:50 / ต้องพับเบาะหน้าเพื่อมุดเข้าแถวหลัง / ไม่มีช่องแอร์หลังและไม่มีที่วางแขน",
      trunkCapacity: "104 ลิตร (วางเป้ได้ 2 ใบ) / พับเบาะหลังได้ 580 ลิตร",
      tailgateAndHood: "ฝาท้ายเปิดมือ / ฝากระโปรงหน้าไม้ค้ำ / ไม่มี Frunk"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด / ดิสก์เบรกหน้า-ดรัมหลัง",
      powerTorque: "48 แรงม้า / แรงบิด 83 Nm",
      accelTopSpeed: "0–100 กม./ชม. ใน 13.5 วิ / ความเร็วสูงสุด 101 กม./ชม. (ล็อกความเร็ว)",
      battery: "27.98 / 28.08 kWh (LFP)",
      realRange: "วิ่งจริงในเมือง ~210–240 กม. / ทางไกล ~180–200 กม.",
      charging: "DC สูงสุด 35 kW (30–80% ราว 35 นาที เฉพาะรุ่น L DC) / AC 3.3 kW (ชาร์จเต็ม ~8–9 ชม.)"
    },
    cabinAndTech: {
      screens: "จอกลาง 10.25 นิ้ว + เรือนไมล์ 7 นิ้ว / รองรับ Apple CarPlay & CarAuto",
      roofAndMirrors: "หลังคาทึบ / กระจกมองข้างปรับไฟฟ้า (พับมือ)",
      seatsAndSteering: "พวงมาลัยปรับระดับไม่ได้เลย (Fixed) / เบาะปรับมือทั้งหมด / ไม่มีเบาะเป่าลม",
      chargingPorts: "ไม่มีแท่นชาร์จไร้สาย / มีช่อง USB-A ด้านหน้า 1 ช่อง",
      cameraAndApp: "กล้องมองหลัง + เซนเซอร์กะระยะ / ไม่มีกล้อง 360° / แอปพื้นฐานเช็กสถานะแบต"
    },
    reviewsAndAudit: {
      pros: [
        "จอดในพื้นที่แคบและซอยตันในกรุงเทพฯ ง่ายที่สุดในตลาด",
        "มีเครือข่ายศูนย์ Changan/Deepal รองรับ อุ่นใจกว่าแบรนด์ Micro EV อิสระ"
      ],
      consThai: [
        "Top Speed ตันแค่ 101 กม./ชม. และกำลัง 48 แรงม้า ห้ามนำไปวิ่งทางด่วนหรือถนนข้ามจังหวัดเด็ดขาด",
        "ตัวถัง 3 ประตู ผู้ใหญ่เข้า-ออกเบาะหลังลำบาก และไม่มีที่วางของท้ายรถถ้ากางเบาะครบ 4 ที่นั่ง"
      ],
      consGlobalAndFixes: [
        "เมื่อเทียบกับ Geely EX2 (3.99–4.29 แสน) และ BYD Atto 1 (3.69–3.99 แสน) ที่ลดราคาลงมาชนกัน Lumin เสียเปรียบทุกด้านยกเว้นความสั้นของตัวรถ"
      ]
    },
    images: {
      front: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/112/3686/changan-lumin-l-dc-front-angle-low-view-850849.jpg",
      rear: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/112/3685/changan-lumin-l-rear-medium-view-254355.jpg",
      dashboard: "https://imgcdn.zigwheels.co.th/large/gallery/interior/112/3685/changan-lumin-l-dashboard-view-587371.jpg",
      rearSeats: "https://imgcdn.zigwheels.co.th/large/gallery/interior/112/3685/changan-lumin-l-dashboard-view-587371.jpg",
      trunkOpen: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/112/3685/changan-lumin-l-rear-medium-view-254355.jpg"
    }
  },
  {
    id: "chery-q",
    name: "Chery Q (QQ Domi)",
    brand: "Chery",
    bodyType: "City Car / Hatchback",
    origin: "นำเข้า (ทำตลาดโดย Chery Thailand เปิดตัว Motor Expo 2026)",
    tier: "Tier 2 (เครือ Chery / OMODA & JAECOO ประเทศไทย)",
    trims: [
      { name: "Chery Q Standard / Long Range", listPrice: 429900, promoPrice: 429900, note: "ราคาเริ่มต้นเปิดตัวในงาน Motor Expo ธ.ค. 2026" }
    ],
    dimensions: {
      w_l_h: "1,700 x 3,720 x 1,599 มม.",
      wheelbase: "2,520 มม.",
      groundClearance: "140 มม.",
      turningRadius: "4.9 ม.",
      seating: "5 ที่นั่ง (ตัวถัง 5 ประตู โปร่งศีรษะ)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยกได้ / พื้นเรียบ / ไม่มีที่วางแขนกลางหลัง",
      trunkCapacity: "240 ลิตร / พับเบาะได้ ~900 ลิตร",
      tailgateAndHood: "ฝาท้ายเปิดมือ / ฝากระโปรงหน้าไม้ค้ำ / ไม่มี Frunk"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด",
      powerTorque: "54–75 แรงม้า / แรงบิด 110–135 Nm",
      accelTopSpeed: "0–50 กม./ชม. ~5.0 วิ / ความเร็วสูงสุด 120–130 กม./ชม.",
      battery: "28.5 / 39.3 kWh (LFP)",
      realRange: "วิ่งจริงในเมือง ~240–310 กม.",
      charging: "DC สูงสุด 40–50 kW (30–80% ~30 นาที) / AC 6.6 kW / รองรับ V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 10.25 นิ้ว + เรือนไมล์ 7 นิ้ว / รองรับ Apple CarPlay",
      roofAndMirrors: "หลังคาทึบ / กระจกมองข้างปรับไฟฟ้า",
      seatsAndSteering: "พวงมาลัยปรับ 2 ทิศทาง / เบาะปรับมือ / ไม่มีเบาะเป่าลม",
      chargingPorts: "ช่อง USB ด้านหน้า + ช่อง 12V",
      cameraAndApp: "กล้องมองหลัง (รุ่นบนได้กล้อง 360°) / สั่งงานผ่านแอป Chery"
    },
    reviewsAndAudit: {
      pros: [
        "รถเล็ก 5 ประตู 5 ที่นั่ง ราคาประหยัด อาศัยศูนย์บริการร่วมกับเครือ Chery / OMODA & JAECOO"
      ],
      consThai: [
        "เป็นรุ่นเพิ่งเปิดตัวปลายปี 2026 ต้องรอดูความพร้อมสต็อกอะไหล่ตัวถัง",
        "ในงบใกล้กัน 4.29 แสน Geely EX2 Max ได้ขับหลัง ช่วงล่าง Multi-link และจอ 14.6 นิ้วที่เหนือกว่า"
      ],
      consGlobalAndFixes: [
        "เน้นใช้งานในเมืองความเร็วไม่เกิน 90–100 กม./ชม. ไม่เหมาะวิ่งทางไกลข้ามจังหวัด"
      ]
    },
    images: {
      front: "https://www.gneenev.com/d/images/car%20geely.jpg",
      rear: "https://carnewschina.com/wp-content/uploads/2024/07/6ac0164b440f06cce41de00dd849eef7@199684.jpg",
      dashboard: "https://imgcdn.zigwheels.co.th/large/gallery/interior/112/3685/changan-lumin-l-dashboard-view-587371.jpg",
      rearSeats: "https://assets.autobuzz.my/wp-content/uploads/2025/04/28150438/2025-Geely-Xingyuan-Auto-Shanghai-18.jpg",
      trunkOpen: "https://www.cevauto.com/wp-content/uploads/2024/10/8ff8094a7df140d586bc902db427e11anoop.webp"
    }
  },
  {
    id: "gac-aion-ut",
    name: "GAC AION UT",
    brand: "GAC AION",
    bodyType: "Compact Hatchback",
    origin: "ประกอบไทย CKD (โรงงานระยอง)",
    tier: "Tier 1 (มีโรงงานในไทย ศูนย์ครอบคลุมหัวเมืองใหญ่)",
    trims: [
      { name: "UT 420 Standard", listPrice: 519900, promoPrice: 469900, note: "โปร Motor Expo 469,900–489,900 บ. / แบต 50.27 kWh / 136 hp / DC 70 kW / หลังคาทึบ / เบาะปรับมือ / ไม่มีฝาท้ายไฟฟ้า" },
      { name: "UT 500 Premium", listPrice: 649900, promoPrice: 599900, note: "โปร ~599,900–619,900 บ. / แบต 60.0 kWh / 204 hp / DC 80 kW / เบาะไฟฟ้า+เป่าลม / หลังคากระจก+ม่านไฟฟ้า / ฝาท้ายไฟฟ้า" }
    ],
    dimensions: {
      w_l_h: "1,850 x 4,270 x 1,575 มม. (ตัวถังกว้างมากเท่า C-SUV)",
      wheelbase: "2,750 มม. (ฐานล้อยาวที่สุดในกลุ่มรถเก๋งต่ำกว่า 7 แสน วางขาหลังเหลือเฟือ)",
      groundClearance: "145 มม.",
      turningRadius: "5.2 ม.",
      seating: "5 ที่นั่ง (เบาะหน้าพับเอนราบต่อกับเบาะหลังเป็นเตียงนอนได้)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีช่องแอร์หลัง + ช่อง USB หลัง / ไม่มีที่วางแขนกลางหลัง",
      trunkCapacity: "440 ลิตร (พื้นลึกปรับได้ 2 ระดับ ใหญ่กว่ารถเก๋งทั่วไปมาก) / พับเบาะได้ 1,600 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (เฉพาะรุ่น 500 Premium) / ฝากระโปรงหน้าโช้คไฮดรอลิก / ไม่มี Frunk"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด / ดิสก์เบรก 4 ล้อ",
      powerTorque: "136 แรงม้า / 145 Nm (Std) | 204 แรงม้า / 210 Nm (Prem)",
      accelTopSpeed: "0–100 กม./ชม. ใน 11.9 วิ (Std) / 7.3 วิ (Prem) | Top Speed 145 / 160 กม./ชม.",
      battery: "50.27 / 60.0 kWh (GAC Magazine Battery 2.0 LFP ทนไฟสูง)",
      realRange: "วิ่งจริง ~330–350 กม. (Std) / ~390–420 กม. (Prem)",
      charging: "DC สูงสุด 70 kW (Std) / 80 kW (Prem ชาร์จ 30–80% ใน 24 นาที) / AC 7 kW / รองรับ V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 14.6 นิ้ว + เรือนไมล์ 8.8 นิ้ว / รองรับ Apple CarPlay & Android Auto",
      roofAndMirrors: "หลังคาทึบ (Std) หรือ หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า (เฉพาะรุ่น Premium) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / รุ่น Premium ได้เบาะคู่หน้าไฟฟ้า + เบาะเป่าลม (Ventilated Seats)",
      chargingPorts: "แท่นชาร์จไร้สาย 50W (เฉพาะ Premium) + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 360° (เฉพาะ Premium, ไม่มีถอยจอดอัตโนมัติ) / สั่งเปิดแอร์-ล็อกรถผ่าน AION App"
    },
    reviewsAndAudit: {
      pros: [
        "ห้องโดยสารและพื้นที่เก็บของท้ายรถ (440L) กว้างใหญ่เกินตัวถังรถเก๋ง 4.27 เมตรแบบชัดเจน",
        "รุ่น 500 Premium (~5.99 แสน) ได้ออปชันระดับรถ 8 แสน (204 แรงม้า, เบาะเป่าลม, ม่านหลังคาไฟฟ้า, ฝาท้ายไฟฟ้า)"
      ],
      consThai: [
        "ตัดปุ่มกดจริงเกือบทั้งหมด การปรับกระจกมองข้างและทิศทางแอร์ต้องกดผ่านหน้าจอ ใช้งานขณะขับยาก",
        "รุ่น 420 Standard มอเตอร์แค่ 136 แรงม้า แรงบิด 145 Nm ออกตัวและเร่งแซงอืดมากเมื่อนั่งเต็มคัน"
      ],
      consGlobalAndFixes: [
        "รีวิวออสเตรเลีย/จีน ติเรื่องช่วงล่างหลังคานบิดติดแข็งเวลารูดลูกระนาดเร็วๆ และพวงมาลัยเบาขาดน้ำหนักที่ความเร็วสูง"
      ]
    },
    images: {
      front: "https://cdn.sanity.io/images/omajn8g5/production/2181f730216a64c14ab121bd590694ce029f1221-5317x2991.png?w=2048&auto=format",
      rear: "https://www.vgroupcars.co.th/storage/media/image/newcars/AION/112-AION%20UT/ImageProperty/exterioritems/20250421095633-000-AION%20UT-06.jpg",
      dashboard: "https://cdn.sanity.io/images/omajn8g5/production/e07c28271040d35f97265dc3f61c96d7c9e6e243-5712x3213.png?w=2048&auto=format",
      rearSeats: "https://cdn.sanity.io/images/omajn8g5/production/0f89a0f550495d1b01dd6585ed2b0ea2f7067732-5581x3139.png?w=2048&auto=format",
      trunkOpen: "https://www.racq.com.au/-/media/project/racqgroup/racq/articles/evs/2026/3/gac-aion-ut-boot.jpg?rev=980ffe7abae34208bfdfe19f7f33d9e3&hash=4C73052631DE0F1265A70F4B998860DB"
    }
  },
  {
    id: "mg-urban",
    name: "MG URBAN",
    brand: "MG",
    bodyType: "Compact Hatchback",
    origin: "ประกอบไทย / นำเข้า (ทำตลาดโดย MG ประเทศไทย)",
    tier: "Tier 1 (ศูนย์ MG ทั่วประเทศ อะไหล่หาง่าย)",
    trims: [
      { name: "MG URBAN STANDARD", listPrice: 579900, promoPrice: 499900, note: "ลด 80,000 บ. / ไม่แถม Home Charger / แบต 42.8 kWh 150 แรงม้า DC 82 kW / เบาะปรับมือ / หลังคาทึบ" },
      { name: "MG URBAN MAX", listPrice: 649900, promoPrice: 599900, note: "ลด 50,000 บ. / แถมฟรี Home Charger พร้อมติดตั้ง / แบตใหญ่ 53.9 kWh 160 แรงม้า DC 88 kW / กล้อง 360°" },
      { name: "MG URBAN ULTRA", listPrice: 749900, promoPrice: 709900, note: "ลด 40,000 บ. / แถมฟรี Home Charger / แบต 53.9 kWh 160 แรงม้า DC 88 kW / เบาะเป่าลมคู่หน้า + หลังคากระจก Panoramic ม่านบังแดดไฟฟ้า + ฝาท้ายไฟฟ้า" }
    ],
    dimensions: {
      w_l_h: "1,842 x 4,395 x 1,549 มม.",
      wheelbase: "2,750 มม. (พื้นที่วางขาเบาะหลังกว้างถึง 984 มม.)",
      groundClearance: "140 มม.",
      turningRadius: "5.3 ม.",
      seating: "5 ที่นั่ง (พื้นเบาะหลังเรียบสนิท)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีช่องแอร์หลัง + ช่อง USB หลัง / ที่วางแขนกลางหลัง (รุ่น Ultra)",
      trunkCapacity: "480 ลิตร (รวมช่องเก็บของใต้พื้นอีก 98 ลิตร) / พับเบาะได้ 1,266 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (เฉพาะรุ่น Ultra) / ฝากระโปรงหน้าไม้ค้ำ / ไม่มี Frunk"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด / ดิสก์เบรก 4 ล้อ",
      powerTorque: "150 แรงม้า / 250 Nm (Std) | 160 แรงม้า / 250 Nm (Max / Ultra)",
      accelTopSpeed: "0–100 กม./ชม. ใน 8.4 วิ / ความเร็วสูงสุด 160 กม./ชม.",
      battery: "42.8 kWh (Std) / 53.9 kWh (Max & Ultra — CATL LFP)",
      realRange: "วิ่งจริง ~320 กม. (Std) / ~390–410 กม. (Max/Ultra)",
      charging: "DC สูงสุด 82 kW (Std) | 88 kW (Max/Ultra 10–80% ใน 28–30 นาที) / AC 6.6 kW / รองรับ V2L 2.2 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 15.6 นิ้ว (ชิป Snapdragon 8155 ลื่นมาก) + เรือนไมล์ดิจิทัล / Wireless CarPlay & Android Auto",
      roofAndMirrors: "รุ่น Standard & Max หลังคาทึบ / เฉพาะรุ่น Ultra ได้หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า / กระจกมองข้างพับไฟฟ้า (Max/Ultra)",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / รุ่น Ultra ได้เบาะคู่หน้าไฟฟ้า + เบาะเป่าลมคู่หน้า",
      chargingPorts: "แท่นชาร์จไร้สาย (Max/Ultra) + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 360° (Max/Ultra, ไม่มีถอยจอดอัตโนมัติ) / สั่งงานผ่านแอป MG i-SMART"
    },
    reviewsAndAudit: {
      pros: [
        "ได้ชิปประมวลผล 8155 จอ 15.6 นิ้วลื่นกว่า MG4 รุ่นเก่า และพื้นที่เก็บของท้าย 480 ลิตร ใหญ่จุใจ",
        "ศูนย์บริการ MG ครอบคลุมทั่วประเทศ และรุ่น Max (5.99 แสน) แถม Home Charger พร้อมติดตั้ง"
      ],
      consThai: [
        "ขับไม่คมและไม่เกาะถนนเท่า MG4 เพราะเป็นขับหน้าและช่วงล่างหลังคานบิดติดกระด้างบนถนนขรุขระ",
        "รุ่น Standard (4.99 แสน) ไม่แถม Home Charger ต้องบวกงบติดตั้งเองอีก 1.5–2.5 หมื่นบาท"
      ],
      consGlobalAndFixes: [
        "รุ่นนี้คือฝาแฝด Baojun Cloud / MG4 Urban ที่เน้นความกว้างแบบรถครอบครัวมากกว่าความสปอร์ต"
      ]
    },
    images: {
      front: "https://cdn.motor1.com/images/mgl/wl4v7L/s1/baojun-cloud-yun-duo-exterior.jpg",
      rear: "https://s.isanook.com/au/0/ud/17/88643/baojun_cloud_08.jpg?ip/resize/w728/q80/jpg",
      dashboard: "https://ichelabamotor.com/wp-content/uploads/slider/cache/36edd0e9bcc6c630d35b237134ae5203/Baojun-Yunduo-Details-7.jpg",
      rearSeats: "https://ichelabamotor.com/wp-content/uploads/slider/cache/36edd0e9bcc6c630d35b237134ae5203/Baojun-Yunduo-Details-7.jpg",
      trunkOpen: "https://s.isanook.com/au/0/ud/17/88643/baojun_cloud_08.jpg?ip/resize/w728/q80/jpg"
    }
  },
  {
    id: "byd-dolphin",
    name: "BYD Dolphin (MY2026)",
    brand: "BYD",
    bodyType: "Compact Hatchback",
    origin: "ประกอบไทย CKD (โรงงานระยอง)",
    tier: "Tier 1 (ศูนย์เยอะสุด อะไหล่กลไกหาง่ายสุดในไทย)",
    trims: [
      { name: "Dolphin Standard Range", listPrice: 509900, promoPrice: 459900, note: "โปร Motor Expo 459,900 บ. / แบต 50.25 kWh / 95 hp / DC 60 kW / ช่วงล่างหลังคานบิด / หลังคาทึบ / ไม่มีเบาะเป่าลม" },
      { name: "Dolphin Extended Range", listPrice: 599900, promoPrice: 549900, note: "โปร ~549,900 บ. / แบต 60.48 kWh / 204 hp / DC 80 kW / ช่วงล่างหลัง Multi-link / เบาะเป่าลม+หลังคากระจก+ม่านไฟฟ้า" }
    ],
    dimensions: {
      w_l_h: "1,770 x 4,150 x 1,570 มม. (ตัวถังไม่กว้างมาก มุดซอยง่าย)",
      wheelbase: "2,700 มม. (ฐานล้อยาวเมื่อเทียบกับความยาวรถ วางขาหลังกว้าง)",
      groundClearance: "130 มม. (ต้องระวังลูกระนาดสูงเมื่อนั่งเต็มคัน)",
      turningRadius: "5.25 ม.",
      seating: "5 ที่นั่ง (พื้นเบาะหลังเรียบสนิท)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 (พับได้แต่ไม่เรียบเสมอกับพื้นท้าย) / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง+ที่วางแก้ว + ช่อง USB หลัง (รุ่น Ext) / ไม่มีช่องแอร์หลัง",
      trunkCapacity: "345 ลิตร (แผ่นรองพื้นปรับระดับได้ 2 ชั้น) / พับเบาะได้ 1,310 ลิตร",
      tailgateAndHood: "ฝาท้ายเปิดมือ / ฝากระโปรงหน้าโช้คไฮดรอลิก (MY26) / ไม่มี Frunk"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด (Std) หรือ อิสระ Multi-link (Extended)",
      powerTorque: "95 แรงม้า / 180 Nm (Std) | 204 แรงม้า / 310 Nm (Extended)",
      accelTopSpeed: "0–100 กม./ชม. ใน 12.3 วิ (Std) / 7.0 วิ (Extended) | Top Speed 150 / 160 กม./ชม.",
      battery: "50.25 / 60.48 kWh (BYD Blade Battery LFP)",
      realRange: "วิ่งจริง ~320–340 กม. (Std) / ~370–400 กม. (Extended)",
      charging: "DC สูงสุด 60 kW (Std) / 80 kW (Extended ชาร์จ 30–80% ราว 29 นาที) / AC 7 kW / รองรับ V2L 2.2–3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 12.8 นิ้ว หมุนได้ + เรือนไมล์ 5 นิ้ว / รองรับ Apple CarPlay & Android Auto",
      roofAndMirrors: "หลังคาทึบ (Std) หรือ หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า (เฉพาะ Extended) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง (Extended) / เบาะคู่หน้าไฟฟ้า + เบาะเป่าลมคู่หน้า (เฉพาะ Extended)",
      chargingPorts: "แท่นชาร์จไร้สาย 15W (Extended) + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 360° (Extended, ไม่มีถอยจอดอัตโนมัติ) / สั่งเปิดแอร์-ล็อกรถผ่าน BYD App + NFC Card"
    },
    reviewsAndAudit: {
      pros: [
        "รุ่น Extended (โปร ~5.49 แสน) ได้ 204 แรงม้า 0–100 ใน 7.0 วิ ช่วงล่าง Multi-link เบาะเป่าลม และม่านหลังคาไฟฟ้า คุ้มค่าที่สุดในกลุ่มรถเก๋ง 5 แสนกลาง",
        "พิสูจน์ความทนทานในไทยมาหลายปี ศูนย์บริการและอู่นอกซ่อมเป็นเยอะที่สุด"
      ],
      consThai: [
        "ไม่มีช่องแอร์แถวหลัง คนนั่งหลังช่วงบ่ายแดดจัดต้องรอความเย็นจากแอร์หน้า",
        "รุ่น Extended แรงบิด 310 Nm ขับหน้า ทำให้ถนนเปียกออกตัวแรงล้อฟรีง่าย (เปลี่ยนยางดีๆ ช่วยได้มาก)",
        "ระบบช่วยเบรกฉุกเฉินและดึงเลนทำงานไวเกินไปในจังหวะมอเตอร์ไซค์แทรก"
      ],
      consGlobalAndFixes: [
        "อัปเดตปี 2025–2026: รุ่นประกอบไทย (CKD) เพิ่มความจุแบตจาก 44.9/60.48 เป็น 50.25/60.48 kWh, เพิ่มชาร์จ DC เป็น 80 kW และอัปเกรดแบตลูกเล็ก 12V เป็น LFP แล้ว"
      ]
    },
    images: {
      front: "https://www.byd.com/material/__EU/byd-site/eu-v3/model/dolphin/mob/exterior/bc-1.webp",
      rear: "https://bydauto.com.cy/wp-content/uploads/2024/03/DOLPHIN_LHD_-Exterior_Blue_05_download.jpg",
      dashboard: "https://bydauto.mt/wp-content/uploads/2023/09/Blue-Interior-01-1-2048x1270.jpg",
      rearSeats: "https://cdn.prodrivermags.com/wp-content/uploads/2025/07/byd-dolphin-interior-rear.jpg",
      trunkOpen: "https://pages.evee.com.au/wp-content/uploads/2026/08/dolphin_open_boot.jpg"
    }
  },
  {
    id: "mg4-electric-my2026",
    name: "MG4 Electric (MY2026 โฉมปรับใหม่)",
    brand: "MG",
    bodyType: "Sport Hatchback",
    origin: "ประกอบไทย CKD (โรงงานชลบุรี)",
    tier: "Tier 1 (ศูนย์ MG ทั่วไทย + รับประกันแบต/มอเตอร์ตลอดอายุการใช้งาน)",
    trims: [
      { name: "MG4 D Standard (MY26)", listPrice: 669900, promoPrice: 579900, note: "โปร Motor Expo 579,900 บ. / แถมฟรี Home Charger พร้อมติดตั้ง / แบต 50 kWh LFP / 170 hp / 250 Nm / DC 120 kW" },
      { name: "MG4 X Long Range (MY26)", listPrice: 749900, promoPrice: 669900, note: "โปร 669,900 บ. / ไม่แถม Home Charger / อัปเกรดมอเตอร์ใหม่ 245 hp / 350 Nm / แบต 62.2 kWh LFP / DC 140 kW / เบาะเป่าลม / ชาร์จไร้สาย" }
    ],
    dimensions: {
      w_l_h: "1,836 x 4,287 x 1,516 มม. (ทรงเตี้ยสปอร์ต จุดศูนย์ถ่วงต่ำ)",
      wheelbase: "2,705 มม.",
      groundClearance: "150 มม. (สเปคไทยยกสูงกว่ารุ่นยุโรป ลุยลูกระนาดสบายกว่า Dolphin)",
      turningRadius: "5.3 ม.",
      seating: "5 ที่นั่ง (ทรงสปอร์ต เบาะหน้าโอบกระชับ)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีช่องแอร์หลัง + ที่วางแขนกลางหลัง + ช่อง USB หลัง (เพิ่มให้ครบในรุ่น MY26 CKD)",
      trunkCapacity: "363 ลิตร / พับเบาะได้ 1,177 ลิตร",
      tailgateAndHood: "ฝาท้ายเปิดมือ / ฝากระโปรงหน้าไม้ค้ำ / ไม่มี Frunk"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหลัง (RWD) กระจายน้ำหนัก 50:50 / ช่วงล่างหลังอิสระ 5-Link / ดิสก์เบรก 4 ล้อ",
      powerTorque: "170 แรงม้า / 250 Nm (D) | 245 แรงม้า / 350 Nm (X MY26 ใหม่)",
      accelTopSpeed: "0–100 กม./ชม. ใน 7.5 วิ (D) / ~6.5 วิ (X) | Top Speed 160–173 กม./ชม.",
      battery: "50 / 62.2 kWh (เปลี่ยนเป็น CATL LFP ทั้ง 2 รุ่นย่อยใน MY26)",
      realRange: "วิ่งจริง ~340–360 กม. (D) / ~410–430 กม. (X Long Range)",
      charging: "DC สูงสุด 120 kW (D Standard) / 140 kW (X Long Range ชาร์จ 30–80% ~26 นาที) / AC 6.6 kW (1 เฟส) / รองรับ V2L 2.2 kW"
    },
    cabinAndTech: {
      screens: "จอกลางใหม่ 12.8 นิ้ว HD + เรือนไมล์ 10.25 นิ้ว (แก้ปัญหาจอช้าของโฉมเก่าแล้ว) / Wireless CarPlay & Android Auto",
      roofAndMirrors: "หลังคาทึบ (ไม่ร้อนหัวเวลาจอดกลางแดด) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ (รุ่น X)",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / รุ่น X ได้เบาะคู่หน้าไฟฟ้า + เบาะเป่าลมคู่หน้า (Ventilated Seats)",
      chargingPorts: "แท่นชาร์จไร้สาย 15W (รุ่น X) + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 360° (รุ่น X, ไม่มีถอยจอดอัตโนมัติ) / สั่งเปิดแอร์-เช็กสถานะผ่าน MG i-SMART"
    },
    reviewsAndAudit: {
      pros: [
        "ช่วงล่างและการเข้าโค้งดีที่สุดในงบไม่เกิน 1 ล้านบาท ได้ขับหลัง 5-Link + รุ่น X ใหม่แรงถึง 245 แรงม้าในราคา 6.69 แสน",
        "เปลี่ยนแบตในรุ่น X เป็น LFP แล้ว ทำให้ชาร์จเต็ม 100% ได้บ่อยโดยไม่ต้องกังวลเหมือนแบต NMC โฉมเก่า"
      ],
      consThai: [
        "ระบบช่วยดึงพวงมาลัยกลับเลน (LKA) ดึงแรงจนหลายคนต้องกดปิดทุกครั้งที่สตาร์ทรถ",
        "รุ่น X Long Range (669,900 บ.) ในแคมเปญ Motor Expo 2026 ไม่แถม Home Charger (แถมเฉพาะรุ่น D Standard)"
      ],
      consGlobalAndFixes: [
        "ปัญหาในอดีต (ล็อต 2023–2024): ผู้ใช้ใน UK และไทยเคยบ่นเรื่องจอกลางหน่วง ไม่มีช่องแอร์หลัง และน้ำมันเกียร์ซึมท่อระบาย — รุ่น MY2026 แก้ไขทั้งหมดนี้แล้ว"
      ]
    },
    images: {
      front: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3458/mg-4-electric-53173.jpg",
      rear: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3458/mg-4-electric-rear-medium-side-view-598144.jpg",
      dashboard: "https://topelectricsuv.com/wp-content/uploads/2023/12/MG4-EV-dashboard.jpg",
      rearSeats: "https://babydrive.com.au/wp-content/uploads/2023/10/2023_MG4_EV_SUV_13-1024x683.jpg",
      trunkOpen: "https://www.electrifying.com/files/PNrX4Dg5pKvclNIw/100226_MG4_Cabin_33.JPG"
    }
  },
  {
    id: "nio-firefly",
    name: "NIO Firefly",
    brand: "NIO (Firefly)",
    bodyType: "Premium Compact Hatchback",
    origin: "นำเข้า CBU (ทำตลาดโดยกลุ่มธนบุรีบลูสกาย)",
    tier: "Tier 2 (ดีลเลอร์ธนบุรีเชื่อถือได้ แต่ศูนย์เฉพาะแบรนด์ยังน้อย)",
    trims: [
      { name: "Firefly Standard (รุ่นเดียวในไทย)", listPrice: 799000, promoPrice: 799000, note: "ออปชันเต็มพิกัด ลำโพง 14 ตัว Dolby Atmos + เบาะนวด/เป่าลม + ถอยจอดอัตโนมัติ APA" }
    ],
    dimensions: {
      w_l_h: "1,781 x 4,003 x 1,557 มม. (ไซซ์กะทัดรัดระดับ MINI Cooper)",
      wheelbase: "2,615 มม.",
      groundClearance: "145 มม.",
      turningRadius: "4.7 ม. (แคบที่สุดในกลุ่มรถเก๋ง 5 ประตู)",
      seating: "5 ที่นั่ง (จัดสรรพื้นที่เก็บของฉลาดที่สุดในคลาส)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 / มีช่องเก็บของลับใต้เบาะหลัง 29 ลิตร / มีช่องแอร์หลัง + ช่อง USB หลัง",
      trunkCapacity: "335 ลิตร / พับเบาะได้ 1,253 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (Power Tailgate) / ฝากระโปรงหน้าโช้คไฮดรอลิก + Frunk หน้าใหญ่ถึง 92 ลิตร (มีรูระบายน้ำล้างได้)"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหลัง (RWD) / ช่วงล่างหลังอิสระ 5-Link / ดิสก์เบรก 4 ล้อ",
      powerTorque: "143 แรงม้า / แรงบิด 200 Nm",
      accelTopSpeed: "0–100 กม./ชม. ใน 8.1 วิ (0–50 ใน 3.1 วิ) / ความเร็วสูงสุด 150 กม./ชม.",
      battery: "42.1 kWh (LFP รองรับการสลับแบต Battery Swap)",
      realRange: "วิ่งจริงในเมือง ~320–340 กม. / ทางไกล ~280–300 กม.",
      charging: "DC สูงสุด 100 kW (10–80% ใน 30 นาที) / AC 7 kW / รองรับ V2L 3.68 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 13.2 นิ้ว (Aster OS ชิป Snapdragon 8155) + เรือนไมล์ดิจิทัล / Apple CarPlay",
      roofAndMirrors: "หลังคากระจก Panoramic + ม่านบังแดด / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / เบาะคู่หน้าปรับไฟฟ้า 6+4 ทิศ + Memory + เบาะเป่าลม + เบาะนวดทั้งคู่หน้า",
      chargingPorts: "แท่นชาร์จไร้สาย 50W + USB-C 18W และ 60W (ชาร์จโน้ตบุ๊กได้)",
      cameraAndApp: "มีระบบถอยจอดอัตโนมัติเต็มรูปแบบ (APA ซอง+ขนาน) + กล้อง 360° + กล้องบันทึกภาพ / สั่งงานผ่าน Firefly App"
    },
    reviewsAndAudit: {
      pros: [
        "วัสดุภายใน งานประกอบ ช่วงล่าง 5-Link และเครื่องเสียง 14 ลำโพง ให้ฟีลลิ่งพรีเมียมระดับรถยุโรป 1.5 ล้านบาท",
        "มีทั้ง Frunk 92 ลิตร ใต้เบาะหลัง 29 ลิตร และถอยจอดอัตโนมัติ APA ครบจบ"
      ],
      consThai: [
        "ราคา 7.99 แสน แต่ได้แบตแค่ 42.1 kWh วิ่งข้ามจังหวัดต้องแวะชาร์จบ่อยกว่าคู่แข่งในงบเดียวกัน (เช่น MG4 X หรือ Deepal S05)",
        "สถานีสลับแบตเตอรี่ (Battery Swap) ของ NIO ในไทยยังไม่แพร่หลาย และศูนย์บริการมีจำกัด"
      ],
      consGlobalAndFixes: [
        "รีวิวจากสื่อยุโรป (Electrifying/Autocar) ชมช่วงล่างและการเก็บเสียงมาก แต่ติเรื่องหน้าตาไฟหน้า 3 ดวงที่แปลกตาเฉพาะกลุ่ม"
      ]
    },
    images: {
      front: "https://cdn-up-public.firefly.world/www-firefly/cms/en_US/news/1745388171379-1745388169654-DA877EA96A7E8F7C.jpg",
      rear: "https://s3-ap-southeast-1.amazonaws.com/motoristprod/editors%2Fimages%2F1783418155442-2026+Nio+Firefly+Motorist+Review+12.jpg",
      dashboard: "https://cdn-up-public.firefly.world/www-firefly/cms/en_US/page_firefly_product/1745397836170-1745397835403-C6060D1014871311.jpg",
      rearSeats: "https://www.electrifying.com/files/PHH56UH971lRqWK9/Nio_Firefly_reveal_interior_storage.jpg",
      trunkOpen: "https://esv6hz7yeij.exactdn.com/wp-content/uploads/2026/01/nio-firefly-electric-vehicle-chinese-ev-front-trunk-storage.jpg.jpg?strip=all"
    }
  },

  // ==================== กลุ่มที่ 2: B-SUV / Compact SUV & Wagon ====================
  {
    id: "jaecoo-5-ev",
    name: "JAECOO 5 EV",
    brand: "OMODA & JAECOO (Chery)",
    bodyType: "B-SUV",
    origin: "ประกอบไทย / นำเข้า (เครือ Chery Thailand)",
    tier: "Tier 2 (ยอดขายพุ่งแรงในไทย ศูนย์บริการกำลังขยายตัว)",
    trims: [
      { name: "5 EV Long Range Max", listPrice: 629000, promoPrice: 549000, note: "โปร Motor Expo 549,000 บ. / แบต 50.6–58.9 kWh / มอเตอร์ 211 hp" },
      { name: "5 EV Long Range Ultra", listPrice: 679000, promoPrice: 649000, note: "เพิ่มเบาะเป่าลมคู่หน้า + หลังคากระจก Panoramic + ฝาท้ายไฟฟ้า + กล้อง 540°" }
    ],
    dimensions: {
      w_l_h: "1,860 x 4,380 x 1,650 มม. (ทรงกล่องโปร่งศีรษะ)",
      wheelbase: "2,620 มม.",
      groundClearance: "174 มม. (ลุยน้ำรอระบายและขึ้นทางชันสบาย)",
      turningRadius: "5.4 ม.",
      seating: "5 ที่นั่ง (เบาะหน้าโอบกระชับ แต่เบาะหลังจุดยึดต่ำ)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 (พับได้เกือบราบ) / ปรับเอนไม่ได้ / จุดสังเกตสำคัญ: สอดปลายเท้าใต้เบาะคู่หน้าไม่ได้ (ถ้าปรับเบาะหน้าลงต่ำสุด) / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB หลัง",
      trunkCapacity: "480 ลิตร (พื้นลึกปรับได้ 2 ชั้น) / พับเบาะได้ 1,284 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (เฉพาะรุ่น Ultra) / ฝากระโปรงหน้าโช้คไฮดรอลิก + มี Frunk หน้า 35 ลิตร"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังอิสระ Multi-link / ดิสก์เบรก 4 ล้อ",
      powerTorque: "211 แรงม้า / แรงบิด 288 Nm",
      accelTopSpeed: "0–100 กม./ชม. ใน 7.7 วิ / ความเร็วสูงสุด 175 กม./ชม.",
      battery: "50.6 / 60.93 kWh (LFP ระบายความร้อนด้วยน้ำ)",
      realRange: "วิ่งจริงในเมือง ~350–400 กม. / ทางไกล ~320–370 กม.",
      charging: "DC สูงสุด 80–130 kW (30–80% ใน 28 นาที) / AC 6.6 kW / รองรับ V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลางแนวตั้ง 12.3 นิ้ว (ชิป 8155) + เรือนไมล์ 8 นิ้ว / Wireless Apple CarPlay & Android Auto",
      roofAndMirrors: "หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า (เฉพาะรุ่น Ultra) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / เบาะคู่หน้าปรับไฟฟ้า 6+4 ทิศ + เบาะเป่าลมคู่หน้า (เฉพาะ Ultra)",
      chargingPorts: "แท่นชาร์จไร้สาย 50W + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 540° โปร่งแสงใต้ท้อง (เฉพาะ Ultra, ไม่มีถอยจอดอัตโนมัติ) / สั่งเปิดแอร์-ล็อกรถผ่านแอป OMODA & JAECOO"
    },
    reviewsAndAudit: {
      pros: [
        "คุ้มค่าที่สุดในกลุ่ม B-SUV งบ 5.5–6.5 แสน ได้ 211 แรงม้า ช่วงล่างหลัง Multi-link Frunk 35L และท้าย 480L",
        "ภายในวัสดุบุนุ่มเกินราคา แอร์เย็นเร็ว และชาร์จไร้สาย 50W พร้อมช่องระบายความร้อน"
      ],
      consThai: [
        "ผู้ใช้ไทยบ่นตรงกันว่าเบาะนั่งแถวหลังสอดปลายเท้าใต้เบาะคู่หน้าแทบไม่ได้ ทำให้คนตัวสูงนั่งทางไกลแล้วชันเข่าเมื่อย",
        "ช่วงล่างเซ็ตมานิ่ม ขับเกิน 110–120 กม./ชม. หรือเข้าโค้งแรงมีอาการโคลงกว่า BYD Atto 3"
      ],
      consGlobalAndFixes: [
        "รีวิวอังกฤษ (Motorpoint / Electrifying) ชมพื้นที่ท้ายรถและออปชันรุ่นท็อป แต่ติเรื่องระบบเตือนความเร็วและดึงเลนที่ดังจุกจิก ต้องคอยปิดในเมนูจอ"
      ]
    },
    images: {
      front: "https://omodajaecoo-th.com/assets/img/jaecoo-5-ev-exterior-front.webp",
      rear: "https://img.icarcdn.com/autospinn/body/000000229177_6878b873_1019_4203_b4ed_43c906d7ddae.JPG",
      dashboard: "https://imgcdn.zigwheels.co.th/large/gallery/interior/116/3842/jaecoo-5-ev-dashboard-view-354290.jpg",
      rearSeats: "https://assets-eu-01.kc-usercontent.com/fb793c58-315a-0196-d3af-7c9c2613d52c/863702e9-ed07-444e-840c-ae0c71a89b4f/Jaecoo%205%20-%20back%20seats.jpg",
      trunkOpen: "https://www.electrifying.com/files/PDEjVMvIK2Sxbbw6/Jaecoo%205%20-%20BEV-048.jpg"
    }
  },
  {
    id: "changan-nevo-q05",
    name: "Changan NEVO Q05",
    brand: "Changan (NEVO)",
    bodyType: "B-SUV / Compact SUV",
    origin: "ประกอบไทย CKD (โรงงานระยอง)",
    tier: "Tier 1 (มีโรงงานในไทย ใช้ศูนย์ร่วมกับ Deepal)",
    trims: [
      { name: "NEVO Q05 Max", listPrice: 629900, promoPrice: 589900, note: "แคมเปญ 589,900–599,900 บ. / แบต CATL 51.9 kWh / 163 hp / DC 162 kW / จอ 14.6 นิ้ว / หลังคาทึบ / ไม่มีเบาะเป่าลมและฝาท้ายไฟฟ้า" },
      { name: "NEVO Q05 Ultra", listPrice: 709900, promoPrice: 649900, note: "แคมเปญ 649,900–679,900 บ. / แบต CATL 51.9 kWh / DC 162 kW / หลังคากระจก+ม่านไฟฟ้า / เบาะเป่าลมคู่หน้า + Easy Entry + ฝาท้ายไฟฟ้า + ชาร์จไร้สาย 50W" }
    ],
    dimensions: {
      w_l_h: "1,855 x 4,435 x 1,600 มม.",
      wheelbase: "2,735 มม. (ฐานล้อยาวเท่า C-SUV พื้นที่วางขาหลังกว้างมาก)",
      groundClearance: "170 มม.",
      turningRadius: "5.4 ม.",
      seating: "5 ที่นั่ง (พื้นเบาะหลังเรียบ นั่ง 3 คนไม่อึดอัด)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB หลัง",
      trunkCapacity: "450 ลิตร (+ช่องเก็บของใต้พื้นอีก 90 ลิตร รวม 540 ลิตร) / พับเบาะได้ 1,380 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (เฉพาะรุ่น Ultra) / ฝากระโปรงหน้าไม้ค้ำ / ไม่มี Frunk"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด (Torsion Beam) / ดิสก์เบรก 4 ล้อ",
      powerTorque: "163 แรงม้า / แรงบิด 190 Nm",
      accelTopSpeed: "0–100 กม./ชม. ใน 8.2 วิ / ความเร็วสูงสุด 160 กม./ชม.",
      battery: "51.9 kWh (CATL LFP 3C Fast Charge)",
      realRange: "วิ่งจริงในเมือง ~380–400 กม. / ทางไกล ~340–360 กม.",
      charging: "DC สูงสุด 162 kW (30–80% ใน 15 นาที — ชาร์จไวที่สุดในงบต่ำกว่า 7 แสน) / AC 6.6 kW / V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 14.6 นิ้ว + เรือนไมล์ดิจิทัล / Wireless Apple CarPlay & Android Auto",
      roofAndMirrors: "หลังคาทึบ (Max) หรือ หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า (เฉพาะรุ่น Ultra) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / รุ่น Ultra ได้เบาะคู่หน้าไฟฟ้า + เบาะเป่าลมคู่หน้า + ระบบเลื่อนเบาะอัตโนมัติขณะขึ้น-ลง (Easy Entry)",
      chargingPorts: "แท่นชาร์จไร้สาย 50W (Ultra) + USB-A 2 + USB-C 1 + ช่อง 12V",
      cameraAndApp: "กล้อง 360° + กล้องบันทึกภาพหน้าจากโรงงาน (Built-in DVR) / สั่งเปิดแอร์-ล็อกรถผ่าน Changan App"
    },
    reviewsAndAudit: {
      pros: [
        "ชาร์จ DC 162 kW (30–80% แค่ 15 นาที) เร็วที่สุดในกลุ่มรถงบ 5.8–6.5 แสนบาท เหมาะกับคนไม่มีที่ชาร์จที่บ้านมาก",
        "ห้องโดยสารและฐานล้อ 2,735 มม. กว้างขวาง ท้ายรถจุรวมช่องใต้พื้นได้ถึง 540 ลิตร"
      ],
      consThai: [
        "แรงบิดมอเตอร์แค่ 190 Nm (น้อยกว่าคู่แข่งที่ได้ 280–310 Nm) จังหวะเร่งแซงช่วง 80–120 กม./ชม. ไม่พุ่งดุดัน",
        "ช่วงล่างหลังเป็นคานบิด (Torsion Beam) วิ่งผ่านถนนขรุขระหรือรอยต่อคอนกรีตมีอาการสะเทือนส่งถึงเบาะหลัง"
      ],
      consGlobalAndFixes: [
        "รีวิวในไทยและฟิลิปปินส์เห็นตรงกันว่า Q05 เป็นรถครอบครัวสายใช้งานจริงที่คุ้มค่าและชาร์จไวมาก แต่ไม่เหมาะกับสายซิ่ง"
      ]
    },
    images: {
      front: "https://s3-ap-southeast-1.amazonaws.com/motoristprod/editors%2Fimages%2F1787263606112-mReview%3A+NEVO+Q05+%E2%80%93+The+best+all-round+value+EV+from+Changan9.jpg",
      rear: "https://autolifethailand.tv/wp-content/uploads/2026/03/Changan_NEVO_Q05_TH_002-1.jpg",
      dashboard: "https://autolifethailand.tv/wp-content/uploads/2026/06/Changan_NEVO_Q05_003.jpg",
      rearSeats: "https://autolifethailand.tv/wp-content/uploads/2026/03/ChangAn_NEVO_Q05_TH_005.jpg",
      trunkOpen: "https://autocar.com.ph/wp-content/uploads/2025/09/Changan-NEVO-Q05-Review_3936.jpg"
    }
  },
  {
    id: "byd-atto-2",
    name: "BYD ATTO 2 (Yuan UP)",
    brand: "BYD",
    bodyType: "B-SUV",
    origin: "ประกอบไทย / นำเข้า (ทำตลาดโดย Rever Automotive)",
    tier: "Tier 1 (ศูนย์ BYD ครอบคลุมทั่วประเทศ)",
    trims: [
      { name: "ATTO 2 Dynamic", listPrice: 629900, promoPrice: 569900, note: "โปร ~569,900–599,900 บ. / แบต 51.13 kWh / DC 82 kW / จอ 10.1 นิ้ว / กล้องหลัง / หลังคาทึบ / ไม่มีชาร์จไร้สาย" },
      { name: "ATTO 2 Premium", listPrice: 659900, promoPrice: 629900, note: "แบต 51.13 kWh / DC 82 kW / จอ 12.8 นิ้ว + กล้อง 360° + หลังคากระจก+ม่านไฟฟ้า + เบาะไฟฟ้า + ชาร์จไร้สาย" }
    ],
    dimensions: {
      w_l_h: "1,830 x 4,310 x 1,675 มม. (ตัวถังไม่กว้างเทอะทะ ขับในเมืองง่าย)",
      wheelbase: "2,620 มม.",
      groundClearance: "170 มม. (สูงโปร่ง ลุยน้ำรอระบายในกรุงเทพฯ ได้ดี)",
      turningRadius: "5.25 ม. (วงเลี้ยวแคบคล่องตัวมาก)",
      seating: "5 ที่นั่ง (เหนือศีรษะโปร่งมาก เหมาะคนตัวสูง 175–185 ซม.)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 (พับได้ราบเรียบเสมอกับพื้นท้ายรถ) / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB หลัง",
      trunkCapacity: "380 ลิตร (พื้นปรับระดับได้) / พับเบาะราบได้ 1,320 ลิตร",
      tailgateAndHood: "ฝาท้ายเปิดมือ / ฝากระโปรงหน้าโช้คไฮดรอลิก / ไม่มี Frunk"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด (Torsion Beam) / ดิสก์เบรก 4 ล้อ",
      powerTorque: "176 แรงม้า / แรงบิด 290 Nm",
      accelTopSpeed: "0–100 กม./ชม. ใน 7.9 วิ / ความเร็วสูงสุด 160 กม./ชม.",
      battery: "51.13 kWh (BYD Blade Battery LFP โครงสร้าง CTB)",
      realRange: "วิ่งจริงในเมือง ~340–370 กม. / ทางไกล ~300–330 กม.",
      charging: "DC สูงสุด 82 kW (30–80% ใน 37 นาที) / AC 7 kW / รองรับ V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 12.8 นิ้ว หมุนได้ (Premium) + เรือนไมล์ 8.8 นิ้ว / Wireless CarPlay & Android Auto",
      roofAndMirrors: "หลังคาทึบ (Dynamic) หรือ หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า (เฉพาะ Premium) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / เบาะคู่หน้าปรับไฟฟ้า (Premium) / ไม่มีเบาะเป่าลม",
      chargingPorts: "แท่นชาร์จไร้สาย 15W (Premium) + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 360° (Premium, ไม่มีถอยจอดอัตโนมัติ) / BYD Digital Key + NFC Card + สั่งเปิดแอร์ผ่าน BYD App"
    },
    reviewsAndAudit: {
      pros: [
        "สัดส่วนรถกระทัดรัด 4.31 ม. ขับมุดในเมืองง่ายแต่ได้รถยกสูง 170 มม. และพับเบาะหลังเรียบสนิทเป็นพื้นเดียว",
        "ได้ความอุ่นใจจากศูนย์บริการ BYD ทั่วไทยและแบตเตอรี่ Blade LFP โครงสร้าง CTB"
      ],
      consThai: [
        "ความจุแบต 51.13 kWh และชาร์จ DC สูงสุดแค่ 82 kW (30–80% นาน 37 นาที) วิ่งข้ามจังหวัดต้องแวะชาร์จบ่อยและรอนานกว่า NEVO Q05 หรือ MG S5",
        "ไม่มีฝาท้ายไฟฟ้าและไม่มีเบาะเป่าลมแม้ในรุ่นท็อป Premium"
      ],
      consGlobalAndFixes: [
        "รีวิวต่างประเทศติเรื่องช่วงล่างหลังคานบิดติดดีดเด้งเวลาเจอคอสะพาน และในงบ 6.69 แสนของ BYD เองสามารถขยับไปเล่น ATTO 3 รุ่นโปรที่แบตใหญ่และช่วงล่าง Multi-link ได้"
      ]
    },
    images: {
      front: "https://aaanewev.com/wp-content/uploads/2025/04/Yuan-up-White.webp",
      rear: "https://www.car250.com/wp-content/uploads/2026/03/BYD-ATTO-2-12.webp",
      dashboard: "https://s.isanook.com/au/0/ud/18/94271/byd_yuan_up_05.jpg?ip/resize/w728/q80/jpg",
      rearSeats: "https://s.isanook.com/au/0/ui/18/94271/byd_yuan_up_06.jpg",
      trunkOpen: "https://accessoriesforbyd.com/cdn/shop/files/288dcb6d3b8b33d105bc38ce5c16595d_e2385d3e-6d8d-47dc-9c35-9543c9b3d51a.jpg?v=1762171159&width=3840"
    }
  },
  {
    id: "chery-v23",
    name: "Chery V23 (iCAR V23)",
    brand: "Chery",
    bodyType: "Boxy Off-Road SUV",
    origin: "นำเข้า (ทำตลาดโดย Chery Thailand)",
    tier: "Tier 2 (เครือ Chery / OMODA & JAECOO ประเทศไทย)",
    trims: [
      { name: "V23 2WD Play / Plus", listPrice: 699900, promoPrice: 689900, note: "ขับหลัง RWD 136 hp / แบต 59.93 kWh LFP / ใต้ท้อง 205 มม." },
      { name: "V23 4WD Peak", listPrice: 889900, promoPrice: 879900, note: "ขับเคลื่อน 4 ล้อ AWD 211 hp / แบตใหญ่ 81.76 kWh NMC / ชาร์จ DC 104 kW" }
    ],
    dimensions: {
      w_l_h: "1,915 x 4,220 x 1,845 มม. (ตัวถังกว้าง 1.91 ม. และสูงมาก 1.84 ม.)",
      wheelbase: "2,735 มม.",
      groundClearance: "205–210 มม. (สูงที่สุดในกลุ่ม SUV ต่ำล้าน ลุยน้ำท่วมลึกได้สบาย)",
      turningRadius: "5.3 ม.",
      seating: "4–5 ที่นั่ง (เบาะหลังออกแบบโค้งรองรับ 2 ที่นั่งหลัก พื้นที่เหนือศีรษะเหลือเฟือ)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 50:50 (พับราบเป็นพื้นเรียบสำหรับนอนแคมป์ปิ้งได้) / ไม่มีที่วางแขนกลางหลัง",
      trunkCapacity: "372 ลิตร (ประตูท้ายเปิดออกด้านข้างแบบรถออฟโรด พร้อมกล่องเก็บของติดประตู) / พับเบาะได้ ~1,200 ลิตร",
      tailgateAndHood: "ประตูท้ายเปิดข้างแบบสวิง / ฝากระโปรงหน้าโช้คไฮดรอลิก / ไม่มี Frunk"
    },
    powerAndBattery: {
      drivetrain: "ขับหลัง (RWD 136 hp) หรือ ขับเคลื่อน 4 ล้อ (AWD 211 hp) / ช่วงล่างหลังอิสระ Multi-link / ดิสก์เบรก 4 ล้อ",
      powerTorque: "136 แรงม้า / 180 Nm (2WD) | 211 แรงม้า / 292 Nm (4WD)",
      accelTopSpeed: "0–100 กม./ชม. ใน 11.0 วิ (2WD) / 7.5 วิ (4WD) | Top Speed ล็อกไว้ที่ 140 กม./ชม.",
      battery: "59.93 kWh (LFP ใน 2WD) / 81.76 kWh (CATL NMC ใน 4WD)",
      realRange: "วิ่งจริง ~270–300 กม. (2WD) / ~350–380 กม. (4WD) *(กินไฟกว่ารถทรงลู่ลมชัดเจน)*",
      charging: "DC สูงสุด 86 kW (2WD) / 104 kW (4WD) / AC 6.6 kW / รองรับ V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 15.4 นิ้ว (ชิป Snapdragon 8155) ไม่มีเรือนไมล์หลังพวงมาลัย (ดูความเร็วบนมุมจอกลาง) / Wireless CarPlay",
      roofAndMirrors: "หลังคาทึบ (กันร้อนดี แต่งแร็คหลังคาเพิ่มได้) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / เบาะคู่หน้าปรับไฟฟ้า + เบาะเป่าลม (รุ่นบน)",
      chargingPorts: "แท่นชาร์จไร้สาย + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 540° โปร่งแสงใต้ท้อง (ไม่มีถอยจอดอัตโนมัติ) / สั่งงานผ่านแอป Chery ได้"
    },
    reviewsAndAudit: {
      pros: [
        "ดีไซน์ทรงกล่องเรโทรโดดเด่นไม่ซ้ำใคร ใต้ท้องสูง 205 มม. ลุยน้ำท่วมและทางลูกรังดีที่สุดในงบต่ำล้าน",
        "ได้ช่วงล่างหลัง Multi-link และตัวถังกว้าง 1,915 มม. นั่งโปร่งสบาย"
      ],
      consThai: [
        "อัตราสิ้นเปลืองไฟดุมาก (เฉลี่ย 20–22 kWh/100 กม.) เพราะตัวถังสูงต้านลม ทำให้รุ่น 2WD แบต 60 kWh วิ่งจริงได้ไม่ถึง 300 กม.",
        "ความเร็วสูงสุดล็อกไว้แค่ 140 กม./ชม. และรุ่น 2WD 136 แรงม้า แบกน้ำหนักตัวถังเยอะทำให้เร่งทางไกลอืด"
      ],
      consGlobalAndFixes: [
        "ผู้ใช้ในจีนติเรื่องไม่มีหน้าจอเรือนไมล์หลังพวงมาลัยและเสียงลมปะทะกระจกหน้าดังชัดเจนเมื่อขับเกิน 100 กม./ชม."
      ]
    },
    images: {
      front: "https://image.made-in-china.com/202f0j00bhZCkMHWLIqc/Chery-Icar-V23-Hybrid-Electric-SUV-Long-Range-4WD-off-Road-High-Speed-Mini-EV-Car-with-Left.jpg",
      rear: "https://res.cloudinary.com/total-dealer/image/upload/w_1920,f_auto,q_75/v1/production/hu83sqmdnat0w6d4e1nssjkr78z3",
      dashboard: "https://image.made-in-china.com/368f3j00pasQPjeUsRbk/Chery-Icar-V23-Hybrid-Electric-SUV-Long-Range-4WD-off-Road-High-Speed-Mini-EV-Car-with-Left.webp",
      rearSeats: "https://imgcdn.oto.com/large/gallery/interior/213/3324/icaur-v23-rear-seats-394382.jpg",
      trunkOpen: "https://image.made-in-china.com/2f0j00YHrqdcQETDpa/2026-Chery-Icar-V23-Pure-Electric-Compact-SUV-4WD-550km-Cltc-Range-0-33h-Fast-Charge-Smart-for-Family-with-Spacious-Cabin-and-Smart-Tech.webp"
    }
  },
  {
    id: "leapmotor-b10",
    name: "Leapmotor B10",
    brand: "Leapmotor (Stellantis)",
    bodyType: "Compact / C-SUV",
    origin: "นำเข้า (ทำตลาดโดยกลุ่มพระนครยนตรการ / Stellantis)",
    tier: "Tier 3 (ศูนย์บริการในไทยยังน้อยมาก เหมาะคนอยู่ กทม./ปริมณฑล)",
    trims: [
      { name: "B10 Life (56.2 kWh)", listPrice: 688000, promoPrice: 688000, note: "แบต 56.2 kWh / ชาร์จ DC 140 kW / เบาะผ้าปรับมือ / ไม่มีฝาท้ายไฟฟ้า" },
      { name: "B10 Style (67.1 kWh)", listPrice: 748000, promoPrice: 748000, note: "เพิ่มแบตใหญ่ 67.1 kWh / ชาร์จ DC 168 kW / กล้อง 360° / หลังคากระจก+ม่านไฟฟ้า / ฝาท้ายไฟฟ้า" },
      { name: "B10 Design (67.1 kWh ท็อป)", listPrice: 798000, promoPrice: 798000, note: "เพิ่มเบาะคู่หน้าไฟฟ้า + เบาะเป่าลม + เบาะอุ่น + ไฟ Ambient Light" }
    ],
    dimensions: {
      w_l_h: "1,885 x 4,515 x 1,655 มม. (ตัวถังใหญ่กว่า BYD Atto 3 ชัดเจน)",
      wheelbase: "2,735 มม.",
      groundClearance: "170 มม.",
      turningRadius: "5.25 ม. (ขับหลังทำให้วงเลี้ยวแคบมาก)",
      seating: "5 ที่นั่ง (ห้องโดยสารกว้างโปร่ง พื้นเรียบ)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB หลัง",
      trunkCapacity: "420 ลิตร (มีช่องเก็บของใต้พื้นอีก 95 ลิตร) / พับเบาะได้ 1,415 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (รุ่น Style / Design) / ฝากระโปรงหน้าโช้คไฮดรอลิก + มี Frunk หน้า 25 ลิตร"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหลัง (RWD) / ช่วงล่างหลังอิสระ Multi-link (จูนโดยทีมวิศวกร Stellantis) / ดิสก์เบรก 4 ล้อ",
      powerTorque: "218 แรงม้า / แรงบิด 240 Nm",
      accelTopSpeed: "0–100 กม./ชม. ใน 8.0 วิ / ความเร็วสูงสุด 170 กม./ชม.",
      battery: "56.2 / 67.1 kWh (CATL LFP โครงสร้าง CTC 2.0)",
      realRange: "วิ่งจริง ~350–380 กม. (56.2 kWh) / ~410–440 กม. (67.1 kWh)",
      charging: "DC สูงสุด 140 / 168 kW (30–80% ใน 18–20 นาที) / AC 11 kW (ชาร์จไฟบ้าน 3 เฟสเร็ว) / V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 14.6 นิ้ว ความละเอียด 2.5K (ชิป Snapdragon 8155) + เรือนไมล์ 8.8 นิ้ว / Apple CarPlay & Android Auto (ผ่านอัปเดตซอฟต์แวร์)",
      roofAndMirrors: "หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า (Style / Design) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / รุ่น Design ได้เบาะคู่หน้าไฟฟ้า + เบาะเป่าลม + เบาะอุ่น",
      chargingPorts: "แท่นชาร์จไร้สาย 15W + USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 360° (Style / Design, ไม่มีถอยจอดอัตโนมัติ) / สั่งเปิดแอร์-ล็อกรถผ่าน Leapmotor App"
    },
    reviewsAndAudit: {
      pros: [
        "สเปคต่อราคาโหดที่สุดในงบ 6.8–7.9 แสน ได้ขับหลัง ช่วงล่าง Multi-link แบต CATL 67.1 kWh ชาร์จ DC 168 kW และ AC 11 kW",
        "การขับขี่และช่วงล่างซับแรงกระแทกได้เนียนและมั่นคงกว่าคู่แข่งจีนระดับราคาเดียวกัน"
      ],
      consThai: [
        "จุดอ่อนใหญ่ที่สุดคือจำนวนศูนย์บริการในไทยยังน้อยมาก และอะไหล่ตัวถังต้องรอนำเข้า",
        "ตัดปุ่มกดจริงทิ้งเกือบหมด การปรับแอร์และกระจกมองข้างต้องทำผ่านหน้าจอทั้งหมด"
      ],
      consGlobalAndFixes: [
        "รีวิวออสเตรเลีย/ยุโรป (Top Gear / RACQ) ชมเรื่องความกว้างและช่วงล่าง แต่ติเรื่องเสียงเตือน ADAS ที่ดังบ่อยและไม่มีปุ่มลัดปิดง่ายๆ"
      ]
    },
    images: {
      front: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/114/3824/leapmotor-b10-full-front-view-478858.jpg",
      rear: "https://zecar.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fo5m1ex7g%2Fproduction%2Fed4fd3ddb4648754b957efe5586401cd6295c729-1200x675.jpg&w=2048&q=75",
      dashboard: "https://www.topgear.com/sites/default/files/2026/02/LEAP_B10_INTERIOR71.jpg",
      rearSeats: "https://www.rac.co.uk/drive/_next/image/?url=https%3A%2F%2Fimages.contentstack.io%2Fv3%2Fassets%2Fblt1bd0ccbd0b7d1870%2Fblt5c9faf2e89d20504%2F6942c52eab94635f9207cdcd%2FLeapmotor_B10_back_seats.jpg%3Fwidth%3D1920%26quality%3D100%26crop%3D16%253A9%26gravity%3Dcenter&w=1920&q=75",
      trunkOpen: "https://www.racq.com.au/-/media/project/racqgroup/racq/articles/car-reviews-and-advisory/2026/2/leapmotor-b10-boot-space.jpg?rev=5f80e1e7188e4c8c9b681321e69ef1c0&hash=3E9487D26D48DBF70CC8DFE0E0DA8FF4"
    }
  },
  {
    id: "leapmotor-b03x",
    name: "Leapmotor B03X (A10)",
    brand: "Leapmotor (Stellantis)",
    bodyType: "B-SUV",
    origin: "นำเข้า (เปิดตัวในงาน Motor Expo ธ.ค. 2026)",
    tier: "Tier 3 (ศูนย์บริการยังมีจำนวนจำกัด)",
    trims: [
      { name: "B03X Standard / Long Range", listPrice: 499000, promoPrice: 499000, note: "ราคาเริ่มต้นเปิดตัว Motor Expo 2026 ต่ำกว่า 5 แสนบาท" }
    ],
    dimensions: {
      w_l_h: "1,800 x 4,270 x 1,635 มม.",
      wheelbase: "2,605 มม.",
      groundClearance: "165 มม.",
      turningRadius: "5.2 ม.",
      seating: "5 ที่นั่ง (ทรง B-SUV กะทัดรัด)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีช่อง USB หลัง",
      trunkCapacity: "380 ลิตร / พับเบาะได้ ~1,200 ลิตร",
      tailgateAndHood: "ฝาท้ายเปิดมือ (รุ่นเริ่ม) / ฝากระโปรงหน้าไม้ค้ำ"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด / ดิสก์เบรก 4 ล้อ",
      powerTorque: "122–150 แรงม้า / แรงบิด 180–210 Nm",
      accelTopSpeed: "0–100 กม./ชม. ~9.5 วิ / ความเร็วสูงสุด 150–160 กม./ชม.",
      battery: "42 / 53 kWh (LFP)",
      realRange: "วิ่งจริง ~310–390 กม.",
      charging: "DC สูงสุด 80–100 kW (30–80% ราว 20–25 นาที) / AC 7 kW / รองรับ V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 14.6 นิ้ว + เรือนไมล์ 8.8 นิ้ว / Apple CarPlay",
      roofAndMirrors: "หลังคาทึบ (รุ่นเริ่ม) / กระจกมองข้างปรับ-พับไฟฟ้า",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / เบาะปรับมือ (รุ่นเริ่ม) / ไฟฟ้า (รุ่นท็อป)",
      chargingPorts: "แท่นชาร์จไร้สาย (รุ่นท็อป) + USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 360° (รุ่นบน) / สั่งเปิดแอร์ผ่านแอป Leapmotor"
    },
    reviewsAndAudit: {
      pros: [
        "เปิดตัวราคาเริ่ม 4.99 แสนบาท ได้ตัวถัง B-SUV ยกสูง 165 มม. และจอ 14.6 นิ้ว ถูกกว่า BYD Atto 2 กว่าแสนบาท"
      ],
      consThai: [
        "เป็นรถรุ่นใหม่ที่เพิ่งเปิดรับจองในไทยปลายปี 2026 และศูนย์บริการ Leapmotor ยังน้อยมาก"
      ],
      consGlobalAndFixes: [
        "ออกแบบมาเพื่อเน้นความประหยัดและคล่องตัวในเมือง หากเน้นวิ่งทางไกลแนะนำขยับไป B10 ที่ได้แบตใหญ่และช่วงล่าง Multi-link"
      ]
    },
    images: {
      front: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/114/3824/leapmotor-b10-full-front-view-478858.jpg",
      rear: "https://zecar.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fo5m1ex7g%2Fproduction%2Fed4fd3ddb4648754b957efe5586401cd6295c729-1200x675.jpg&w=2048&q=75",
      dashboard: "https://www.topgear.com/sites/default/files/2026/02/LEAP_B10_INTERIOR71.jpg",
      rearSeats: "https://www.rac.co.uk/drive/_next/image/?url=https%3A%2F%2Fimages.contentstack.io%2Fv3%2Fassets%2Fblt1bd0ccbd0b7d1870%2Fblt5c9faf2e89d20504%2F6942c52eab94635f9207cdcd%2FLeapmotor_B10_back_seats.jpg%3Fwidth%3D1920%26quality%3D100%26crop%3D16%253A9%26gravity%3Dcenter&w=1920&q=75",
      trunkOpen: "https://www.racq.com.au/-/media/project/racqgroup/racq/articles/car-reviews-and-advisory/2026/2/leapmotor-b10-boot-space.jpg?rev=5f80e1e7188e4c8c9b681321e69ef1c0&hash=3E9487D26D48DBF70CC8DFE0E0DA8FF4"
    }
  },
  {
    id: "omoda-c5-ev",
    name: "OMODA C5 EV (MC 2026 / Ultra)",
    brand: "OMODA & JAECOO (Chery)",
    bodyType: "B-SUV / Crossover Coupe",
    origin: "ประกอบไทย CKD (โรงงานระยอง)",
    tier: "Tier 2 (ประกอบในไทยแล้ว ศูนย์กำลังขยายตัว)",
    trims: [
      { name: "C5 EV Long Range Plus (MC 2026)", listPrice: 649000, promoPrice: 649000, note: "รุ่นปรับโฉม 2026 / แบต 50.6–58.9 kWh / จอกลางใหม่ 15.6 นิ้ว 2K" },
      { name: "C5 EV Long Range Ultra", listPrice: 719000, promoPrice: 719000, note: "แบต 60.93 kWh / ชาร์จ DC 110 kW / เบาะคนขับไฟฟ้า 10 ทิศ+นวด+เป่าลม / เครื่องเสียง Sony" }
    ],
    dimensions: {
      w_l_h: "1,830 x 4,545 x 1,588 มม. (ทรงท้ายลาดสปอร์ต)",
      wheelbase: "2,630 มม.",
      groundClearance: "165 มม.",
      turningRadius: "5.5 ม.",
      seating: "5 ที่นั่ง (เบาะหน้าทรงสปอร์ต พนักพิงศีรษะชิ้นเดียว)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB หลัง / จุดสังเกต: หลังคาลาดทำให้เหนือศีรษะคนสูงเกิน 178 ซม. ค่อนข้างชิด",
      trunkCapacity: "380 ลิตร / พับเบาะได้ 1,075 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (Power Tailgate) / ฝากระโปรงหน้าโช้คไฮดรอลิก + มีช่องเก็บของ Frunk เล็กใต้ฝาครอบ"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังอิสระ Multi-link / ดิสก์เบรก 4 ล้อ",
      powerTorque: "211 แรงม้า / แรงบิด 288 Nm",
      accelTopSpeed: "0–100 กม./ชม. ใน 7.2 วิ / ความเร็วสูงสุด 171 กม./ชม.",
      battery: "50.6 / 60.93 kWh (LFP)",
      realRange: "วิ่งจริง ~330–350 กม. (MC26) / ~380–410 กม. (Ultra)",
      charging: "DC สูงสุด 110 kW (30–80% ใน 28 นาที) / AC 6.6 kW / รองรับ V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลางใหม่ 15.6 นิ้ว 2K (ชิป 8155) + เรือนไมล์ 8.8 นิ้ว / Wireless CarPlay & Android Auto",
      roofAndMirrors: "หลังคากระจก Sunroof + ม่านบังแดด / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / รุ่น Ultra ได้เบาะคนขับไฟฟ้า 10 ทิศ + เบาะนวด + เบาะเป่าลมคู่หน้า",
      chargingPorts: "แท่นชาร์จไร้สาย 50W + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 540° โปร่งแสงใต้ท้อง (ไม่มีถอยจอดอัตโนมัติ) / สั่งเปิดแอร์-ล็อกรถผ่านแอป OMODA"
    },
    reviewsAndAudit: {
      pros: [
        "รุ่น MC 2026 อัปเกรดจอกลางเป็น 15.6 นิ้ว 2K ชาร์จ DC 110 kW และได้เบาะนวด+เป่าลมในราคา 7.19 แสน",
        "อัตราเร่ง 0–100 ใน 7.2 วินาที ทันใจ และประกอบในไทยแล้ว"
      ],
      consThai: [
        "ดีไซน์หลังคาลาดท้ายทำให้พื้นที่เหนือศีรษะเบาะหลังและพื้นที่เก็บของท้าย (380L) แคบกว่า SUV ทรงกล่องอย่าง Atto 3 หรือ MG S5",
        "ระบบเตือน ADAS และเสียงแจ้งเตือนค่อนข้างจุกจิก"
      ],
      consGlobalAndFixes: [
        "อัปเดตปี 2026: รุ่นประกอบไทย (MC 2026) แก้จุดอ่อนของรุ่นนำเข้าปี 2024 ที่ชาร์จ DC แค่ 80 kW และไม่มี Frunk ให้ดีขึ้นแล้ว"
      ]
    },
    images: {
      front: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/115/3841/omoda-c5-ev-front-angle-low-view-657437.jpg",
      rear: "https://autolifethailand.tv/wp-content/uploads/2024/01/Chery_OMODA_E5_ex_004.jpg",
      dashboard: "https://imgcdn.zigwheels.co.th/large/gallery/interior/115/3841/omoda-c5-ev-dashboard-view-762680.jpg",
      rearSeats: "https://s3.amazonaws.com/atlautomotivewebsite/wp-content/uploads/2026/04/16111234/06-OMODA-E5-interior-231229.jpg",
      trunkOpen: "https://down-th.img.susercontent.com/file/th-11134207-7rask-mamwl8jjqxdg3e"
    }
  },
  {
    id: "omoda-4-ev",
    name: "OMODA 4 EV Long Range Urban",
    brand: "OMODA & JAECOO (Chery)",
    bodyType: "B-SUV",
    origin: "ประกอบไทย / นำเข้า (เปิดตัว Motor Expo ธ.ค. 2026)",
    tier: "Tier 2 (เครือ Chery Thailand)",
    trims: [
      { name: "4 EV Long Range Urban", listPrice: 599900, promoPrice: 599900, note: "รุ่นใหม่เปิดตัว ธ.ค. 2026 / แบตใหญ่ 65.05 kWh ในราคาต่ำกว่า 6 แสน" }
    ],
    dimensions: {
      w_l_h: "1,840 x 4,400 x 1,610 มม.",
      wheelbase: "2,650 มม.",
      groundClearance: "165 มม.",
      turningRadius: "5.4 ม.",
      seating: "5 ที่นั่ง"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีช่องแอร์หลัง + ช่อง USB หลัง",
      trunkCapacity: "410 ลิตร / พับเบาะได้ ~1,250 ลิตร",
      tailgateAndHood: "ฝาท้ายเปิดมือ / ฝากระโปรงหน้าโช้คไฮดรอลิก"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด / ดิสก์เบรก 4 ล้อ",
      powerTorque: "204 แรงม้า / แรงบิด 280 Nm",
      accelTopSpeed: "0–100 กม./ชม. ~7.8 วิ / ความเร็วสูงสุด 165 กม./ชม.",
      battery: "65.05 kWh (LFP — ความจุแบตเยอะสุดในงบไม่เกิน 6 แสน)",
      realRange: "วิ่งจริงในเมือง ~430–460 กม. / ทางไกล ~390–410 กม.",
      charging: "DC สูงสุด 100–110 kW (30–80% ราว 28 นาที) / AC 6.6 kW / รองรับ V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 14.6 นิ้ว + เรือนไมล์ 8.8 นิ้ว / Wireless CarPlay & Android Auto",
      roofAndMirrors: "หลังคาทึบ / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / เบาะคู่หน้าปรับไฟฟ้า",
      chargingPorts: "แท่นชาร์จไร้สาย 50W + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 360° (ไม่มีถอยจอดอัตโนมัติ) / สั่งเปิดแอร์ผ่านแอป OMODA"
    },
    reviewsAndAudit: {
      pros: [
        "ได้แบตเตอรี่ก้อนใหญ่ถึง 65.05 kWh ในราคาเปิดตัว 599,900 บาท วิ่งทางไกลได้ไกลกว่าคู่แข่งงบ 6 แสนทุกรุ่น"
      ],
      consThai: [
        "เป็นรุ่นใหม่สดๆ ที่เพิ่งเปิดราคาในงาน Motor Expo ธ.ค. 2026 ยังต้องรอติดตามรีวิวการใช้งานระยะยาวและสต็อกอะไหล่ตัวถัง"
      ],
      consGlobalAndFixes: [
        "ตัดซันรูฟและฝาท้ายไฟฟ้าออกเพื่อกดราคาให้อยู่ใต้ 6 แสนบาท แลกกับขนาดแบตเตอรี่ที่ใหญ่ขึ้น"
      ]
    },
    images: {
      front: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/115/3841/omoda-c5-ev-front-angle-low-view-657437.jpg",
      rear: "https://autolifethailand.tv/wp-content/uploads/2024/01/Chery_OMODA_E5_ex_004.jpg",
      dashboard: "https://imgcdn.zigwheels.co.th/large/gallery/interior/115/3841/omoda-c5-ev-dashboard-view-762680.jpg",
      rearSeats: "https://s3.amazonaws.com/atlautomotivewebsite/wp-content/uploads/2026/04/16111234/06-OMODA-E5-interior-231229.jpg",
      trunkOpen: "https://down-th.img.susercontent.com/file/th-11134207-7rask-mamwl8jjqxdg3e"
    }
  },
  {
    id: "gwm-ora-5-plus-ev",
    name: "GWM ORA 5 / ORA 5 PLUS EV",
    brand: "GWM (ORA)",
    bodyType: "Compact SUV / Wagon",
    origin: "ประกอบไทย CKD (โรงงานระยอง — เปิดตัว ธ.ค. 2026)",
    tier: "Tier 1 (มีโรงงานประกอบในไทย ศูนย์บริการครอบคลุม)",
    trims: [
      { name: "ORA 05 EV (รุ่นมาตรฐาน)", listPrice: 699000, promoPrice: 699000, note: "รุ่นทำตลาดแทน ORA Good Cat" },
      { name: "ORA 5 PLUS EV (รุ่นตัวถังยาว Wagon)", listPrice: 759000, promoPrice: 759000, note: "เปิดตัวราคาทางการ 1 ธ.ค. 2569 / ตัวถังยาว 4.75 ม. / V2L แรง 6 kW" }
    ],
    dimensions: {
      w_l_h: "1,833 x 4,758 x 1,630 มม. (ตัวถังยาวถึง 4.758 เมตร ยาวเกือบเท่า D-SUV)",
      wheelbase: "2,720 มม.",
      groundClearance: "175 มม. (ยกสูงลุยน้ำท่วมสบาย)",
      turningRadius: "5.5 ม.",
      seating: "5 ที่นั่ง (พื้นที่เก็บของท้ายรถแบบสเตชันแวกอนยาวและลึกมาก)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 (พับราบเรียบต่อกับพื้นท้ายรถ นอนแคมป์ปิ้งได้สบาย) / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB หลัง",
      trunkCapacity: "495+ ลิตร (ยาวและลึกมาก) / พับเบาะได้มากกว่า 1,500 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (Power Tailgate) / ฝากระโปรงหน้าโช้คไฮดรอลิก / มีช่องแช่เย็นในคอนโซลกลาง 3.2 ลิตร"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังอิสระ Multi-link / ดิสก์เบรก 4 ล้อ",
      powerTorque: "204 แรงม้า / แรงบิด 260 Nm",
      accelTopSpeed: "0–100 กม./ชม. ใน 7.5 วิ / ความเร็วสูงสุด 170 กม./ชม.",
      battery: "58.33 kWh (SVOLT Short Blade LFP ประกอบไทย)",
      realRange: "วิ่งจริงในเมือง ~400–430 กม. / ทางไกล ~360–390 กม.",
      charging: "DC สูงสุด 120 kW (30–80% ใน 20 นาที) / AC 6.6 kW / รองรับ V2L แรงถึง 6 kW (ใช้แอร์เคลื่อนที่/เครื่องใช้ไฟฟ้าหนักได้)"
    },
    cabinAndTech: {
      screens: "จอกลาง 15.6 นิ้ว (Coffee OS 3.0) + เรือนไมล์ดิจิทัล / Wireless CarPlay & Android Auto",
      roofAndMirrors: "หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / เบาะคู่หน้าปรับไฟฟ้า 6+4 ทิศ + Memory + เบาะเป่าลมคู่หน้า",
      chargingPorts: "แท่นชาร์จไร้สาย 50W + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 540° โปร่งแสงใต้ท้อง + ระบบช่วยจอดอัจฉริยะ / สั่งเปิดแอร์-ล็อกรถผ่าน GWM App"
    },
    reviewsAndAudit: {
      pros: [
        "ตัวถังยาว 4.758 ม. ขนของท้ายรถและพับเบาะนอนได้จริงจังที่สุดในงบ 7.59 แสน พร้อมช่วงล่างหลัง Multi-link (แก้จุดอ่อนคานบิดของ Good Cat แล้ว)",
        "จ่ายไฟ V2L แรงถึง 6 kW และชาร์จ DC 120 kW (30–80% แค่ 20 นาที)"
      ],
      consThai: [
        "เพิ่งเปิดตัวในไทย 1 ธ.ค. 2569 ยังต้องรอดูสต็อกอะไหล่ตัวถังช่วงท้ายที่ยืดยาวเฉพาะรุ่น",
        "ความกว้างตัวถัง 1,833 มม. (แคบกว่า Deepal S05 หรือ Geely EX5 ที่กว้าง 1.90 ม.) ทำให้คนนั่ง 3 คนแถวหลังไหล่ชิดกว่าเล็กน้อย"
      ],
      consGlobalAndFixes: [
        "อัปเดตปี 2026: GWM พัฒนารุ่นนี้มาอุดทุกจุดบอดของ ORA Good Cat ทั้งเรื่องท้ายรถเล็ก ชาร์จช้า และช่วงล่างหลังคานบิด"
      ]
    },
    images: {
      front: "https://images.carexpert.co.nz/resize/960/-/cms/v1/media/2026-gwm-ora-5-gt-phev-chinese-miit-pic-1.jpg",
      rear: "https://assets.gwmanz.com/f/256395/2944x1580/3913da3866/ora-5-suv-rear-quarter-grey.jpg/m/2000x0",
      dashboard: "https://assets.gwmanz.com/f/256395/2944x1580/2c11bca477/ora-5-suv-dashboard-camera.jpg/m/2000x0",
      rearSeats: "https://autolifethailand.tv/wp-content/uploads/2026/11/batch_batch_GWM_ORA_5_PLUS_Green_069.jpg",
      trunkOpen: "https://autolifethailand.tv/wp-content/uploads/2026/11/batch_batch_GWM_ORA_5_PLUS_Green_069.jpg"
    }
  },
  {
    id: "mg-s5-ev",
    name: "MG S5 EV / PLUS",
    brand: "MG",
    bodyType: "B-SUV / Compact SUV",
    origin: "ประกอบไทย CKD (โรงงานชลบุรี)",
    tier: "Tier 1 (ศูนย์ MG ทั่วประเทศ + รับประกันแบต/มอเตอร์ตลอดอายุการใช้งาน)",
    trims: [
      { name: "MG S5 D+ (Standard)", listPrice: 749900, promoPrice: 619900, note: "โปร Motor Expo 619,900 บ. / แบต 50 kWh LFP / 170 hp / 250 Nm / 0–100 ใน 8.0 วิ / DC 88 kW / ขับหลัง RWD + 5-Link" },
      { name: "MG S5 X+ (Standard Long-Equip)", listPrice: 829900, promoPrice: 699900, note: "โปร 699,900 บ. / แบต 50 kWh LFP / 170 hp / 250 Nm / 0–100 ใน 8.0 วิ / DC 88 kW / จอ 15.6 นิ้ว / หลังคากระจก+ม่านไฟฟ้า / ฝาท้ายไฟฟ้า" },
      { name: "MG S5 V+ (Long Range Performance)", listPrice: 949900, promoPrice: 849900, note: "โปร 849,900 บ. / แบต 64 kWh (NMC/62.2 kWh LFP) / 245 hp / 350 Nm / 0–100 ใน 6.1 วิ / DC 140–150 kW / เบาะเป่าลมคู่หน้า" }
    ],
    dimensions: {
      w_l_h: "1,849 x 4,476 x 1,621 มม.",
      wheelbase: "2,730 มม. (กว้างกว่า ZS EV เดิมชัดเจน)",
      groundClearance: "139–165 มม. (สเปคใต้ท้องรถโหลดต่ำเน้นเกาะถนน ควรระวังทางชัน)",
      turningRadius: "5.25 ม. (ขับหลังทำให้วงเลี้ยวแคบกว่ารถขับหน้า)",
      seating: "5 ที่นั่ง (พื้นห้องโดยสารเรียบ นั่งสบาย)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB หลัง",
      trunkCapacity: "453 ลิตร / พับเบาะได้ 1,441 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (รุ่น X+ / V+) / ฝากระโปรงหน้าโช้คไฮดรอลิก / ไม่มี Frunk"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหลัง (RWD) / ช่วงล่างหลังอิสระ 5-Link (ยกชุดจาก MG4) / ดิสก์เบรก 4 ล้อ",
      powerTorque: "170 แรงม้า / 250 Nm (D+/X+) | 245 แรงม้า / 350 Nm (V+)",
      accelTopSpeed: "0–100 กม./ชม. ใน 8.0 วิ (D+/X+) / 6.1 วิ (V+) | Top Speed 170–190 กม./ชม.",
      battery: "50 kWh (LFP ใน D+/X+) / 62.2–64 kWh (ใน V+)",
      realRange: "วิ่งจริง ~330–350 กม. (D+/X+) / ~400–430 กม. (V+)",
      charging: "DC สูงสุด 88 kW (D+/X+) / 140–150 kW (V+ ชาร์จ 10–80% ใน 26 นาที) / AC 11 kW (3 เฟส) / V2L สูงสุด 6 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 12.8 นิ้ว (D+) / 15.6 นิ้ว (X+/V+) + เรือนไมล์ 10.25 นิ้ว / Wireless CarPlay & Android Auto",
      roofAndMirrors: "หลังคาทึบ (D+) หรือ หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า (X+/V+) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / รุ่น V+ ได้เบาะคู่หน้าไฟฟ้า + เบาะเป่าลมคู่หน้า",
      chargingPorts: "แท่นชาร์จไร้สาย (X+/V+) + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 360° 3D (X+/V+, ไม่มีถอยจอดอัตโนมัติ) / สั่งเปิดแอร์-เช็กสถานะผ่าน MG i-SMART"
    },
    reviewsAndAudit: {
      pros: [
        "ฟีลลิ่งการขับขี่และช่วงล่างดีที่สุดในกลุ่ม SUV งบต่ำล้าน ได้ขับหลัง + 5-Link เหมือน MG4 แต่ได้ตัวถังสูงโปร่งกว่า",
        "รุ่นโปร X+ (6.99 แสน) และ V+ (8.49 แสน) คุ้มค่ามาก ศูนย์ MG ครอบคลุมทั่วไทยและรับประกันแบตตลอดอายุการใช้งาน"
      ],
      consThai: [
        "ระบบดึงพวงมาลัยกลับเลน (LKA) ยังดึงแรงตามสไตล์ MG ต้องคอยกดปิดในจอ",
        "ระยะต่ำสุดใต้ท้องรถรุ่นสเปคยางสปอร์ตอยู่ที่ราว 139 มม. (เตี้ยกว่า SUV ทั่วไปที่ 170 มม.) ต้องระวังเวลาขึ้นทางลาดชันหรือลุยน้ำลึก"
      ],
      consGlobalAndFixes: [
        "สื่ออังกฤษ (What Car? / Carwow) ยกให้ MGS5 EV เป็น SUV ไฟฟ้าที่ขับดีและช่วงล่างนิ่งกว่า BYD Atto 3 อย่างชัดเจน"
      ]
    },
    images: {
      front: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3697/mg-s5-ev-64622.jpg",
      rear: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3697/mg-s5-ev-rear-angle-view-881502.jpg",
      dashboard: "https://media.whatcar.com/sites/default/files/styles/webp/public/image/mg-s5-ev-interior.jpg.webp?itok=ZPvC3Dc3",
      rearSeats: "https://imgcdn.zigwheels.co.th/large/gallery/interior/19/3697/mg-s5-ev-rear-seats-115962.jpg",
      trunkOpen: "https://www.toomeymotorgroup.co.uk/images/paras/9270.jpg?v=1795176406"
    }
  },

  // ==================== กลุ่มที่ 3: C-SUV ตัวท็อป / ซีดาน / MPV / กระบะไฟฟ้า ====================
  {
    id: "byd-atto-3-my2026",
    name: "BYD ATTO 3 (MY2026)",
    brand: "BYD",
    bodyType: "C-SUV",
    origin: "ประกอบไทย CKD (โรงงานระยอง)",
    tier: "Tier 1 (ศูนย์บริการและอู่นอกซ่อมเป็นเยอะที่สุดในไทย)",
    trims: [
      { name: "ATTO 3 Dynamic (50.25 kWh)", listPrice: 799900, promoPrice: 669900, note: "โปร Motor Expo 669,900 บ. / DC 70 kW / วิ่ง NEDC 410 กม. / จอกลาง 12.8 นิ้ว" },
      { name: "ATTO 3 Premium (50.25 kWh)", listPrice: 859900, promoPrice: 729900, note: "โปร 729,900 บ. / DC 70 kW / เพิ่มฝาท้ายไฟฟ้า + หลังคากระจก Panoramic+ม่านไฟฟ้า + กล้อง 360°" },
      { name: "ATTO 3 Extended (60.48 kWh)", listPrice: 899900, promoPrice: 769900, note: "โปร 769,900 บ. / แบตใหญ่ 60.48 kWh / DC 88 kW / วิ่ง NEDC 480 กม. / จอกลาง 15.6 นิ้ว" }
    ],
    dimensions: {
      w_l_h: "1,875 x 4,455 x 1,615 มม.",
      wheelbase: "2,720 มม.",
      groundClearance: "175 มม. (ยกสูงลุยน้ำรอระบายได้ดี)",
      turningRadius: "5.35 ม.",
      seating: "5 ที่นั่ง (พื้นเบาะหลังเรียบ นั่ง 3 คนไม่อึดอัด)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 (พับได้ราบเรียบเสมอกับพื้นท้ายรถ) / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB-A/C หลัง",
      trunkCapacity: "440 ลิตร (พื้นปรับระดับได้ 2 ชั้น) / พับเบาะราบได้ 1,340 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (รุ่น Premium / Extended) / ฝากระโปรงหน้าโช้คไฮดรอลิกคู่ (MY26) / ไม่มี Frunk"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังอิสระ Multi-link / ดิสก์เบรก 4 ล้อ",
      powerTorque: "204 แรงม้า / แรงบิด 310 Nm",
      accelTopSpeed: "0–100 กม./ชม. ใน 7.3 วิ / ความเร็วสูงสุด 160 กม./ชม.",
      battery: "50.25 / 60.48 kWh (BYD Blade Battery LFP)",
      realRange: "วิ่งจริง ~320–340 กม. (50.25 kWh) / ~360–390 กม. (60.48 kWh)",
      charging: "DC สูงสุด 70 kW (Dynamic/Premium) / 88 kW (Extended ชาร์จ 30–80% ใน 29–35 นาที) / AC 7 kW / รองรับ V2L 2.2 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 12.8 นิ้ว (Dyn/Prem) หรือ 15.6 นิ้ว (Ext) หมุนได้ + เรือนไมล์ 5 นิ้ว / Apple CarPlay & Android Auto",
      roofAndMirrors: "หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า (Prem/Ext) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / เบาะคู่หน้าปรับไฟฟ้า 6+4 ทิศ (ไม่มีเบาะเป่าลม)",
      chargingPorts: "แท่นชาร์จไร้สาย 15W + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 360° (Prem/Ext, ไม่มีถอยจอดอัตโนมัติ) / BYD Digital Key + NFC Card + สั่งเปิดแอร์ผ่าน BYD App"
    },
    reviewsAndAudit: {
      pros: [
        "พิสูจน์ความทนทานในไทยมาหลายปี มีรถวิ่งบนถนนเยอะที่สุด อะไหล่และอู่นอกซ่อมเป็นครอบคลุมทั่วประเทศ",
        "ช่วงล่าง Multi-link นุ่มนวลซับแรงกระแทกถนนไทยได้ดี และพับเบาะหลังเรียบสนิทขนของง่าย"
      ],
      consThai: [
        "ความเร็วชาร์จ DC สูงสุด 88 kW ถือว่าช้ากว่าคู่แข่งปี 2026 (ที่ได้ 140–180 kW กันหมดแล้ว)",
        "ระวังปัญหาคอยล์เย็นแอร์รั่ว/เย็นช้าในบางล็อต และไม่มีระบบเบาะเป่าลมให้แม้ในรุ่นท็อป Extended"
      ],
      consGlobalAndFixes: [
        "อัปเดตปี 2025–2026: รุ่นประกอบไทยเปลี่ยนแบตลูกเล็ก 12V เป็นแบบ LFP ที่ทนทานขึ้นและเพิ่มโช้คฝากระโปรงหน้ามาให้แล้ว"
      ]
    },
    images: {
      front: "https://www.byd.com/material/byd-site/eu-v3/model/atto3-evo/pc/exterior/1.webp",
      rear: "https://global-img.bitauto.hk/usercenter/autoalbum/20260618/797/w1200_m5_yichecar_175190379705439.jpg.webp",
      dashboard: "https://imgcdn.zigwheels.co.th/large/gallery/interior/107/3581/byd-atto-3-dashboard-view-710168.jpg",
      rearSeats: "https://imgcdn.zigwheels.co.th/large/gallery/interior/107/3581/byd-atto-3-dashboard-view-710168.jpg",
      trunkOpen: "https://global-img.bitauto.hk/usercenter/autoalbum/20260618/797/w1200_m5_yichecar_175190379705439.jpg.webp"
    }
  },
  {
    id: "deepal-s05-bev",
    name: "Deepal S05 (BEV)",
    brand: "Changan (Deepal)",
    bodyType: "C-SUV",
    origin: "ประกอบไทย CKD (โรงงานระยอง)",
    tier: "Tier 1 (มีโรงงานในไทย ยอดขายติดอันดับต้นๆ)",
    trims: [
      { name: "Deepal S05 Lite", listPrice: 799000, promoPrice: 799000, note: "ได้ขับหลัง 238 hp + ชาร์จ DC 151.5 kW + Frunk 159L ครบ ตัดแค่เบาะเป่าลม/หลังคากระจก/ฝาท้ายไฟฟ้า" },
      { name: "Deepal S05 Plus", listPrice: 849000, promoPrice: 849000, note: "เพิ่มหลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า + ฝาท้ายไฟฟ้า + เบาะคู่หน้าไฟฟ้า" },
      { name: "Deepal S05 Max", listPrice: 899000, promoPrice: 899000, note: "เพิ่มเบาะเป่าลม+เบาะอุ่นคู่หน้า + เบาะคนนั่งรองน่องไฟฟ้า + จอ AR-HUD + กล้องบันทึกภาพ" }
    ],
    dimensions: {
      w_l_h: "1,900 x 4,620 x 1,600 มม. (ตัวถังกว้าง 1.90 ม. ทรงสปอร์ต)",
      wheelbase: "2,880 มม. (ฐานล้อยาวที่สุดในกลุ่ม SUV ต่ำล้าน พื้นที่วางขาหลังกว้างมาก)",
      groundClearance: "169 มม.",
      turningRadius: "5.4 ม. (ขับหลังทำให้วงเลี้ยวแคบกว่ารถยาว 4.62 ม. ทั่วไป)",
      seating: "5 ที่นั่ง (ประตูไร้กรอบ Frameless สวยหรู)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 (พับราบเรียบเป็นพื้นเดียว) / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB-C หลัง",
      trunkCapacity: "492 ลิตร (ท้ายกว้างและลึก) / พับเบาะได้ 1,250 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (Plus / Max) / ฝากระโปรงหน้าโช้คไฮดรอลิก + Frunk หน้าใหญ่ที่สุดในคลาสถึง 159 ลิตร"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหลัง (RWD) / ช่วงล่างหลังอิสระ Multi-link / ดิสก์เบรก 4 ล้อ",
      powerTorque: "238 แรงม้า / แรงบิด 320 Nm",
      accelTopSpeed: "0–100 กม./ชม. ใน 7.3 วิ / ความเร็วสูงสุด 180 กม./ชม.",
      battery: "56.1 kWh (CATL LFP 3C Fast Charge)",
      realRange: "วิ่งจริงในเมือง ~390–420 กม. / ทางไกล ~350–380 กม.",
      charging: "DC สูงสุด 151.5 kW (30–80% ใน 15 นาที — ไวมาก) / AC 6.6 kW / รองรับ V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 15.4 นิ้ว หันองศาหาคนขับได้ + จอแสดงผลบนกระจกหน้า AR-HUD (ไม่มีเรือนไมล์หลังพวงมาลัย) / Wireless CarPlay & Android Auto",
      roofAndMirrors: "หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า (Plus / Max) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / รุ่น Max ได้เบาะคู่หน้าไฟฟ้า + Memory + เบาะเป่าลม + ที่รองน่องไฟฟ้าฝั่งคนนั่ง",
      chargingPorts: "แท่นชาร์จไร้สาย 50W + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "มีระบบเดินหน้า-ถอยหลังเข้าซองแนวตรงจากระยะไกล (RSIO) ผ่านแอป/กุญแจ + กล้อง 360° + กล้องบันทึกภาพโรงงาน (Max) / สั่งเปิดแอร์ผ่าน Deepal App"
    },
    reviewsAndAudit: {
      pros: [
        "ครบเครื่องที่สุดในงบ 8–9 แสน ทั้งขับหลัง 238 แรงม้า ชาร์จไว 15 นาที (151.5 kW) ฐานล้อยาว 2,880 มม. และ Frunk 159 ลิตร",
        "รุ่น Max (8.99 แสน) ได้ออปชันระดับรถ 1.3 ล้าน เช่น AR-HUD เบาะรองน่องไฟฟ้า และสั่งรถเดินหน้า-ถอยหลังเข้าซองแคบผ่านมือถือ"
      ],
      consThai: [
        "ผู้ใช้ไทยบ่นตรงกันมากที่สุดเรื่อง 'ช่วงล่างนิ่มย้วย' เวลาขับเกิน 110–120 กม./ชม. หรือขึ้นคอสะพานมีอาการโยนตัวชัดเจน (หลายคนไปเปลี่ยนโช้คแต่งเพิ่ม)",
        "ไม่มีเรือนไมล์หลังพวงมาลัย ต้องมองจอ AR-HUD (ซึ่งใส่แว่นกันแดด Polarized แล้วมองไม่ชัด) และอะไหล่ตัวถังบางชิ้นยังรอนาน 3–6 สัปดาห์"
      ],
      consGlobalAndFixes: [
        "แบตเตอรี่ 56.1 kWh มีขนาดเล็กกว่าคู่แข่งอย่าง AION V (75.3 kWh) แต่ชดเชยด้วยความเร็วชาร์จ DC 151.5 kW ที่เติมไฟกลับไวมาก"
      ]
    },
    images: {
      front: "https://media.automotiveworld.com/app/uploads/2026/03/16181115/changan-deepal-S05-UK-scaled-e1776855083243.jpg",
      rear: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/112/3693/changan-deepal-s05-rear-angle-view-777773.jpg",
      dashboard: "https://imgcdn.zigwheels.co.th/large/gallery/interior/112/3693/changan-deepal-s05-dashboard-view-317414.jpg",
      rearSeats: "https://imgcdn.zigwheels.co.th/large/gallery/interior/112/3693/changan-deepal-s05-dashboard-view-317414.jpg",
      trunkOpen: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/112/3693/changan-deepal-s05-rear-angle-view-777773.jpg"
    }
  },
  {
    id: "geely-ex5-my2026",
    name: "Geely EX5 (Pro / Max / Max+)",
    brand: "Geely",
    bodyType: "C-SUV",
    origin: "นำเข้า CBU (ทำตลาดโดยกลุ่มธนบุรีนอยสเติร์น)",
    tier: "Tier 2 (กลุ่มธนบุรีเชื่อถือได้ แต่ศูนย์ต่างจังหวัดยังน้อย)",
    trims: [
      { name: "EX5 Pro (60.22 kWh)", listPrice: 799000, promoPrice: 739000, note: "โปร 739,000 บ. / ได้มอเตอร์ 218 hp + แบต Short Blade LFP ครบ ตัดซันรูฟ/ฝาท้ายไฟฟ้า/เบาะนวด" },
      { name: "EX5 Max (60.22 kWh)", listPrice: 899000, promoPrice: 839000, note: "โปร 839,000 บ. / ได้ครบทั้งซันรูฟ+ม่านไฟฟ้า, ฝาท้ายไฟฟ้า, เบาะเป่าลม+นวด+รองน่อง, ลำโพง 16 ตัว, HUD" },
      { name: "EX5 Max+ (68.39 kWh)", listPrice: 929000, promoPrice: 929000, note: "รุ่นแบตใหญ่ขึ้น 68.39 kWh วิ่งได้ไกลกว่าเดิม ~50 กม." }
    ],
    dimensions: {
      w_l_h: "1,901 x 4,615 x 1,670 มม. (ตัวถังกว้าง 1.90 ม. และหลังคาสูงโปร่งมาก)",
      wheelbase: "2,750 มม.",
      groundClearance: "173 มม.",
      turningRadius: "5.4 ม.",
      seating: "5 ที่นั่ง (เบาะนั่งนุ่มหนาระดับโซฟา โปร่งทั้งหน้าและหลัง)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 (พับได้ราบเรียบ) / พนักพิงหลังปรับเอนได้ 2 ระดับ / มีช่องเก็บของลับใต้เบาะหลัง / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB หลัง",
      trunkCapacity: "461 ลิตร (มีหลุมเก็บของใต้พื้นลึกอีกชั้น) / พับเบาะได้ 1,877 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (รุ่น Max / Max+) / ฝากระโปรงหน้าโช้คไฮดรอลิก / ไม่มี Frunk"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังอิสระ Multi-link / ดิสก์เบรก 4 ล้อ",
      powerTorque: "218 แรงม้า / แรงบิด 320 Nm",
      accelTopSpeed: "0–100 กม./ชม. ใน 6.9 วิ (Pro/Max) / 7.6 วิ (Max+) | Top Speed 175 กม./ชม.",
      battery: "60.22 / 68.39 kWh (Geely Aegis Short Blade LFP โครงสร้าง CTB)",
      realRange: "วิ่งจริง ~380–410 กม. (60.22 kWh) / ~430–460 กม. (68.39 kWh)",
      charging: "DC สูงสุด 100 kW (30–80% ใน 20 นาที) / AC 11 kW (ชาร์จไฟบ้าน 3 เฟสไว) / รองรับ V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 15.4 นิ้ว (Flyme Auto ลื่นติดมือมาก) + เรือนไมล์ 10.2 นิ้ว + HUD (Max) / Apple CarPlay (ผ่านอัปเดต OTA)",
      roofAndMirrors: "หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า (Max/Max+) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / รุ่น Max ได้เบาะคู่หน้าไฟฟ้า + Memory + เบาะเป่าลม + เบาะนวด 8 จุด + ที่รองน่องไฟฟ้า",
      chargingPorts: "แท่นชาร์จไร้สาย 50W (Max/Max+) + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 360° โปร่งแสงใต้ท้อง (ไม่มีถอยจอดอัตโนมัติ) / สั่งเปิดแอร์-ล็อกรถผ่าน Geely App"
    },
    reviewsAndAudit: {
      pros: [
        "วัสดุห้องโดยสาร งานประกอบ ความนุ่มสบายของเบาะ และความลื่นของจอ Flyme Auto โดดเด่นที่สุดในงบ 8 แสน",
        "อัตราเร่ง 0–100 ใน 6.9 วินาที แรงทันใจและได้ชาร์จไฟบ้าน AC 11 kW"
      ],
      consThai: [
        "ช่วงล่างเซ็ตมานิ่มมาก เวลาขับทางไกลเร็วๆ หรือขึ้นคอสะพานมีอาการโยนย้วย",
        "จำนวนศูนย์บริการต่างจังหวัดยังน้อย และล็อตแรกไม่มี Apple CarPlay/Android Auto มาให้จากโรงงาน (ต้องเข้าศูนย์อัปเดตซอฟต์แวร์)"
      ],
      consGlobalAndFixes: [
        "สื่อออสเตรเลีย (Drive / CarExpert) ชมความกว้างและวัสดุภายในมาก แต่ติเรื่องช่วงล่างนิ่มเกินไปและเสียงเตือน ADAS ที่ดังบ่อย"
      ]
    },
    images: {
      front: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/110/3678/geely-ex5-full-front-view-483593.jpg",
      rear: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/110/3678/geely-ex5-full-rear-view-839554.jpg",
      dashboard: "https://imgcdn.zigwheels.co.th/large/gallery/interior/110/3678/geely-ex5-dashboard-view-776526.jpg",
      rearSeats: "https://imgcdn.zigwheels.co.th/large/gallery/interior/110/3678/geely-ex5-dashboard-view-776526.jpg",
      trunkOpen: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/110/3678/geely-ex5-full-rear-view-839554.jpg"
    }
  },
  {
    id: "gac-aion-v",
    name: "GAC AION V (500 / 602 Luxury)",
    brand: "GAC AION",
    bodyType: "C-SUV",
    origin: "ประกอบไทย CKD (โรงงานระยอง)",
    tier: "Tier 1 (มีโรงงานประกอบในไทย ศูนย์ครอบคลุมหัวเมืองใหญ่)",
    trims: [
      { name: "AION V 500 Standard", listPrice: 839900, promoPrice: 739900, note: "ลดโปร 100,000 บ. เหลือ 739,900 บ. / แบต 64.5 kWh / 204 hp / ชาร์จ DC 150 kW" },
      { name: "AION V 602 Luxury", listPrice: 899900, promoPrice: 799900, note: "ลดโปร 100,000 บ. เหลือ 799,900 บ. / แบตใหญ่ 75.3 kWh / 224 hp / ชาร์จ DC 180 kW / ตู้เย็นอุ่น-แช่แข็ง / เบาะนวด 8 จุด" }
    ],
    dimensions: {
      w_l_h: "1,854 x 4,605 x 1,660 มม.",
      wheelbase: "2,775 มม. (พื้นที่วางขาเบาะหลังกว้างมาก)",
      groundClearance: "170 มม.",
      turningRadius: "5.5 ม.",
      seating: "5 ที่นั่ง (เบาะหน้าพับราบต่อกับเบาะหลังเป็นเตียงนอนได้ และพนักพิงหลังปรับเอนได้เยอะ)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 (พับราบเป็นพื้นเดียว) / พนักพิงหลังปรับเอนได้ถึง 137 องศา / มีโต๊ะพับหลังเบาะหน้า + ที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB หลัง",
      trunkCapacity: "427 ลิตร (แบ่งชั้นเก็บของได้) / พับเบาะได้ 987 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (Power Tailgate) / ฝากระโปรงหน้าโช้คไฮดรอลิก / มีตู้เย็นในคอนโซลกลาง 6.6 ลิตร (ทำความเย็น -15°C และอุ่น 50°C ได้จริง)"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด (Torsion Beam) / ดิสก์เบรก 4 ล้อ",
      powerTorque: "204 แรงม้า / 240 Nm (500) | 224 แรงม้า / 240 Nm (602 Luxury)",
      accelTopSpeed: "0–100 กม./ชม. ใน 7.9 วิ / ความเร็วสูงสุด 160 กม./ชม.",
      battery: "64.5 / 75.3 kWh (GAC Magazine Battery 2.0 LFP — ใหญ่ที่สุดในกลุ่ม SUV ต่ำล้าน)",
      realRange: "วิ่งจริง ~410–440 กม. (500 Standard) / ~470–510 กม. (602 Luxury)",
      charging: "DC สูงสุด 150 kW (500) / 180 kW (602 Luxury ชาร์จ 30–80% ใน 16 นาที) / AC 6.6 kW (1 เฟส) / V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 14.6 นิ้ว + เรือนไมล์ 8.88 นิ้ว / Wireless Apple CarPlay (อัปเดตซอฟต์แวร์แล้ว)",
      roofAndMirrors: "หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / รุ่น 602 Luxury ได้เบาะคู่หน้าไฟฟ้า + Memory + เป่าลม + อุ่น + นวด 8 จุด",
      chargingPorts: "แท่นชาร์จไร้สาย 50W + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 540° โปร่งแสงใต้ท้อง (ไม่มีถอยจอดอัตโนมัติ) / สั่งเปิดแอร์-เลื่อนเบาะผ่าน AION App"
    },
    reviewsAndAudit: {
      pros: [
        "ตัวจบสายวิ่งทางไกลในงบต่ำล้าน (โปร 7.99 แสน) ได้แบตใหญ่ 75.3 kWh วิ่งจริงเกือบ 500 กม. และชาร์จ DC 180 kW เต็มไวใน 16 นาที",
        "มีตู้เย็นคอมเพรสเซอร์ในรถ (-15°C ถึง 50°C) โต๊ะพับหลังเบาะ เบาะหลังเอนนอนได้เยอะ และเบาะนวดคู่หน้า"
      ],
      consThai: [
        "ช่วงล่างหลังเป็นคานบิด (Torsion Beam) ไม่ใช่อิสระ Multi-link ทำให้เวลาวิ่งผ่านถนนขรุขระหรือรอยต่อสะพานมีอาการสะเทือนตึงตังมากกว่า Atto 3 หรือ EX5",
        "แรงบิด 240 Nm และ Top Speed 160 กม./ชม. เน้นขับนุ่มนวลแบบรถครอบครัว ไม่จี๊ดจ๊าด"
      ],
      consGlobalAndFixes: [
        "รีวิวออสเตรเลีย (The Beep / Drive) ชมแบตเตอรี่ 75.3 kWh ตู้เย็น และความสบายเบาะหลังมาก แต่ติเรื่องช่วงล่างคานบิดเช่นเดียวกัน"
      ]
    },
    images: {
      front: "https://motorworldgroupsxm.com/wp-content/uploads/gac-aion-v-front.jpg",
      rear: "https://cdn.sanity.io/images/omajn8g5/production/3bbe81004f5a6cd6360a55def00fb220ccea885b-5717x3209.jpg?w=2048&auto=format",
      dashboard: "https://motorworldgroupsxm.com/wp-content/uploads/interior-dashboard-1400x933-1.png",
      rearSeats: "https://motorworldgroupsxm.com/wp-content/uploads/interior-dashboard-1400x933-1.png",
      trunkOpen: "https://cdn.sanity.io/images/omajn8g5/production/3bbe81004f5a6cd6360a55def00fb220ccea885b-5717x3209.jpg?w=2048&auto=format"
    }
  },
  {
    id: "gac-aion-y-plus",
    name: "GAC AION Y Plus (490 Premium)",
    brand: "GAC AION",
    bodyType: "Compact MPV / Crossover",
    origin: "ประกอบไทย CKD (โรงงานระยอง)",
    tier: "Tier 1 (มีโรงงานประกอบในไทย นิยมใช้เป็นรถครอบครัวและรถฟลีต)",
    trims: [
      { name: "AION Y Plus 410 / 490 Premium", listPrice: 829900, promoPrice: 749900, note: "โปร 749,900 บ. / แบต 63.2 kWh / มอเตอร์ 204 hp" }
    ],
    dimensions: {
      w_l_h: "1,870 x 4,535 x 1,650 มม.",
      wheelbase: "2,750 มม. (พื้นที่วางขาแถวหลังกว้างระดับรถตู้ MPV ประตูเปิดกว้างเกือบ 90 องศา)",
      groundClearance: "150 มม.",
      turningRadius: "5.4 ม.",
      seating: "5 ที่นั่ง (ถอดพนักพิงศีรษะเบาะหน้าแล้วพับราบต่อเบาะหลังเป็นเตียงนอน 1.8 เมตรได้)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้สบาย / มีช่องแอร์หลัง + ช่อง USB หลัง / ไม่มีที่วางแขนกลางหลัง",
      trunkCapacity: "405 ลิตร / พับเบาะได้ 1,200 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (490 Premium) / ฝากระโปรงหน้าไม้ค้ำ / ไม่มี Frunk"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด / ดิสก์เบรก 4 ล้อ",
      powerTorque: "204 แรงม้า / แรงบิด 225 Nm",
      accelTopSpeed: "0–100 กม./ชม. ใน 8.5 วิ / ความเร็วสูงสุด 150 กม./ชม.",
      battery: "63.2 kWh (GAC Magazine Battery LFP)",
      realRange: "วิ่งจริงในเมือง ~400–430 กม. / ทางไกล ~360–390 กม.",
      charging: "DC สูงสุด 80 kW (30–80% ใน 25 นาที) / AC 7 kW / รองรับ V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 14.6 นิ้ว + เรือนไมล์ 10.25 นิ้ว / Apple CarPlay (ต้องเช็กซอฟต์แวร์/กล่องแปลงในบางล็อต)",
      roofAndMirrors: "หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า (490 Premium) / กระจกมองข้างพับไฟฟ้า",
      seatsAndSteering: "พวงมาลัยปรับได้แค่ 2 ทิศทาง (ขึ้น-ลง ปรับเข้า-ออกไม่ได้) / เบาะคนขับไฟฟ้า 6 ทิศ (ไม่มีเบาะเป่าลม)",
      chargingPorts: "แท่นชาร์จไร้สาย (490 Premium) + USB-A หน้า 2 + ช่องเสียบกล้องที่กระจกมองหลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 360° (490 Premium, ไม่มีถอยจอดอัตโนมัติ) / สั่งเปิดแอร์ผ่าน AION App"
    },
    reviewsAndAudit: {
      pros: [
        "เบาะหลังกว้างและโปร่งที่สุดในงบ 7.5 แสน ผู้ใหญ่ตัวสูงนั่งไขว่ห้างได้สบาย ประตูหลังเปิดกว้างขึ้น-ลงง่ายมากสำหรับผู้สูงอายุ"
      ],
      consThai: [
        "ตัดปุ่มกดจริงเกือบทั้งหมด แม้แต่การปรับกระจกมองข้างและไฟหน้าต้องกดผ่านเมนูหน้าจอ ใช้งานขณะขับลำบาก",
        "ช่วงล่างนิ่มโยนที่ความเร็วสูง และเมื่อเทียบกับ AION V ที่ลดโปรลงมาเหลือ 7.39–7.99 แสน AION V ได้สเปคแบตและการชาร์จเหนือกว่าชัดเจน"
      ],
      consGlobalAndFixes: [
        "พวงมาลัยปรับเข้า-ออกไม่ได้ (ได้แค่ขึ้น-ลง) คนตัวสูงควรไปลองปรับท่านั่งจริงก่อนจอง"
      ]
    },
    images: {
      front: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/113/3705/aion-y-plus-full-front-view-406905.jpg",
      rear: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/113/3705/aion-y-plus-rear-angle-view-551426.jpg",
      dashboard: "https://www.autoapp.sg/wp-content/uploads/2024/04/ignition-labs-aion-y-plus-5.jpg",
      rearSeats: "https://www.autoapp.sg/wp-content/uploads/2024/04/ignition-labs-aion-y-plus-5.jpg",
      trunkOpen: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/113/3705/aion-y-plus-rear-angle-view-551426.jpg"
    }
  },
  {
    id: "leapmotor-c10",
    name: "Leapmotor C10",
    brand: "Leapmotor (Stellantis)",
    bodyType: "Mid-Size / D-SUV",
    origin: "นำเข้า (ทำตลาดโดยกลุ่มพระนครยนตรการ / Stellantis)",
    tier: "Tier 3 (ศูนย์บริการในไทยน้อยมาก เหมาะคนอยู่ กทม./ปริมณฑล)",
    trims: [
      { name: "Leapmotor C10 (รุ่นเดียวในไทย)", listPrice: 1098000, promoPrice: 898000, note: "ลดโปร 200,000 บ. เหลือ 898,000 บ. / ตัวถังใหญ่ระดับ D-SUV / แบต 69.9 kWh" }
    ],
    dimensions: {
      w_l_h: "1,900 x 4,739 x 1,680 มม. (ตัวถังใหญ่ระดับ D-SUV กว้างและยาวกว่า Atto 3 ชัดเจน)",
      wheelbase: "2,825 มม.",
      groundClearance: "190 มม. (ใต้ท้องสูง ลุยน้ำท่วมสบาย)",
      turningRadius: "5.5 ม.",
      seating: "5 ที่นั่ง (เบาะหน้าถอดพนักพิงศีรษะพับต่อเบาะหลังเป็นเตียงนอนได้)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB-A/C หลัง",
      trunkCapacity: "435 ลิตร / พับเบาะได้ 1,410 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (Power Tailgate) / ฝากระโปรงหน้าโช้คไฮดรอลิก / ไม่มี Frunk"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหลัง (RWD) / ช่วงล่างหลังอิสระ Multi-link (จูนโดยทีมวิศวกร Maserati/Stellantis) / ดิสก์เบรก 4 ล้อ",
      powerTorque: "218 แรงม้า / แรงบิด 320 Nm",
      accelTopSpeed: "0–100 กม./ชม. ใน 7.5 วิ / ความเร็วสูงสุด 170 กม./ชม.",
      battery: "69.9 kWh (LFP โครงสร้าง CTC 2.0)",
      realRange: "วิ่งจริงในเมือง ~410–440 กม. / ทางไกล ~370–400 กม.",
      charging: "DC สูงสุด 84 kW (30–80% ใน 30 นาที) / AC 6.6 kW / รองรับ V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 14.6 นิ้ว 2.5K (ชิป 8155) + เรือนไมล์ 10.25 นิ้ว / ไม่มี Apple CarPlay & Android Auto",
      roofAndMirrors: "หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / เบาะคู่หน้าปรับไฟฟ้า + Memory + เบาะเป่าลม + เบาะอุ่น",
      chargingPorts: "แท่นชาร์จไร้สาย 15W + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 360° (ไม่มีถอยจอดอัตโนมัติ) / สั่งเปิดแอร์-ปลดล็อกรถผ่าน Leapmotor App + NFC Card"
    },
    reviewsAndAudit: {
      pros: [
        "โปรลดเหลือ 8.98 แสนบาท ได้ตัวถังใหญ่ระดับ D-SUV (4.739 ม.) ขับหลัง และช่วงล่าง Multi-link ที่บาลานซ์ดีมากทั้งความนุ่มและการเกาะถนน",
        "วัสดุเบาะซิลิโคนนุ่มเป็นมิตรต่อเด็กเล็ก ได้เบาะเป่าลม+ม่านบังแดดหลังคาไฟฟ้าครบ"
      ],
      consThai: [
        "ไม่มี Apple CarPlay / Android Auto และตัดปุ่มกดจริงทิ้งเกือบหมด ต้องพึ่งระบบนำทางและเมนูในจอติดรถล้วนๆ",
        "ชาร์จ DC สูงสุดแค่ 84 kW ถือว่าช้าเมื่อเทียบกับขนาดแบต 69.9 kWh และศูนย์บริการในไทยยังมีน้อยมาก"
      ],
      consGlobalAndFixes: [
        "รีวิวอังกฤษ (What Car? / RACV) ชมช่วงล่างและการเก็บเสียงมาก แต่ติเรื่องระบบเตือนความเร็วและดึงเลนที่ดังน่ารำคาญ"
      ]
    },
    images: {
      front: "https://images.carexpert.com.au/resize/960/-/cms/v1/media/leapmotor-c10-facelift-2.jpg",
      rear: "https://www.racv.com.au/royalauto/car-reviews/leapmotor/2025-leapmotor-c10-review/_jcr_content/root/container/articlepagecontent/content/image_copy.coreimg.jpeg/1742868723846/leapmotor-c10-electric-suv-rear-1200x675.jpeg",
      dashboard: "https://media.whatcar.com/sites/default/files/styles/webp/public/image/leapmotor-c10-dashboard.jpg.webp?itok=6_evL1nt",
      rearSeats: "https://media.whatcar.com/sites/default/files/styles/webp/public/image/leapmotor-c10-dashboard.jpg.webp?itok=6_evL1nt",
      trunkOpen: "https://www.racv.com.au/royalauto/car-reviews/leapmotor/2025-leapmotor-c10-review/_jcr_content/root/container/articlepagecontent/content/image_copy.coreimg.jpeg/1742868723846/leapmotor-c10-electric-suv-rear-1200x675.jpeg"
    }
  },
  {
    id: "jaecoo-6-ev",
    name: "JAECOO 6 EV (2WD / 4WD)",
    brand: "OMODA & JAECOO (Chery)",
    bodyType: "Boxy Off-Road SUV",
    origin: "นำเข้า CBU (เครือ Chery Thailand)",
    tier: "Tier 2 (ดีไซน์โดดเด่นในไทย ศูนย์บริการกำลังขยายตัว)",
    trims: [
      { name: "JAECOO 6 Long Range 2WD", listPrice: 899000, promoPrice: 799000, note: "โปร Motor Expo 799,000 บ. / ขับหลัง RWD 184 hp / แบต 65.69 kWh / ตัวถังอะลูมิเนียม" },
      { name: "JAECOO 6 Long Range 4WD", listPrice: 1149000, promoPrice: 999000, note: "โปรแตะเพดาน 999,000 บ. / ขับเคลื่อน 4 ล้อ AWD 279 hp (0–100 ใน 6.5 วิ) / แบต 69.77 kWh / เครื่องเสียง Infinity" }
    ],
    dimensions: {
      w_l_h: "1,910 x 4,406 x 1,715 มม. (ตัวถังกว้าง 1.91 ม. ทรงกล่องสไตล์ Land Rover Defender)",
      wheelbase: "2,715 มม.",
      groundClearance: "170–195 มม. (ลุยน้ำลึกได้ 600 มม.)",
      turningRadius: "5.5 ม.",
      seating: "5 ที่นั่ง (เหนือศีรษะโปร่งมาก พื้นเรียบ)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB-A/C หลัง",
      trunkCapacity: "450 ลิตร (ประตูท้ายเปิดออกด้านข้าง พร้อมกล่องเก็บของอเนกประสงค์ติดฝาท้าย) / พับเบาะได้ 1,238 ลิตร",
      tailgateAndHood: "ประตูท้ายเปิดข้างพร้อมระบบดูดไฟฟ้า / ฝากระโปรงหน้าโช้คไฮดรอลิก / ไม่มี Frunk"
    },
    powerAndBattery: {
      drivetrain: "ขับหลัง (RWD 184 hp) หรือ ขับเคลื่อน 4 ล้อ (AWD 279 hp) / ช่วงล่างหลังอิสระ H-Arm Multi-link / ดิสก์เบรก 4 ล้อ",
      powerTorque: "184 แรงม้า / 220 Nm (2WD) | 279 แรงม้า / 385 Nm (4WD)",
      accelTopSpeed: "0–100 กม./ชม. ใน 10.5 วิ (2WD) / 6.5 วิ (4WD) | Top Speed 150 กม./ชม.",
      battery: "65.69 / 69.77 kWh (CATL LFP โครงสร้างตัวถังอะลูมิเนียม)",
      realRange: "วิ่งจริง ~330–360 กม. (2WD) / ~310–350 กม. (4WD) *(ทรงกล่องต้านลมเมื่อขับเร็ว)*",
      charging: "DC สูงสุด 80 kW (30–80% ใน 30 นาที) / AC 6.6 kW / รองรับ V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 15.6 นิ้ว (ชิป Snapdragon 8155) + เรือนไมล์ 9.2 นิ้ว / Wireless Apple CarPlay & Android Auto",
      roofAndMirrors: "หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / รุ่น 4WD ได้เบาะคู่หน้าไฟฟ้า + Memory + เป่าลม + เบาะนวดคู่หน้า",
      chargingPorts: "แท่นชาร์จไร้สาย 50W + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 540° โปร่งแสงใต้ท้อง (ไม่มีถอยจอดอัตโนมัติ) / สั่งเปิดแอร์-ล็อกรถผ่านแอป OMODA & JAECOO"
    },
    reviewsAndAudit: {
      pros: [
        "ตัวถังอะลูมิเนียมปลอดสนิม ดีไซน์ทรงกล่องหล่อและแต่งขึ้นมาก ใต้ท้องสูงลุยน้ำท่วมหรือทางลูกรังได้ดีกว่ารถเก๋งยกสูงทั่วไป",
        "รุ่น 2WD ลดโปรเหลือ 7.99 แสน และรุ่น 4WD ลดแตะ 9.99 แสน คุ้มค่ามากสำหรับสายลุย"
      ],
      consThai: [
        "ทรงกล่องต้านลม กินไฟค่อนข้างหนักเมื่อขับทางไกลเกิน 110 กม./ชม. และ Top Speed ล็อกไว้ที่ 150 กม./ชม.",
        "ชาร์จ DC สูงสุดแค่ 80 kW และประตูท้ายแบบเปิดข้างต้องเผื่อพื้นที่ด้านหลังเวลาจอดชิดกำแพงหรือคันหลัง"
      ],
      consGlobalAndFixes: [
        "รุ่น 2WD (184 แรงม้า) แบกน้ำหนักตัวถังเยอะทำให้อัตราเร่ง 0–100 อยู่ที่ 10.5 วินาที เน้นขับเรื่อยๆ หากชอบแรงต้องขยับไปรุ่น 4WD (6.5 วิ)"
      ]
    },
    images: {
      front: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/116/3843/jaecoo-6-ev-front-angle-low-view-216248.jpg?tr=w-510,h-340",
      rear: "https://img.icarcdn.com/autospinn/body/000000269407_b20d06eb_865b_4ec1_bbf2_a3d11b01f9af.JPG",
      dashboard: "https://imgcdn.zigwheels.co.th/large/gallery/interior/116/3843/jaecoo-6-ev-dashboard-view-674713.jpg",
      rearSeats: "https://imgcdn.zigwheels.co.th/large/gallery/interior/116/3843/jaecoo-6-ev-dashboard-view-674713.jpg",
      trunkOpen: "https://img.icarcdn.com/autospinn/body/000000269407_b20d06eb_865b_4ec1_bbf2_a3d11b01f9af.JPG"
    }
  },
  {
    id: "byd-seal-6-ev",
    name: "BYD Seal 6 EV",
    brand: "BYD",
    bodyType: "Compact / Mid-Size Sedan",
    origin: "ประกอบไทย / นำเข้า (ทำตลาดโดย Rever Automotive)",
    tier: "Tier 1 (ศูนย์ BYD ครอบคลุมทั่วประเทศ)",
    trims: [
      { name: "Seal 6 Standard (46.08 kWh)", listPrice: 799000, promoPrice: 699900, note: "โปร Motor Expo 699,900 บ. / ขับหลัง 129 hp / แบต 46.08 kWh / DC 80 kW / หลังคาทึบ" },
      { name: "Seal 6 Dynamic (56.64 kWh)", listPrice: 899900, promoPrice: 799900, note: "โปร 799,900 บ. / ขับหลัง 129 hp / แบตใหญ่ 56.64 kWh / DC 100 kW / กล้อง 360°" },
      { name: "Seal 6 Premium (56.64 kWh)", listPrice: 949900, promoPrice: 849900, note: "โปร 849,900 บ. / มอเตอร์แรง 218 hp / แบต 56.64 kWh / DC 100 kW / หลังคากระจก+ม่านไฟฟ้า / เบาะเป่าลม / ฝาท้ายไฟฟ้า" }
    ],
    dimensions: {
      w_l_h: "1,860 x 4,720 x 1,495 มม. (ซีดานตัวถังยาว 4.72 ม. ใหญ่กว่า Civic / Altis)",
      wheelbase: "2,820 มม. (พื้นที่วางขาเบาะหลังกว้างมาก)",
      groundClearance: "165 มม. (ใต้ท้องสูงกว่า BYD Seal รุ่นพี่ที่เตี้ย 120 มม. ขับขึ้นลูกระนาดในไทยสบายกว่ามาก)",
      turningRadius: "5.4 ม.",
      seating: "5 ที่นั่ง (ทรงซีดาน 4 ประตู)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB-A/C หลัง",
      trunkCapacity: "460 ลิตร (ฝาท้ายแบบซีดานลึก) + มี Frunk หน้า 65 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (Premium) / ฝากระโปรงหน้าโช้คไฮดรอลิก + Frunk 65 ลิตร"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหลัง (RWD) / ช่วงล่างหลังอิสระ Multi-link / ดิสก์เบรก 4 ล้อ",
      powerTorque: "129 แรงม้า / 220 Nm (Std/Dyn) | 218 แรงม้า / 330 Nm (Premium)",
      accelTopSpeed: "0–100 กม./ชม. ใน 10.9 วิ (Std/Dyn) / 7.5 วิ (Premium) | Top Speed 160–180 กม./ชม.",
      battery: "46.08 kWh (Std) / 56.64 kWh (Dyn/Prem · BYD Blade Battery LFP)",
      realRange: "วิ่งจริง ~310–330 กม. (Std) / ~370–400 กม. (Dyn/Prem 56.64 kWh)",
      charging: "DC สูงสุด 80 kW (Std) / 100 kW (Dyn/Prem ชาร์จ 30–80% ใน 28–30 นาที) / AC 7 kW / รองรับ V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 12.8 นิ้ว หมุนได้ + เรือนไมล์ดิจิทัล / Wireless CarPlay & Android Auto",
      roofAndMirrors: "หลังคาทึบ (Std/Dyn) หรือ หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า (เฉพาะ Premium) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / เบาะคู่หน้าปรับไฟฟ้า + เบาะเป่าลมคู่หน้า (Premium)",
      chargingPorts: "แท่นชาร์จไร้สาย 15W (Premium) + USB-A / USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "กล้อง 360° (Dyn/Prem, ไม่มีถอยจอดอัตโนมัติ) / BYD Digital Key + NFC Card + สั่งเปิดแอร์ผ่าน BYD App"
    },
    reviewsAndAudit: {
      pros: [
        "ตอบโจทย์คนอยากได้รถเก๋งซีดานขับหลังช่วงล่าง Multi-link ของ BYD ในงบต่ำล้าน (หลัง Seal รุ่นพี่ราคาขยับเกิน 1.3 ล้าน)",
        "ความสูงใต้ท้องรถ 165 มม. ไม่ขูดลูกระนาดง่ายเหมือน BYD Seal รุ่นแรก และมี Frunk หน้า 65 ลิตร"
      ],
      consThai: [
        "รุ่นเริ่มต้น 129 แรงม้า แบกตัวถังยาว 4.72 เมตรทำให้อัตราเร่งอืด (0–100 10.9 วิ) แนะนำให้ซื้อรุ่น Premium (218 hp) เท่านั้น",
        "ความจุแบตเตอรี่สูงสุด 56.64 kWh เล็กกว่าซีดานคู่แข่งอย่าง XPENG L03 (71.2 kWh)"
      ],
      consGlobalAndFixes: [
        "เป็นรถที่พัฒนาขึ้นเพื่อเน้นความคุ้มค่าและใช้งานในชีวิตประจำวันง่ายกว่า Seal ตัวท็อป"
      ]
    },
    images: {
      front: "https://www.checkraka.com/uploaded/img/content/143432/BYD_SEAL_06_GT%205.jpg.webp",
      rear: "https://images.carexpert.com.au/resize/960/-/cms/v1/media/2024-08-2025-byd-seal-06-gt-1.jpg",
      dashboard: "https://autotrader.co.nz/wp-content/uploads/2024/08/BYD-Seal-06-GT-interior-overview_kz4csc.webp",
      rearSeats: "https://autotrader.co.nz/wp-content/uploads/2024/08/BYD-Seal-06-GT-interior-overview_kz4csc.webp",
      trunkOpen: "https://images.carexpert.com.au/resize/960/-/cms/v1/media/2024-08-2025-byd-seal-06-gt-1.jpg"
    }
  },
  {
    id: "xpeng-l03",
    name: "XPENG L03 (Standard / LR PLUS)",
    brand: "XPENG",
    bodyType: "SUV Coupe / Fastback",
    origin: "นำเข้า CBU (ทำตลาดโดยกลุ่ม MGC-Asia / Neo Mobility)",
    tier: "Tier 2 (เครือ MGC-Asia ทุนหนา ศูนย์บริการ ~20–30 แห่งในหัวเมือง)",
    trims: [
      { name: "XPENG L03 Standard Range", listPrice: 899000, promoPrice: 899000, note: "แบต 58.3 kWh / ชาร์จ DC 193 kW / ขับหลัง 222 hp / ระบบถอยจอดอัตโนมัติ APA+RPA ครบ" },
      { name: "XPENG L03 Long Range PLUS", listPrice: 989000, promoPrice: 989000, note: "แบตใหญ่ 71.2 kWh / ชาร์จ DC แรงถึง 236 kW (10–80% ใน 20 นาที) / มอเตอร์ 249 hp (0–100 6.6 วิ)" }
    ],
    dimensions: {
      w_l_h: "1,920 x 4,650 x 1,600 มม. (ตัวถังกว้างที่สุดในกลุ่ม 1.92 ม.)",
      wheelbase: "2,850 มม.",
      groundClearance: "160 มม.",
      turningRadius: "5.4 ม.",
      seating: "5 ที่นั่ง (ทรง Fastback SUV Coupe ประตูท้ายเปิดยกทั้งบานแบบ Liftback)"
    },
    rearAndCargo: {
      rearSeats: "พับพนักพิงหลังแยก 60:40 (พับราบเรียบ ขนของชิ้นยาวง่ายมากเพราะฝาท้ายเปิดกว้างทั้งบาน) / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB-C หลัง",
      trunkCapacity: "539 ลิตร (ใหญ่จุใจ) / พับเบาะได้ 1,640 ลิตร + มี Frunk หน้าใหญ่ถึง 102 ลิตร",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (Power Liftback) / ฝากระโปรงหน้าโช้คไฮดรอลิก + Frunk 102 ลิตร"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหลัง (RWD) / ช่วงล่างหน้าปีกนกคู่ Double Wishbone + หลัง Multi-link / ดิสก์เบรก 4 ล้อ",
      powerTorque: "222 แรงม้า (Std) / 249 แรงม้า (LR PLUS) / แรงบิด 280 Nm",
      accelTopSpeed: "0–100 กม./ชม. ใน 7.5 วิ (Std) / 6.6 วิ (LR PLUS) | Top Speed 180 กม./ชม.",
      battery: "58.3 / 71.2 kWh (LFP 3C Ultra-Fast Charging)",
      realRange: "วิ่งจริง ~390–420 กม. (Std) / ~460–500 กม. (LR PLUS)",
      charging: "DC สูงสุด 193 / 236 kW (10–80% ใน 20 นาที — ชาร์จเร็วที่สุดในงบไม่เกิน 1 ล้านบาท) / AC 6.6–11 kW / V2L 3.3 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 15.6 นิ้ว (ระบบ XOS ลื่นและฉลาดที่สุดในตลาด) + เรือนไมล์ 8.88 นิ้ว + HUD 26.8 นิ้ว / Wireless CarPlay & Android Auto",
      roofAndMirrors: "หลังคากระจก Panoramic กันความร้อนสูง (ไม่มีม่านบังแดดไฟฟ้า ต้องติดฟิล์มหรือม่านเสริม) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / เบาะคู่หน้าไฟฟ้า + Memory + เบาะเป่าลม + เบาะอุ่น + เบาะนวดพนักพิง",
      chargingPorts: "แท่นชาร์จไร้สาย 50W + USB-C หน้า-หลัง + ช่อง 12V",
      cameraAndApp: "มีระบบถอยจอดอัตโนมัติเต็มรูปแบบ (APA) + สั่งจอดจากนอกรถผ่านมือถือ (RPA) + ถอยย้อนเส้นทาง + กล้อง 360° + กล้องบันทึกภาพโรงงาน / สั่งงานผ่าน XPENG App"
    },
    reviewsAndAudit: {
      pros: [
        "เทคโนโลยีล้ำที่สุดในงบไม่เกิน 1 ล้านบาท ทั้งชาร์จ DC 236 kW ช่วงล่างหน้าปีกนกคู่ ซอฟต์แวร์ XOS และระบบถอยจอดอัตโนมัติ APA+RPA ครบทุกฟังก์ชัน",
        "ฝาท้ายเปิดแบบ Liftback จุ 539 ลิตร + Frunk 102 ลิตร ใช้งานอเนกประสงค์มาก"
      ],
      consThai: [
        "ศูนย์บริการทั่วประเทศยังมีราว 20–30 แห่ง (น้อยกว่า BYD/MG มาก) หากอยู่ต่างจังหวัดไกลหัวเมืองต้องเช็กศูนย์ใกล้บ้านก่อน",
        "หลังคากระจกไม่มีม่านบังแดดไฟฟ้ามาให้จากโรงงาน ช่วงบ่ายแดดจัดในไทยอาจรู้สึกอุ่นศีรษะ แนะนำติดฟิล์มกันร้อนเพิ่ม"
      ],
      consGlobalAndFixes: [
        "ได้รับเสียงชื่นชมสูงมากเรื่องความเสถียรของซอฟต์แวร์และความแม่นยำของระบบช่วยจอดอัตโนมัติเมื่อเทียบกับคู่แข่งจีนทุกค่าย"
      ]
    },
    images: {
      front: "https://www.gneenev.com/d/files/1_3(29).jpg",
      rear: "https://image.made-in-china.com/2f0j00etvMJBpqfVcz/Xpeng-Mona-M03-Sport-Extreme-Krypton-100kwh-Electric-Car-New-Energy-Vehicles.webp",
      dashboard: "https://guangcaiauto.com/wp-content/uploads/2024/09/Xpeng-MONA-M03-2024-interior-1.webp",
      rearSeats: "https://guangcaiauto.com/wp-content/uploads/2024/09/Xpeng-MONA-M03-2024-interior-1.webp",
      trunkOpen: "https://image.made-in-china.com/2f0j00etvMJBpqfVcz/Xpeng-Mona-M03-Sport-Extreme-Krypton-100kwh-Electric-Car-New-Energy-Vehicles.webp"
    }
  },
  {
    id: "byd-m6",
    name: "BYD M6 (6 / 7 ที่นั่ง MPV)",
    brand: "BYD",
    bodyType: "MPV 6–7 ที่นั่ง",
    origin: "นำเข้า (ทำตลาดโดย Rever Automotive)",
    tier: "Tier 1 (ศูนย์ BYD ครอบคลุมทั่วประเทศ)",
    trims: [
      { name: "M6 Dynamic (55.4 kWh)", listPrice: 909900, promoPrice: 769900, note: "โปร Motor Expo 769,900 บ. / DC 85 kW / เลือกได้ทั้ง 6 หรือ 7 ที่นั่ง / หลังคาทึบ" },
      { name: "M6 Extended (71.8 kWh)", listPrice: 1009900, promoPrice: 849900, note: "โปร 849,900 บ. / แบตใหญ่ 71.8 kWh / DC 115 kW / เบาะเป่าลม+หลังคากระจก+ม่านไฟฟ้า+ฝาท้ายไฟฟ้า" }
    ],
    dimensions: {
      w_l_h: "1,810 x 4,710 x 1,690 มม. (ตัวถังไม่กว้างเทอะทะ ขับในซอยง่ายกว่า SUV ใหญ่)",
      wheelbase: "2,800 มม.",
      groundClearance: "170 มม.",
      turningRadius: "5.6 ม.",
      seating: "6 ที่นั่ง (2-2-2 แถวกลางแยกอิสระเดินทะลุได้) หรือ 7 ที่นั่ง (2-3-2)"
    },
    rearAndCargo: {
      rearSeats: "แถว 2 เลื่อนหน้า-หลังและปรับเอนได้ / แถว 3 พับพนักพิงแยก 50:50 ได้ราบเรียบ / มีช่องแอร์เพดานครบทั้งแถว 2 และแถว 3 + ช่อง USB ครบทุกแถว",
      trunkCapacity: "180 ลิตร (เมื่อกางเบาะครบ 3 แถว) / 580 ลิตร (เมื่อพับเบาะแถว 3)",
      tailgateAndHood: "ฝาท้ายไฟฟ้า (Extended) / ฝากระโปรงหน้าโช้คไฮดรอลิก / ไม่มี Frunk"
    },
    powerAndBattery: {
      drivetrain: "ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังอิสระ Multi-link / ดิสก์เบรก 4 ล้อ",
      powerTorque: "163 แรงม้า (Dyn) / 204 แรงม้า (Ext) / แรงบิด 310 Nm",
      accelTopSpeed: "0–100 กม./ชม. ใน 10.1 วิ (Dyn) / 8.6 วิ (Ext) | Top Speed 160 กม./ชม.",
      battery: "55.4 / 71.8 kWh (BYD Blade Battery LFP)",
      realRange: "วิ่งจริง ~330–360 กม. (Dynamic) / ~410–440 กม. (Extended)",
      charging: "DC สูงสุด 85 kW (Dynamic) / 115 kW (Extended ชาร์จ 30–80% ใน 28 นาที) / AC 7 kW / รองรับ V2L 2.2 kW"
    },
    cabinAndTech: {
      screens: "จอกลาง 12.8 นิ้ว หมุนได้ + เรือนไมล์ 5 นิ้ว / Apple CarPlay & Android Auto",
      roofAndMirrors: "หลังคาทึบ (Dynamic) หรือ หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า (เฉพาะ Extended) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / รุ่น Extended ได้เบาะคู่หน้าไฟฟ้า + เบาะเป่าลมคู่หน้า",
      chargingPorts: "แท่นชาร์จไร้สาย 15W (Extended) + USB-A / USB-C ครบทั้ง 3 แถว + ช่อง 12V",
      cameraAndApp: "กล้อง 360° (Extended, ไม่มีถอยจอดอัตโนมัติ) / BYD Digital Key + NFC Card + สั่งเปิดแอร์ผ่าน BYD App"
    },
    reviewsAndAudit: {
      pros: [
        "รถครอบครัว 6–7 ที่นั่งไฟฟ้าที่คุ้มค่าและไว้ใจได้ที่สุดในงบไม่เกิน 1 ล้านบาท แอร์เย็นทั่วถึงทุกแถวและมีปุ่มกดจริงใช้งานง่าย",
        "รุ่น Extended (โปร 8.49 แสน) ได้แบตใหญ่ 71.8 kWh ชาร์จ DC 115 kW เดินทางไกลต่างจังหวัดทั้งครอบครัวได้จริง"
      ],
      consThai: [
        "เบาะแถวที่ 3 พื้นรถค่อนข้างสูง ทำให้ผู้ใหญ่ตัวสูงนั่งทางไกลแล้วชันเข่าเมื่อย (เหมาะกับเด็กหรือผู้ใหญ่สูงไม่เกิน 165 ซม.)",
        "หากกางเบาะนั่งครบ 3 แถว พื้นที่เก็บสัมภาระด้านหลังเหลือแค่ 180 ลิตร (วางกระเป๋าเดินทางใบใหญ่ไม่ได้ ต้องติดกล่องบนหลังคาเพิ่ม)"
      ],
      consGlobalAndFixes: [
        "ภายในและคอนโซลหน้าพัฒนามาจากพื้นฐานรุ่น e6 ทำให้ดีไซน์ดูเรียบง่ายแบบรถใช้งานจริง ไม่ล้ำสมัยเท่า Seal หรือ Atto 3"
      ]
    },
    images: {
      front: "https://imgcdn.zigwheels.co.th/large/gallery/exterior/107/3600/byd-m6-front-angle-low-view-219288.jpg",
      rear: "https://motoreast.sg/wp-content/uploads/2024/09/BYD-M6-Back-Angle-View.webp",
      dashboard: "https://motoreast.sg/wp-content/uploads/2024/10/BYD-Mr-free-insurance.webp",
      rearSeats: "https://motoreast.sg/wp-content/uploads/2024/10/BYD-Mr-free-insurance.webp",
      trunkOpen: "https://motoreast.sg/wp-content/uploads/2024/09/BYD-M6-Back-Angle-View.webp"
    }
  },
  {
    id: "geely-riddara-rd6",
    name: "Geely Riddara RD6 (MY2026)",
    brand: "Geely (Riddara)",
    bodyType: "กระบะไฟฟ้า 4 ประตู (Pickup)",
    origin: "นำเข้า (เครือ Geely Holding Group)",
    tier: "Tier 2 (เครือ Geely ทุนหนา ศูนย์บริการกำลังขยายตัว)",
    trims: [
      { name: "RD6 2WD 73.9 kWh", listPrice: 899000, promoPrice: 899000, note: "ขับหลัง RWD 272 hp / แบต 73.9 kWh / ช่วงล่างอิสระ 4 ล้อ" },
      { name: "RD6 4WD 73.9 kWh", listPrice: 999000, promoPrice: 999000, note: "โปรแตะล้าน 999,000 บ. / ขับเคลื่อน 4 ล้อ 428 hp (0–100 ใน 4.5 วิ) / ลุยน้ำ 815 มม." }
    ],
    dimensions: {
      w_l_h: "1,900 x 5,260 x 1,865 มม. (ไซซ์กระบะ 4 ประตูเต็มตัว)",
      wheelbase: "3,120 มม.",
      groundClearance: "225 มม. (ลุยน้ำได้ลึกถึง 815 มม.)",
      turningRadius: "6.1 ม. (ตัวถังยาว 5.26 ม. ต้องเผื่อวงเลี้ยวในที่แคบ)",
      seating: "5 ที่นั่ง (ห้องโดยสารนั่งสบายเหมือนรถเก๋ง SUV)"
    },
    rearAndCargo: {
      rearSeats: "เบาะนั่งแถวหลังพับยกเบาะรองนั่งขึ้นเก็บของใต้เบาะได้ / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB หลัง",
      trunkCapacity: "กระบะท้ายขนาด 1,525 x 1,450 x 540 มม. (บรรทุกได้ 755–1,030 กก.) + มี Frunk หน้า 70 ลิตร",
      tailgateAndHood: "ฝาท้ายกระบะเปิด-ปิดผ่อนแรง / ฝากระโปรงหน้าโช้คไฮดรอลิก + Frunk 70 ลิตร"
    },
    powerAndBattery: {
      drivetrain: "ขับหลัง (RWD 272 hp) หรือ ขับเคลื่อน 4 ล้อ (4WD 428 hp) / ช่วงล่างอิสระ 4 ล้อ (หน้า MacPherson / หลัง Multi-link ไม่ใช้แหนบ)",
      powerTorque: "272 แรงม้า / 384 Nm (2WD) | 428 แรงม้า / 595 Nm (4WD)",
      accelTopSpeed: "0–100 กม./ชม. ใน 7.3 วิ (2WD) / 4.5 วิ (4WD) | Top Speed 185–190 กม./ชม.",
      battery: "73.9 kWh (LFP)",
      realRange: "วิ่งจริง ~360–400 กม. (2WD) / ~340–380 กม. (4WD)",
      charging: "DC สูงสุด 110 kW (30–80% ใน 30 นาที) / AC 6.6–11 kW / จ่ายไฟ V2L แรงถึง 6 kW พร้อมปลั๊กไฟบ้าน 220V ท้ายกระบะ"
    },
    cabinAndTech: {
      screens: "จอกลาง 14.6 นิ้ว + เรือนไมล์ 10.2 นิ้ว / Apple CarPlay & CarbitLink",
      roofAndMirrors: "หลังคาทึบ (รุ่น 4WD มีซันรูฟในบางสเปค) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ",
      seatsAndSteering: "พวงมาลัยปรับ 4 ทิศทาง / เบาะคู่หน้าปรับไฟฟ้า + เบาะเป่าลมคู่หน้า (รุ่นบน)",
      chargingPorts: "แท่นชาร์จไร้สาย 50W + USB-A / USB-C หน้า-หลัง + แผงปลั๊กไฟบ้าน 220V / 12V ท้ายกระบะ",
      cameraAndApp: "กล้อง 540° โปร่งแสงใต้ท้อง (ไม่มีถอยจอดอัตโนมัติ) / สั่งเปิดแอร์-ล็อกรถผ่าน Riddara App"
    },
    reviewsAndAudit: {
      pros: [
        "นุ่มนวลและขับดีเหมือนรถ SUV เพราะใช้ช่วงล่างอิสระ Multi-link ไม่ดีดเด้งแบบกระบะแหนบ และแรงสุดในกลุ่มต่ำล้าน (0–100 ใน 4.5 วิ ในรุ่น 4WD)",
        "มีปลั๊กไฟบ้าน 220V จ่ายไฟ 6 kW ที่ท้ายกระบะ เหมาะกับสายแคมป์ปิ้ง ธุรกิจ Food Truck หรือทีมงานออกกองถ่าย"
      ],
      consThai: [
        "โครงสร้างเป็นแบบ Unibody (ตัวถังชิ้นเดียวเหมือน SUV) ไม่ใช่แชสซีส์แยกแบบ Hilux/D-Max ไม่เหมาะนำไปบรรทุกของหนักเกินพิกัดหรือลุยออฟโรดหนักเป็นประจำ",
        "ตัวรถยาว 5.26 ม. วงเลี้ยวกว้าง 6.1 ม. หาที่จอดในห้างเมืองไทยยากกว่ารถ SUV และศูนย์บริการเพิ่งเริ่มขยาย"
      ],
      consGlobalAndFixes: [
        "อัปเดตปี 2026: รุ่น MY2026 อัปเกรดขนาดแบตเริ่มต้นเป็น 73.9 kWh และปรับราคาลงมาสู้ตลาดกระบะในไทยอย่างดุเดือด"
      ]
    },
    images: {
      front: "https://www.thaiautonews.net/wp-content/uploads/2024/10/Riddara-civer-1.jpg",
      rear: "https://topelectricsuv.com/wp-content/uploads/2025/03/RD6-Electric-Pickup-Truck-rear-three-quarter-angle.jpg",
      dashboard: "https://www.riddara.com/-/media/project/riddara/images/product/s12_pic1.png?h=476&w=1206&hash=B8BCACEF9F18620EC5943B94DC14411B",
      rearSeats: "https://www.riddara.com/-/media/project/riddara/images/product/s12_pic1.png?h=476&w=1206&hash=B8BCACEF9F18620EC5943B94DC14411B",
      trunkOpen: "https://topelectricsuv.com/wp-content/uploads/2025/03/RD6-Electric-Pickup-Truck-rear-three-quarter-angle.jpg"
    }
  }
];

export function getEVComputedMeta(car: EVModel): EVComputedMeta {
  const promoPrices = car.trims.map((t) => t.promoPrice);
  const listPrices = car.trims.map((t) => t.listPrice);
  const minPromoPrice = Math.min(...promoPrices);
  const maxPromoPrice = Math.max(...promoPrices);
  const minListPrice = Math.min(...listPrices);
  const maxDiscount = Math.max(...car.trims.map((t) => Math.max(0, t.listPrice - t.promoPrice)));

  const dcPart = car.powerAndBattery.charging.split("/ AC")[0] || car.powerAndBattery.charging;
  const noDcSupport = /ไม่รองรับ\s*DC/i.test(dcPart);
  const dcNums = noDcSupport
    ? []
    : [...dcPart.matchAll(/(\d+(?:\.\d+)?)\s*kW/gi)].map((m) => parseFloat(m[1]));
  const slashMatch = noDcSupport
    ? null
    : dcPart.match(/DC[^/(]*?(\d+(?:\.\d+)?)\s*(?:\/|–|-)\s*(\d+(?:\.\d+)?)\s*kW/i);
  if (slashMatch) {
    dcNums.push(parseFloat(slashMatch[1]), parseFloat(slashMatch[2]));
  }
  const maxDcKw = dcNums.length ? Math.max(...dcNums) : 0;

  const rangeWithoutNedc = car.powerAndBattery.realRange
    .replace(/\*?\s*\(?\s*NEDC[^)]*\)?/gi, "")
    .replace(/NEDC\s*~?\d+(?:\s*[–-]\s*\d+)?\s*กม\.?/gi, "");
  const rangeMatches = [...rangeWithoutNedc.matchAll(/(\d{3})(?:\s*[–-]\s*(\d{3}))?\s*กม\.(?!\s*\/ชม)/g)];
  const rangeNums = rangeMatches.flatMap((m) =>
    [m[1], m[2]].filter(Boolean).map((n) => parseInt(n, 10))
  );
  const maxRealRangeKm = rangeNums.length ? Math.max(...rangeNums) : 0;

  const hpNums = [...car.powerAndBattery.powerTorque.matchAll(/(\d+)\s*(?:แรงม้า|hp)/gi)].map((m) => parseInt(m[1], 10));
  const maxHorsepower = hpNums.length ? Math.max(...hpNums) : 0;

  const isCKD = /ประกอบไทย|CKD/i.test(car.origin);
  const isCBU = !isCKD || /นำเข้า/i.test(car.origin);
  const originLabel = /ประกอบไทย CKD/i.test(car.origin)
    ? "ประกอบไทย CKD"
    : /ประกอบไทย/i.test(car.origin)
      ? "ประกอบไทย / นำเข้า"
      : "นำเข้า CBU";

  let tierLevel: TierLevel = "Tier 2";
  if (/Tier 1/i.test(car.tier)) tierLevel = "Tier 1";
  else if (/Tier 2/i.test(car.tier)) tierLevel = "Tier 2";
  else if (/Tier 3/i.test(car.tier)) tierLevel = "Tier 3";
  else if (/High Risk/i.test(car.tier)) tierLevel = "High Risk";

  const isRWD = /ขับเคลื่อนล้อหลัง|ขับหลัง|RWD/i.test(car.powerAndBattery.drivetrain);
  const isAWD = /(?:ขับเคลื่อน|ขับ)\s*4\s*ล้อ|AWD|4WD/i.test(car.powerAndBattery.drivetrain);

  const ventText = car.cabinAndTech.seatsAndSteering + " " + car.trims.map((t) => t.note).join(" ");
  const hasVentilatedSeats =
    /เป่าลม|Ventilated/i.test(ventText) &&
    !(/ไม่มีเบาะเป่าลม/.test(ventText) && !/ได้เบาะ.*เป่าลม|เบาะเป่าลมคู่หน้า|เบาะนวด\/เป่าลม/.test(ventText));

  const rawParkText = car.cabinAndTech.cameraAndApp + " " + car.trims.map((t) => t.note).join(" ");
  const cleanParkText = rawParkText.replace(/(?:ไม่มี|ไม่ได้)[^/.·|]*?(?:ถอยจอดอัตโนมัติ|ช่วยจอด|Auto Park)/gi, "");
  const hasAutoPark =
    /ถอยจอดอัตโนมัติ|ระบบช่วยจอดอัตโนมัติ|ช่วยจอดอัจฉริยะ|ช่วยจอด.*IIP|Park Pilot Assist|ถอยจอดด้วยรีโมท|Auto Park|RSPA|APA|RSIO|RPA/i.test(
      cleanParkText
    );

  const cargoText = car.rearAndCargo.tailgateAndHood + " " + car.rearAndCargo.trunkCapacity;
  const cleanCargoForFrunk = cargoText.replace(/(?:ไม่มี|ไม่ได้มี)[^/.·|]*?(?:Frunk|ช่องเก็บของ(?:ใต้ฝากระโปรง)?หน้า)/gi, "");
  const hasFrunk = /มี\s*Frunk|Frunk\s*(?:หน้า|\d+)|ช่องเก็บของ(?:ใต้ฝากระโปรง)?หน้า\s*\(?\s*Frunk|\+\s*Frunk/i.test(
    cleanCargoForFrunk
  );
  const hasPowerTailgate = /ฝาท้ายไฟฟ้า|ฝาท้ายกระบะพับลง(?:ด้วย)?ไฟฟ้า|Power Tailgate|Power Liftback|Power Trunk|ระบบดูดไฟฟ้า/i.test(
    car.rearAndCargo.tailgateAndHood
  );

  let bodyGroup = "อื่นๆ";
  const bt = car.bodyType.toLowerCase();
  if (bt.includes("pickup") || bt.includes("กระบะ") || bt.includes("multitruck")) bodyGroup = "กระบะไฟฟ้า";
  else if (bt.includes("mpv") || bt.includes("wagon")) bodyGroup = "MPV / Wagon";
  else if (bt.includes("boxy") || bt.includes("off-road")) bodyGroup = "Boxy Off-Road SUV";
  else if (bt.includes("b-suv")) bodyGroup = "B-SUV";
  else if (bt.includes("c-suv") || bt.includes("d-suv") || bt.includes("suv")) bodyGroup = "C-SUV / D-SUV";
  else if (bt.includes("sedan") || bt.includes("fastback") || bt.includes("coupe")) bodyGroup = "Sedan / Fastback";
  else if (bt.includes("hatchback") || bt.includes("city") || bt.includes("micro")) bodyGroup = "City Car / Hatchback";

  return {
    minPromoPrice,
    maxPromoPrice,
    minListPrice,
    maxDiscount,
    maxDcKw,
    maxRealRangeKm,
    maxHorsepower,
    isCKD,
    isCBU,
    originLabel,
    tierLevel,
    isRWD,
    isAWD,
    hasVentilatedSeats,
    hasAutoPark,
    hasFrunk,
    hasPowerTailgate,
    bodyGroup,
  };
}

export function formatTHB(amount: number): string {
  return new Intl.NumberFormat("th-TH").format(amount) + " บาท";
}
