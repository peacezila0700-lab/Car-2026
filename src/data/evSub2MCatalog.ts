import { getEVComputedMeta, type EVModel } from './evData';

export interface EVPracticalAudit {
  frunkDetail: string;
  hoodAndTailgatePowerDetail: string;
  startSystem: string;
  gloveboxDetail: string;
  mapDisplayDetail: string;
  rearComfortAndAc: string;
  rearAcControlDetail: string;
  lowSlungAndClearanceDetail: string;
  pedalAndDriverErgonomics: string;
  adasAndDrivingAidsDetail: string;
  softwareAndAppDetail: string;
  suspensionAndRideQuirks: string;
  homeChargerCost: string;
  sunroofAndShadeDetail: string;
  doorHandleAndEntryDetail: string;
  drivingModesAndAutopilotDetail: string;
  dashcamUsbAndSentryDetail: string;
  historicalBugsAndFixesDetail: string;
}

export const SUB_2M_VERIFIED_EV_MODELS: EVModel[] = [
  {
    id: 'byd-seal',
    name: 'BYD Seal (Dynamic / Premium / AWD Performance)',
    brand: 'BYD',
    bodyType: 'D-Segment Sport Sedan',
    origin: 'นำเข้า CBU (ทำตลาดโดย Rêver Automotive)',
    tier: 'Tier 1 (ศูนย์ BYD ครอบคลุมทั่วไทย)',
    trims: [
      {
        name: 'Dynamic RWD (61.4 kWh)',
        listPrice: 1199000,
        promoPrice: 999900,
        note: 'แคมเปญส่วนลดพิเศษ / แบต 61.44 kWh / 204 แรงม้า / 0–100 ใน 7.5 วิ / DC 110 kW / ล้อ 18 นิ้ว',
      },
      {
        name: 'Premium RWD (82.5 kWh)',
        listPrice: 1399000,
        promoPrice: 1099900,
        note: 'รุ่นคุ้มสุด วิ่งไกลสุด / แบต 82.56 kWh / 313 แรงม้า / 0–100 ใน 5.9 วิ / DC 150 kW / จอ HUD + เครื่องเสียง Dynaudio 12 ลำโพง',
      },
      {
        name: 'AWD Performance (530 แรงม้า)',
        listPrice: 1599000,
        promoPrice: 1199900,
        note: 'มอเตอร์คู่ ขับ 4 ล้อ AWD / 530 แรงม้า 670 Nm / 0–100 ใน 3.8 วิ / DC 150 kW / โช้คปรับความหนืด FSD + ระบบ iTAC',
      },
    ],
    dimensions: {
      w_l_h: '1,875 x 4,800 x 1,460 มม. (ทรงสปอร์ตซีดานเตี้ยลู่ลม Cd 0.219)',
      wheelbase: '2,920 มม.',
      groundClearance: '120–145 มม. (ค่อนข้างเตี้ยมากเมื่อนั่งเต็มคัน ต้องระวังลูกระนาดและทางลาดชัน)',
      turningRadius: '5.7 ม.',
      seating: '5 ที่นั่ง (พื้นที่วางขายาวมาก แต่หลังคาลาดเตี้ยและพื้นรถยกตัวเล็กน้อย)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 60:40 / มีที่วางแขนกลางหลังพร้อมที่วางแก้ว / มีช่องแอร์หลัง + พอร์ต USB-A & USB-C หลัง / พื้นเรียบแต่สอดปลายเท้าใต้เบาะหน้าได้จำกัดหากเบาะหน้าปรับต่ำสุด',
      trunkCapacity: '400 ลิตร (ฝากระโปรงท้ายแบบซีดาน) + มีช่องเก็บของใต้ฝากระโปรงหน้า (Frunk) 53 ลิตร มีฝาปิดกันฝุ่น',
      tailgateAndHood: 'ฝาท้ายไฟฟ้า (Power Trunk) / ฝากระโปรงหน้าโช้คไฮดรอลิกคู่ + Frunk หน้า 53 ลิตร',
    },
    powerAndBattery: {
      drivetrain:
        'ขับหลัง RWD (Dynamic/Premium) หรือ ขับ 4 ล้อ AWD (Performance) / ช่วงล่างหน้าปีกนกคู่ Double Wishbone + หลังอิสระ Multi-link (โครงสร้าง CTB Cell-to-Body)',
      powerTorque: '204 hp / 310 Nm (Dynamic) | 313 hp / 360 Nm (Premium) | 530 hp / 670 Nm (AWD)',
      accelTopSpeed: '0–100 กม./ชม. ใน 7.5 วิ / 5.9 วิ / 3.8 วิ (AWD) | Top Speed 180 กม./ชม.',
      battery: '61.44 / 82.56 kWh (BYD Blade Battery LFP โครงสร้าง CTB)',
      realRange: 'วิ่งจริง ~390–420 กม. (Dynamic) / ~480–520 กม. (Premium) / ~430–460 กม. (AWD)',
      charging: 'DC สูงสุด 110 kW (Dynamic) หรือ 150 kW (Premium/AWD 30–80% ~26 นาที) / AC 7 kW / V2L 3.3 kW',
    },
    cabinAndTech: {
      screens:
        'จอกลางหมุนได้ 15.6 นิ้ว + จอเรือนไมล์ดิจิทัล 10.25 นิ้ว + จอ HUD สะท้อนกระจกหน้า (Premium/AWD) / รองรับ Wireless Apple CarPlay & Android Auto (แผนที่ขึ้นจอกลางใหญ่ชัดเจน ส่วนจอเล็กเรือนไมล์โชว์เฉพาะลูกศรนำทางหรือแผนที่ติดรถบางโหมด)',
      roofAndMirrors:
        'หลังคากระจก Panoramic Glass Roof เคลือบกันร้อน (ไม่มีม่านบังแดดไฟฟ้า แถมม่านบังแดดแบบคลิปติดตั้งเอง) / กระจกมองข้างพับไฟฟ้า',
      seatsAndSteering:
        'มีปุ่มกด Start/Stop จริงที่คอนโซลกลางเกียร์คริสตัล / พวงมาลัยปรับ 4 ทิศทาง / เบาะคู่หน้าปรับไฟฟ้า + เบาะเป่าลมระบายอากาศและอุ่นเบาะคู่หน้าทุกรุ่นย่อย + Memory คนขับ (Premium/AWD)',
      chargingPorts: 'แท่นชาร์จมือถือไร้สาย 2 ตำแหน่ง (คู่หน้า) + USB-A / USB-C หน้า-หลัง + ช่อง 12V',
      cameraAndApp: 'กล้องรอบคัน 360° คมชัดสูง / สั่งเปิดแอร์ล่วงหน้า-ปลดล็อกรถผ่าน BYD App + NFC Key Card',
    },
    reviewsAndAudit: {
      pros: [
        'ช่วงล่างหน้าปีกนกคู่ Double Wishbone + หลัง Multi-link พร้อมโครงสร้างแบต CTB ให้การยึดเกาะถนนและฟีลลิ่งการขับขี่ที่คมและมั่นใจมาก',
        'มี Frunk หน้า 53 ลิตรพร้อมฝาปิด, เบาะเป่าลมคู่หน้าทุกรุ่นย่อย, มีปุ่ม Start จริงและปุ่มลัดรอบคันเกียร์ใช้งานง่าย ไม่ต้องจิ้มจอทุกอย่าง',
        'ราคาโปรโมชันลงมาเริ่ม ~9.99 แสน – 1.19 ล้านบาท ทำให้คุ้มค่าต่อแรงม้าและขนาดแบต 82.5 kWh มากที่สุดรุ่นหนึ่งในตลาด',
      ],
      consThai: [
        'ใต้ท้องรถเตี้ย (120–145 มม.) และฐานล้อยาว 2,920 มม. ผู้ใช้ไทยบ่นตรงกันว่าขึ้น-ลงทางลาดชันห้างเก่าหรือข้ามลูกระนาดสูงเสี่ยงครูดใต้ท้องง่ายมาก',
        'ไม่มีม่านบังแดดหลังคาไฟฟ้าจากโรงงาน แดดเมืองไทยตอนเที่ยงมีความร้อนแผ่ลงศีรษะ ต้องติดฟิล์มเซรามิกเกรดท็อปหรือใส่ม่านคลิปไว้ตลอด',
        'แอร์หลังมีช่องเป่าแยกให้แต่ตำแหน่งค่อนข้างต่ำและลมไม่แรงเท่าแอร์หน้า ส่วนเบาะหลังสำหรับคนสูงเกิน 178 ซม. พื้นที่เหนือศีรษะ (Headroom) ค่อนข้างจำกัดจากแนวหลังคาลาดและท่านั่งชันเข่าเล็กน้อย',
        'เก๊ะเก็บของฝั่งคนนั่งหน้า (Glovebox) มีปุ่มจับเปิดปกติแต่ขนาดค่อนข้างตื้น ใส่แฟ้มเอกสารหนาๆ หรือกระเป๋าใบย่อมได้ไม่เยอะ',
        'ชาร์จไฟบ้าน AC รองรับเพียง 7 kW (1 เฟส) แม้แบตจะใหญ่ 82.5 kWh ทำให้ชาร์จไฟบ้านจาก 10–100% ใช้เวลาราว 11–12 ชั่วโมง',
      ],
      consGlobalAndFixes: [
        'คำแนะนำการใช้งานจริง: รุ่น Premium RWD เป็นจุดสมดุลที่สุดทั้งระยะทางวิ่งจริง ~500 กม. และความนุ่มนวล ส่วนรุ่น AWD แรงสะใจแต่กินยางและค่าเบี้ยประกันชั้น 1 สูงกว่า',
      ],
    },
    images: {
      front: 'https://imgcdn.oto.com/large/gallery/exterior/177/2882/byd-seal-front-angle-low-view-332440.jpg',
      rear: 'https://imgcdn.oto.com/large/gallery/roadtest/177/2882/byd-seal-rear-cross-side-view-723383.jpg',
      dashboard: 'https://imgcdn.oto.com/large/gallery/roadtest/177/2882/byd-seal-touch-screen-346714.jpg',
      rearSeats: 'https://imgcdn.oto.com/large/gallery/roadtest/177/2882/byd-seal-rear-seats-337838.jpg',
      trunkOpen: 'https://imgcdn.oto.com/large/gallery/roadtest/177/2882/byd-seal-trunk-open-closer-view-517367.jpg',
    },
  },
  {
    id: 'byd-sealion-7',
    name: 'BYD Sealion 7 (Premium RWD / AWD Performance)',
    brand: 'BYD',
    bodyType: 'Mid-Size Fastback SUV (C/D-SUV)',
    origin: 'นำเข้า / ประกอบไทย (ทำตลาดโดย Rêver Automotive)',
    tier: 'Tier 1 (ศูนย์ BYD ครอบคลุมทั่วไทย)',
    trims: [
      {
        name: 'Sealion 7 Premium RWD',
        listPrice: 1249900,
        promoPrice: 1149900,
        note: 'ขับหลัง 313 แรงม้า / 0–100 ใน 6.7 วิ / DC 150 kW / แบต 82.56 kWh / ม่านหลังคาไฟฟ้า / เบาะหนัง Nappa เป่าลม / โช้ค FSD',
      },
      {
        name: 'Sealion 7 AWD Performance (530 แรงม้า)',
        listPrice: 1399900,
        promoPrice: 1249900,
        note: 'ขับ 4 ล้อ AWD 530 แรงม้า 690 Nm / 0–100 ใน 4.5 วิ / DC 150 kW / ล้อ 20 นิ้ว + คาลิปเปอร์เบรกสีแดง',
      },
    ],
    dimensions: {
      w_l_h: '1,925 x 4,830 x 1,620 มม. (SUV ทรงคูเป้ตัวถังใหญ่และกว้าง 1.925 ม.)',
      wheelbase: '2,930 มม. (พื้นที่วางขาเบาะหลังกว้างระดับรถผู้บริหาร)',
      groundClearance: '157–163 มม. (แก้ปัญหาท้องเตี้ยของ BYD Seal ได้หมดจด ลุยลูกระนาดสบาย)',
      turningRadius: '5.85 ม.',
      seating: '5 ที่นั่ง (เบาะหลังกว้างมาก นั่งสบายและปรับความชันพนักพิงหลังได้)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 60:40 ราบเรียบ / ปรับเอนพนักพิงเบาะหลังได้ / สอดเท้าใต้เบาะหน้าได้สบาย / มีที่วางแขนกลางหลัง + ช่องแอร์หลังเย็นฉ่ำ + พอร์ต USB-C หลัง',
      trunkCapacity: '500 ลิตร / พับเบาะได้ 1,769 ลิตร + มีช่องเก็บของหน้า (Frunk) 58 ลิตร',
      tailgateAndHood: 'ฝาท้ายไฟฟ้าพร้อมเตะเปิด (Hands-free Power Tailgate) / ฝากระโปรงหน้าโช้คคู่ + Frunk หน้า 58 ลิตร',
    },
    powerAndBattery: {
      drivetrain:
        'ขับหลัง RWD (Premium) หรือ ขับ 4 ล้อ AWD (Performance) / ช่วงล่างหน้า Double Wishbone + หลัง Multi-link พร้อมโช้ค FSD ทุกรุ่นย่อย',
      powerTorque: '313 แรงม้า / 380 Nm (Premium) | 530 แรงม้า / 690 Nm (AWD Performance)',
      accelTopSpeed: '0–100 กม./ชม. ใน 6.7 วิ (Premium) / 4.5 วิ (AWD) | Top Speed 215 กม./ชม.',
      battery: '82.56 kWh (BYD Blade Battery LFP โครงสร้าง CTB)',
      realRange: 'วิ่งจริง ~450–480 กม. (Premium RWD) / ~410–440 กม. (AWD Performance)',
      charging: 'DC สูงสุด 150 kW (30–80% ~24–26 นาที) / AC 7–11 kW / รองรับ V2L 3.3 kW',
    },
    cabinAndTech: {
      screens:
        'จอกลางหมุนได้ 15.6 นิ้ว + เรือนไมล์ 10.25 นิ้ว + จอ W-HUD ยิงขึ้นกระจกหน้า / Wireless Apple CarPlay & Android Auto (แผนที่ขึ้นจอกลางใหญ่เต็มตา และลูกศรนำทางขึ้น HUD)',
      roofAndMirrors:
        'หลังคากระจก Panoramic Glass Roof + มีม่านบังแดดไฟฟ้าปิดทึบได้จากโรงงาน / กระจกสองชั้นเก็บเสียงหน้า-หลัง',
      seatsAndSteering:
        'มีปุ่มกด Start/Stop จริงที่คอนโซลกลาง / เบาะหนัง Nappa ปรับไฟฟ้าคู่หน้า + ที่รองน่องไฟฟ้าคนขับ + เบาะเป่าลมระบายอากาศคู่หน้า',
      chargingPorts: 'แท่นชาร์จไร้สาย 50W พร้อมพัดลมระบายความร้อน + USB-C 60W หน้า-หลัง + ช่อง 12V',
      cameraAndApp: 'กล้องรอบคัน 360° 3D / เครื่องเสียง Dynaudio 12 ลำโพง / สั่งงานผ่าน BYD App + NFC Card',
    },
    reviewsAndAudit: {
      pros: [
        'แก้จุดอ่อนของ BYD Seal ครบทุกข้อ: ได้ม่านบังแดดหลังคาไฟฟ้าจากโรงงาน, ใต้ท้องสูงขึ้นเป็น ~160 มม., เบาะหลังปรับเอนได้และพื้นที่เหนือศีรษะโปร่งสบายคนตัวสูง 180+ ซม. นั่งไม่ติดหัว',
        'มี Frunk หน้า 58 ลิตร, ท้ายรถใหญ่ 500 ลิตร, เบาะหนัง Nappa เป่าลมคู่หน้า และกระจก 2 ชั้นเก็บเสียงเงียบมากที่ความเร็ว 120 กม./ชม.',
      ],
      consThai: [
        'ตัวรถกว้างถึง 1,925 มม. และวงเลี้ยว 5.85 ม. เวลาเข้าซอยแคบหรือช่องจอดห้างเก่าในกรุงเทพฯ ต้องกะระยะเปิดประตูระวังกระแทกคันข้างๆ',
        'อัตราสิ้นเปลืองไฟในรุ่น AWD Performance ค่อนข้างสูงเมื่อขับเร็ว (กินไฟราว 18–20 kWh/100 กม.) และน้ำหนักรถกว่า 2.2–2.3 ตันทำให้กินยางเร็ว',
        'แม้จะใช้แพลตฟอร์มใหม่ แต่สเปคไทยยังจำกัดความเร็วชาร์จ DC สูงสุดไว้ที่ 150 kW (คู่แข่งระดับราคาเดียวกันอย่าง XPENG G6 หรือ HYPTEC HT ชาร์จได้ 280 kW)',
      ],
      consGlobalAndFixes: [
        'เป็นหนึ่งในรถครอบครัว EV ระดับ 1.1–1.25 ล้านบาทที่ลงตัวที่สุดในไทยปี 2025–2026 ทั้งความสบายเบาะหลัง แอร์หลังเย็นเร็ว และศูนย์บริการที่ครอบคลุม',
      ],
    },
    images: {
      front: 'https://imgcdn.zigwheels.my/large/gallery/roadtest/124/2545/byd-sealion-7-front-angle-low-view-229134.jpg',
      rear: 'https://imgcdn.zigwheels.my/large/gallery/roadtest/124/2545/byd-sealion-7-rear-angle-view-296949.jpg',
      dashboard: 'https://imgcdn.zigwheels.my/large/gallery/roadtest/124/2545/byd-sealion-7-dashboard-view-339833.jpg',
      rearSeats: 'https://imgcdn.zigwheels.my/large/gallery/roadtest/124/2545/byd-sealion-7-rear-seats-952195.jpg',
      trunkOpen: 'https://imgcdn.oto.com/large/gallery/interior/177/3185/byd-sealion-7-trunk-open-750552.jpg',
    },
  },
  {
    id: 'deepal-s07',
    name: 'Changan Deepal S07 (Standard / S07 L)',
    brand: 'Changan (Deepal)',
    bodyType: 'Mid-Size Smart SUV',
    origin: 'นำเข้า / ประกอบไทย (โรงงานระยอง Changan Thailand)',
    tier: 'Tier 1 (มีโรงงานประกอบในไทย เครือข่ายศูนย์ขยายต่อเนื่อง)',
    trims: [
      {
        name: 'Deepal S07 (รุ่นปรับปรุงแบต 3C LFP / Standard)',
        listPrice: 1399000,
        promoPrice: 1099000,
        note: 'แคมเปญส่วนลดใหญ่ / ขับหลัง 258 แรงม้า / แบต 68.8 kWh 3C LFP ชาร์จ DC 167 kW / Frunk หน้าใหญ่ 125 ลิตร / ม่านหลังคาไฟฟ้า',
      },
      {
        name: 'Deepal S07 L (Long Range 79.97 kWh)',
        listPrice: 1499000,
        promoPrice: 1219000,
        note: 'แบตใหญ่ 79.97 kWh NMC / 218 แรงม้า / DC 90 kW / วิ่งจริง ~460–490 กม.',
      },
    ],
    dimensions: {
      w_l_h: '1,930 x 4,750 x 1,625 มม. (ตัวถังกว้างมาก 1.93 เมตร ทรงสปอร์ตล้ำยุค)',
      wheelbase: '2,900 มม.',
      groundClearance: '165 มม.',
      turningRadius: '5.7 ม.',
      seating: '5 ที่นั่ง (เบาะหลังกว้างมาก พื้นเรียบสนิท คนสูง 180 ซม. นั่งสบายทั้งขาและศีรษะ)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + แผงควบคุมแอร์หลังแบบสัมผัสพร้อมปุ่มปรับเบาะคนนั่งหน้า (Boss Switch) + ช่อง USB หลัง',
      trunkCapacity: '445 ลิตร / พับเบาะได้ 1,385 ลิตร + มี Frunk หน้าขนาดใหญ่ถึง 125 ลิตร (ใส่กระเป๋าเดินทาง Cabin 20 นิ้วในฝากระโปรงหน้าได้เลย)',
      tailgateAndHood: 'ฝาท้ายไฟฟ้า (Power Tailgate) / ฝากระโปรงหน้าโช้คคู่ + Frunk หน้าใหญ่ 125 ลิตร',
    },
    powerAndBattery: {
      drivetrain: 'ขับเคลื่อนล้อหลัง (RWD) / ช่วงล่างหน้า MacPherson Strut + หลังอิสระ Multi-link (H-Arm)',
      powerTorque: '258 แรงม้า / 320 Nm (S07) | 218 แรงม้า / 320 Nm (S07 L)',
      accelTopSpeed: '0–100 กม./ชม. ใน 6.7 วิ (S07) | 7.6 วิ (S07 L) | Top Speed 180 กม./ชม.',
      battery: '68.8 kWh (S07 — LFP 3C) / 79.97 kWh (S07 L — NMC)',
      realRange: 'วิ่งจริง ~410–440 กม. (Standard) / ~470–500 กม. (S07 L)',
      charging: 'DC สูงสุด 167 kW (S07 แบต 3C LFP 30–80% ~15–20 นาที) | 90 kW (S07 L) / AC 7 kW / V2L 3.3 kW',
    },
    cabinAndTech: {
      screens:
        'จอกลาง 15.6 นิ้ว หมุนหันหาคนขับได้ (Sunflower Screen) + จอ AR-HUD ยิงข้อมูลและลูกศรนำทางขึ้นกระจกหน้า (ไม่มีหน้าจอเรือนไมล์เล็กหลังพวงมาลัย) / Wireless Apple CarPlay & Android Auto (แผนที่ Google Maps ขึ้นจอกลาง 15.6 นิ้วเต็มจอ)',
      roofAndMirrors: 'หลังคากระจก Panoramic Sunroof 1.9 ตร.ม. + มีม่านบังแดดไฟฟ้าปิดทึบจากโรงงาน / ประตูไร้กรอบกระจก (Frameless Doors)',
      seatsAndSteering:
        'ไม่มีปุ่มกด Start (นั่งเบาะคนขับ เหยียบเบรก ดึงก้านเกียร์คอพวงมาลัยลงเพื่อออกตัวทันที) / เบาะคู่หน้าปรับไฟฟ้า + ดันหลัง 4 ทิศ + เบาะเป่าลมระบายอากาศคู่หน้า',
      chargingPorts: 'แท่นชาร์จไร้สาย 40W + USB-A / USB-C หน้า-หลัง + ช่อง 12V หน้าและท้ายรถ',
      cameraAndApp: 'กล้อง 360° มองทะลุใต้ท้อง + กล้องบันทึกภาพหน้ารถ Built-in DVR โรงงาน / สั่งงานผ่าน Deepal App',
    },
    reviewsAndAudit: {
      pros: [
        'Frunk หน้าใหญ่ถึง 125 ลิตร ลึกและกว้างระดับใส่กระเป๋าเดินทางล้อลาก 20 นิ้วหรือของมีกลิ่นแยกจากห้องโดยสารได้สบาย',
        'ห้องโดยสารสไตล์เรือยอชต์หรูหรา มีม่านบังแดดหลังคาไฟฟ้า เบาะเป่าลม ประตูไร้กรอบ และเบาะหลังกว้างนั่งสบายมาก',
      ],
      consThai: [
        'ไม่มีหน้าจอเรือนไมล์หลังพวงมาลัย ใช้ AR-HUD ยิงขึ้นกระจกหน้าล้วนๆ ผู้ใช้ไทยบางคนบ่นว่าเวลาแดดจัดหรือใส่แว่นกันแดดเลนส์ Polarized จะมองตัวเลขบน HUD ไม่ชัด',
        'ตัดปุ่มกดกายภาพออกเกือบทั้งหมด แม้แต่การปรับทิศทางช่องแอร์หน้าและการปรับกระจกมองข้างยังต้องกดเข้าเมนูในจอกลาง 15.6 นิ้ว',
        'ช่วงล่างเดิมจากโรงงานเซ็ตมาค่อนข้างนิ่มย้วยเมื่อวิ่งความเร็วสูงผ่านคอสะพานหรือถนนเป็นคลื่น (ผู้ใช้หลายรายนิยมไปอัปเกรดโช้คอัพเพิ่ม)',
        'ตัวรถกว้าง 1,930 มม. เวลาจอดในช่องแคบต้องระวังการเปิดประตู และแอร์หลังปรับผ่านปุ่มสัมผัสตรงกลางซึ่งลมเย็นดีแต่ปรับมุมก้ม-เงยได้จำกัด',
      ],
      consGlobalAndFixes: [
        'รุ่นอัปเกรด MY2025–2026 ที่เปลี่ยนเป็นแบตเตอรี่ LFP 3C ช่วยแก้เรื่องความเร็วชาร์จ DC จากเดิม 87–90 kW ให้พุ่งเป็น 167 kW ชาร์จ 30–80% ไวขึ้นเกือบครึ่ง',
      ],
    },
    images: {
      front: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/112/3691/changan-deepal-s07-front-angle-low-view-538222.jpg',
      rear: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/112/3691/changan-deepal-s07-rear-cross-view-148974.jpg',
      dashboard: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/112/3691/changan-deepal-s07-dashboard-view-719926.jpg',
      rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/112/3691/changan-deepal-s07-rear-seats-874987.jpg',
      trunkOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/112/3691/changan-deepal-s07-rear-ac-controls-166552.jpg',
    },
  },
  {
    id: 'xpeng-g6',
    name: 'XPENG G6 (Standard / Long Range / AWD 800V)',
    brand: 'XPENG',
    bodyType: 'Mid-Size Ultra-Smart Coupe SUV',
    origin: 'นำเข้า CBU (ทำตลาดโดย XPENG Thailand ในเครือ MGC-ASIA)',
    tier: 'Tier 2 (เครือ MGC-ASIA ขยายศูนย์หัวเมืองใหญ่ต่อเนื่อง)',
    trims: [
      {
        name: 'G6 Standard Range (800V / 66 kWh LFP)',
        listPrice: 1439000,
        promoPrice: 1189000,
        note: 'แคมเปญส่วนลดพิเศษ / สถาปัตยกรรม 800V ชาร์จ DC 215 kW / 258 แรงม้า / วิ่งจริง ~420–450 กม.',
      },
      {
        name: 'G6 Long Range (800V / 87.5 kWh NMC)',
        listPrice: 1599000,
        promoPrice: 1349000,
        note: 'แบตใหญ่ 87.5 kWh / ชาร์จเร็วพิเศษ DC 280 kW (10–80% ใน 20 นาที) / 286 แรงม้า / วิ่งจริง ~520–550 กม.',
      },
      {
        name: 'G6 AWD Performance (รุ่นปรับโฉม 5C Ultra Fast)',
        listPrice: 1699000,
        promoPrice: 1489000,
        note: 'มอเตอร์คู่ AWD 476 แรงม้า / 0–100 ใน 4.1 วิ / รองรับชาร์จ DC ระดับ 280–380+ kW',
      },
    ],
    dimensions: {
      w_l_h: '1,920 x 4,753 x 1,650 มม.',
      wheelbase: '2,890 มม.',
      groundClearance: '160 มม.',
      turningRadius: '5.7 ม.',
      seating: '5 ที่นั่ง (เบาะหลังปรับเอนได้ถึง 12 ระดับ นั่งสบายและเฮดรูมสูงโปร่งแม้เป็นทรงคูเป้)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 60:40 (ปรับเอนพนักพิงหลังได้ถึง 38.4 องศา นั่งเอนหลังทางไกลสบายมาก) / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลังเย็นเร็ว + USB-C 2 ช่อง',
      trunkCapacity: '571 ลิตร (กว้างและลึกมาก) / พับเบาะได้ 1,374 ลิตร / ไม่มีช่องเก็บของใต้ฝากระโปรงหน้า (ไม่มี Frunk)',
      tailgateAndHood: 'ฝาท้ายไฟฟ้า (Power Tailgate) / ฝากระโปรงหน้าโช้คไฮดรอลิก (ไม่มี Frunk หน้า เน้นพื้นที่ห้องเครื่องและห้องโดยสาร)',
    },
    powerAndBattery: {
      drivetrain: 'ขับเคลื่อนล้อหลัง RWD หรือ AWD / ช่วงล่างหน้า Double Wishbone + หลังอิสระ Multi-link (โครงสร้างตัวถังหล่อขึ้นรูป सीB)',
      powerTorque: '258–286 แรงม้า / 440 Nm (RWD) | 476 แรงม้า / 660 Nm (AWD)',
      accelTopSpeed: '0–100 กม./ชม. ใน 6.6 วิ (Std) / 6.2 วิ (LR) / 4.1 วิ (AWD) | Top Speed 200 กม./ชม.',
      battery: '66.0 kWh (LFP 800V) / 87.5 kWh (NMC 800V)',
      realRange: 'วิ่งจริง ~420–450 กม. (Std) / ~520–560 กม. (Long Range)',
      charging: 'สถาปัตยกรรม 800V SiC ชาร์จ DC สูงสุด 215 / 280 kW (10–80% เพียง 20 นาที) / AC 11 kW (3 เฟส) / V2L 3.3 kW',
    },
    cabinAndTech: {
      screens:
        'จอกลาง 14.96 นิ้ว (ชิป Snapdragon 8195P ลื่นมาก) + จอเรือนไมล์ดิจิทัล 10.2 นิ้วหลังพวงมาลัย / รองรับ Wireless Apple CarPlay & Android Auto (แผนที่ขึ้นจอกลางใหญ่ 14.96 นิ้วได้เต็มตา และจอเล็ก 10.2 นิ้วแสดงกราฟิก ADAS SR 3D + ข้อมูลนำทางได้)',
      roofAndMirrors:
        'หลังคากระจก Panoramic 2.1 ตร.ม. เคลือบกันรังสี UV/IR (ไม่มีม่านบังแดดไฟฟ้าจากโรงงาน แต่มีม่านบังแดดตรงรุ่นแถม/จำหน่าย) / ประตูไร้กรอบกระจก',
      seatsAndSteering:
        'ไม่มีปุ่มกด Start (นั่งเบาะ เหยียบเบรก เข้าเกียร์ที่ก้านคอพวงมาลัยขับได้เลย) / พวงมาลัยปรับ 4 ทิศ + อุ่นพวงมาลัย / เบาะคู่หน้าปรับไฟฟ้า + เบาะเป่าลมระบายอากาศและอุ่นเบาะ (เบาะหน้าพับราบเชื่อมเบาะหลังเป็นเตียงนอนได้)',
      chargingPorts: 'แท่นชาร์จมือถือไร้สาย 50W 2 ตำแหน่งพร้อมช่องลมระบายความร้อน + USB-C 60W + ช่อง 12V',
      cameraAndApp:
        'ระบบถอยจอดและเข้า-ออกซองอัตโนมัติขั้นสูง (Auto Park / Summon ผ่านแอปและรีโมทแม่นยำระดับท็อปของตลาด) + กล้อง 360° / XPENG App',
    },
    reviewsAndAudit: {
      pros: [
        'เทคโนโลยี 800V ชาร์จเร็ว DC สูงสุด 215–280 kW (10–80% ใน 20 นาที) และรองรับไฟบ้าน AC 3 เฟส 11 kW ทำให้เรื่องการชาร์จเหนือกว่าคู่แข่ง 400V ชัดเจน',
        'ระบบช่วยขับขี่ XPILOT และระบบถอยจอดอัตโนมัติ (Auto Park) ฉลาดและแม่นยำระดับเดียวกับ Tesla พร้อมมีจอเรือนไมล์ 10.2 นิ้วหลังพวงมาลัยและ CarPlay ไร้สาย',
        'เบาะหลังกว้างมาก ปรับเอนได้เยอะ แอร์หลังเย็นเร็ว และคนตัวสูง 185 ซม. นั่งหลังแล้วหัวไม่ติดเพดาน',
      ],
      consThai: [
        'ไม่มีช่องเก็บของใต้ฝากระโปรงหน้า (ไม่มี Frunk) ทั้งที่เป็นรถ SUV ไฟฟ้าแท้',
        'หลังคากระจกบานใหญ่มากแต่ไม่มีม่านบังแดดไฟฟ้ามาให้จากโรงงาน ผู้ใช้ไทยต้องติดฟิล์มกันร้อนเกรดสูงหรือใส่ม่านบังแดดเสริมช่วงหน้าร้อน',
        'การปรับทิศทางช่องแอร์หน้าและกระจกมองข้างต้องสั่งผ่านหน้าจอกลาง และดีไซน์ท้ายรถทรงโค้งมนมีเสียงวิจารณ์ว่าดูอวบอูมในบางมุม',
        'ศูนย์บริการในต่างจังหวัดนอกหัวเมืองหลักยังอยู่ระหว่างการขยาย ต้องเช็กสาขาใกล้บ้านก่อนตัดสินใจ',
      ],
      consGlobalAndFixes: [
        'เป็นรถที่โดดเด่นที่สุดสำหรับคนเดินทางข้ามจังหวัดบ่อยและต้องการเทคโนโลยีซอฟต์แวร์+ชาร์จไว 800V ในงบ 1.18–1.35 ล้านบาท',
      ],
    },
    images: {
      front: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/106/3575/xpeng-g6-front-angle-low-view-254471.jpg',
      rear: 'https://imgcdn.zigwheels.my/large/gallery/exterior/138/2663/xpeng-g6-rear-cross-side-view-232563.jpg',
      dashboard: 'https://imgcdn.oto.com/large/gallery/interior/198/3177/xpeng-g6-dashboard-view-571875.jpg',
      rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/106/3575/xpeng-g6-rear-seats-829022.jpg',
      trunkOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/106/3575/xpeng-g6-front-rear-seats-together-138948.jpg',
    },
  },
  {
    id: 'tesla-model-3-highland',
    name: 'Tesla Model 3 (โฉมใหม่ Highland)',
    brand: 'Tesla',
    bodyType: 'D-Segment Electric Sedan',
    origin: 'นำเข้า CBU จากโรงงาน Gigafactory Shanghai (Tesla Thailand)',
    tier: 'Tier 2 (ระบบ Supercharger แน่นและเสถียรสุด แต่ศูนย์ซ่อมตัวถังมีจำกัดในหัวเมือง)',
    trims: [
      {
        name: 'Model 3 Rear-Wheel Drive (RWD)',
        listPrice: 1599000,
        promoPrice: 1149000,
        note: 'ปรับราคาไทยใหม่เข้าถึงง่ายขึ้นมาก / แบต LFP ~57.5–60 kWh / 283 แรงม้า / 0–100 ใน 6.1 วิ / ชาร์จ DC 170 kW',
      },
      {
        name: 'Model 3 Long Range AWD',
        listPrice: 1899000,
        promoPrice: 1399000,
        note: 'มอเตอร์คู่ AWD 498 แรงม้า / แบต NMC ~75–78 kWh / วิ่งไกล WLTP 629 กม. / ชาร์จ Supercharger 250 kW + ลำโพง 17 ตัว',
      },
      {
        name: 'Model 3 Performance AWD',
        listPrice: 2199000,
        promoPrice: 1749000,
        note: 'ตัวแรง 460–510 hp / 0–100 ใน 3.1 วิ / ช่วงล่าง Adaptive Damping ปรับไฟฟ้า + เบาะสปอร์ต Bucket Seat',
      },
    ],
    dimensions: {
      w_l_h: '1,850 x 4,720 x 1,441 มม. (รวมกระจกมองข้างกว้าง 2,089 มม.)',
      wheelbase: '2,875 มม.',
      groundClearance: '138 มม. (ทรงซีดานเตี้ย ต้องระวังลูกระนาดสูงและทางลาดชัน)',
      turningRadius: '5.8 ม.',
      seating: '5 ที่นั่ง (คู่หน้าสบายมาก เบาะหลังมีจอแยก 8 นิ้ว แต่พื้นรถค่อนข้างสูงทำให้ชันเข่าสำหรับคนขายาว)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 60:40 ราบเรียบ / มีหน้าจอสัมผัสแถวหลังขนาด 8 นิ้ว (ปรับแอร์หลังและดู YouTube/Netflix ได้) / มีที่วางแขนกลางหลัง + USB-C 2 ช่อง (สอดปลายเท้าใต้เบาะหน้าได้จำกัดหากเบาะหน้าปรับต่ำ)',
      trunkCapacity: '594 ลิตร (รวมหลุมลึกใต้พื้นท้ายรถ ใหญ่มากสำหรับรถซีดาน) + มีช่องเก็บของหน้า (Frunk) 88 ลิตร',
      tailgateAndHood: 'ฝาท้ายไฟฟ้า (Power Trunk) / ฝากระโปรงหน้าโช้คคู่ + Frunk หน้าใหญ่ 88 ลิตร',
    },
    powerAndBattery: {
      drivetrain: 'ขับหลัง RWD หรือ ขับ 4 ล้อ AWD / ช่วงล่างหน้า Double Wishbone + หลัง Multi-link (โช้ค Frequency Selective Damping ในโฉม Highland นุ่มขึ้นกว่ารุ่นเดิมมาก)',
      powerTorque: '283 แรงม้า / 420 Nm (RWD) | 498 แรงม้า / 493 Nm (LR AWD) | ~510 แรงม้า (Performance)',
      accelTopSpeed: '0–100 กม./ชม. ใน 6.1 วิ (RWD) / 4.4 วิ (LR) / 3.1 วิ (Perf) | Top Speed 201–262 กม./ชม.',
      battery: '57.5–60 kWh (CATL LFP ในรุ่น RWD) / 75–78.1 kWh (LG NMC ในรุ่น LR/Perf)',
      realRange: 'วิ่งจริง ~390–430 กม. (RWD) / ~500–540 กม. (Long Range AWD)',
      charging: 'DC สูงสุด 170 kW (RWD) หรือ 250 kW (LR/Perf ชาร์จ Supercharger 15 นาทีได้สูงสุด ~282 กม.) / AC 11 kW (3 เฟส) / ไม่มี V2L จากโรงงาน',
    },
    cabinAndTech: {
      screens:
        'จอกลางเดียว 15.4 นิ้ว + จอผู้โดยสารตอนหลัง 8 นิ้ว (ไม่มีหน้าจอเล็กหลังพวงมาลัย และไม่มี HUD) / ไม่รองรับ Apple CarPlay & Android Auto (แต่มีระบบแผนที่ Google Maps ในตัวรถที่ลื่นมาก คำนวณเปอร์เซ็นต์แบตเมื่อถึงจุดหมายและวางแผนแวะ Supercharger ให้อัตโนมัติ)',
      roofAndMirrors:
        'หลังคากระจก Panoramic 2 ตอน เคลือบกัน UV/IR (ไม่มีม่านบังแดดไฟฟ้า) / กระจก Acoustic Glass 2 ชั้นรอบคัน 360 องศา เก็บเสียงเงียบขึ้นมาก',
      seatsAndSteering:
        'ไม่มีปุ่มกด Start และไม่มีก้านเกียร์/ไม่มีก้านไฟเลี้ยว (เหยียบเบรกแล้วปัดเข้าเกียร์เดินหน้า-ถอยหลังบนหน้าจอ 15.4 นิ้ว หรือระบบ Auto Shift และกดปุ่มไฟเลี้ยวบนพวงมาลัย) / เบาะคู่หน้าปรับไฟฟ้า + เบาะเป่าลมระบายอากาศคู่หน้า',
      chargingPorts: 'แท่นชาร์จไร้สายคู่หน้า 2 เครื่อง + USB-C 65W ชาร์จโน้ตบุ๊กได้ + ช่อง 12V',
      cameraAndApp:
        'กล้องรอบคัน 8 ตัว (Tesla Vision — ไม่มีภาพ Bird-eye 360° แบบรถจีน แต่แสดงโมเดล 3D รอบคัน + Sentry Mode บันทึกกล้องรอบคันเมื่อจอด) / Tesla App เสถียรที่สุดในตลาด (ใช้มือถือเป็นกุญแจ Phone Key เดินเข้าใกล้ปลดล็อกเอง)',
    },
    reviewsAndAudit: {
      pros: [
        'ประหยัดพลังงานที่สุดในกลุ่ม (วิ่งทางไกลกินไฟเพียง ~12.5–14 kWh/100 กม.) ซอฟต์แวร์ แอปมือถือ Phone Key และเครือข่าย Tesla Supercharger ใช้งานง่ายเสียบปุ๊บชาร์จปั๊บ (Plug & Charge)',
        'โฉม Highland อัปเกรดช่วงล่างนุ่มเงียบขึ้นมาก มีเบาะเป่าลมคู่หน้า จอหลัง 8 นิ้ว แอร์หลังเย็นฉ่ำ และมี Frunk หน้า 88 ลิตร + ท้ายรถลึกถึง 594 ลิตร',
      ],
      consThai: [
        'ตัดก้านไฟเลี้ยวและก้านเกียร์ออกทั้งหมด ต้องกดปุ่มไฟเลี้ยวบนก้านพวงมาลัย (เวลาหมุนพวงมาลัยในวงเวียนหรือเลี้ยวซอยต่อเนื่องกดยากมาก) และต้องปัดเข้าเกียร์บนหน้าจอสัมผัส',
        'ไม่มีหน้าจอเรือนไมล์หลังพวงมาลัยและไม่มี HUD ต้องเหลือบมองความเร็วและแผนที่ที่มุมซ้ายของจอกลาง 15.4 นิ้ว รวมถึงไม่รองรับ Apple CarPlay',
        'เก๊ะเก็บของฝั่งคนนั่งหน้า (Glovebox) ไม่มีปุ่มกดเปิดที่ตัวเก๊ะ ต้องกดปุ่มเปิดเก๊ะผ่านหน้าจอกลางหรือสั่งงานด้วยเสียง (ตั้งรหัส PIN ล็อกเก๊ะได้)',
        'ราคาตัวรถไม่แถมเครื่องชาร์จบ้าน (Tesla Wall Connector ราคา 23,000 บาท + ค่าติดตั้งมาตรฐานราว 9,000–16,000 บาท รวมต้องเตรียมงบติดที่ชาร์จเองประมาณ 32,000–39,000 บาท) และค่าเบี้ยประกันชั้น 1 ปีต่อๆ ไปค่อนข้างสูง (~35,000–48,000 บาท/ปี)',
      ],
      consGlobalAndFixes: [
        'หากรับเรื่องการไม่มีก้านไฟเลี้ยวและต้องซื้อ Wall Charger เพิ่มเองได้ Model 3 Highland ในราคาเริ่มต้น 1.149 ล้านบาทคือซีดาน EV ที่สมรรถนะและซอฟต์แวร์สมบูรณ์ที่สุดรุ่นหนึ่ง',
      ],
    },
    images: {
      front: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/85/3744/tesla-model-3-front-angle-low-view-396197.jpg',
      rear: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/85/3744/tesla-model-3-rear-angle-view-561176.jpg',
      dashboard: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/85/3744/tesla-model-3-dashboard-view-912890.jpg',
      rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/85/3744/tesla-model-3-rear-seats-727838.jpg',
      trunkOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/85/3744/tesla-model-3-front-seats-573314.jpg',
    },
  },
  {
    id: 'tesla-model-y',
    name: 'Tesla Model Y (RWD / Long Range AWD)',
    brand: 'Tesla',
    bodyType: 'Mid-Size Crossover SUV',
    origin: 'นำเข้า CBU จากโรงงาน Gigafactory Shanghai (Tesla Thailand)',
    tier: 'Tier 2 (Supercharger แน่น ซอฟต์แวร์เสถียรสุดในตลาด)',
    trims: [
      {
        name: 'Model Y Rear-Wheel Drive (RWD)',
        listPrice: 1719000,
        promoPrice: 1499000,
        note: 'แคมเปญปรับราคา/โปรโมชัน / แบต LFP ~60 kWh / 299 แรงม้า / 0–100 ใน 6.9 วิ / ชาร์จ DC 170 kW',
      },
      {
        name: 'Model Y Long Range AWD',
        listPrice: 2019000,
        promoPrice: 1799000,
        note: 'มอเตอร์คู่ AWD 514 แรงม้า / แบต NMC ~78 kWh / 0–100 ใน 5.0 วิ / ชาร์จ Supercharger 250 kW',
      },
    ],
    dimensions: {
      w_l_h: '1,921 x 4,751–4,790 x 1,624 มม.',
      wheelbase: '2,890 มม.',
      groundClearance: '167–172 มม. (สูงกำลังดี ลุยลูกระนาดและน้ำรอระบายมั่นใจกว่า Model 3 มาก)',
      turningRadius: '6.06 ม. (วงเลี้ยวค่อนข้างกว้าง ต้องเผื่อระยะเวลากลับรถในซอย)',
      seating: '5 ที่นั่ง (เบาะหลังสูงโปร่ง พื้นที่เหนือศีรษะและวางขากว้างมาก ปรับเอนพนักพิงหลังได้)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 40:20:40 ราบเรียบ (มีปุ่มกดพับจากท้ายรถ) / ปรับเอนพนักพิงหลังได้ / สอดเท้าใต้เบาะหน้าได้สบายมาก / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + USB-C 2 ช่อง (โฉมใหม่ Juniper เพิ่มจอหลัง 8 นิ้วและพับเบาะไฟฟ้า)',
      trunkCapacity: '854 ลิตร (รวมหลุมลึกใต้พื้นท้ายรถ จุของได้มหาศาลที่สุดในคลาส) / พับเบาะได้ 2,158 ลิตร + มี Frunk หน้าใหญ่ 117 ลิตร',
      tailgateAndHood: 'ฝาท้ายไฟฟ้า (Power Liftgate) / ฝากระโปรงหน้าโช้คคู่ + Frunk หน้าใหญ่ถึง 117 ลิตร',
    },
    powerAndBattery: {
      drivetrain: 'ขับหลัง RWD หรือ ขับ 4 ล้อ AWD / ช่วงล่างหน้า Double Wishbone + หลัง Multi-link',
      powerTorque: '299 แรงม้า / 420 Nm (RWD) | 514 แรงม้า / 493 Nm (Long Range AWD)',
      accelTopSpeed: '0–100 กม./ชม. ใน 6.9 วิ (RWD) / 5.0 วิ (LR AWD) | Top Speed 217 กม./ชม.',
      battery: '60 kWh (CATL LFP) / 78.1 kWh (LG NMC)',
      realRange: 'วิ่งจริง ~380–410 กม. (RWD) / ~470–510 กม. (Long Range AWD)',
      charging: 'DC สูงสุด 170 kW (RWD) หรือ 250 kW (LR AWD) / AC 11 kW (3 เฟส) / ไม่มี V2L จากโรงงาน',
    },
    cabinAndTech: {
      screens:
        'จอกลาง 15–15.4 นิ้ว (ไม่มีจอเรือนไมล์เล็กหลังพวงมาลัย) / ไม่รองรับ Apple CarPlay & Android Auto แต่มีระบบนำทาง Google Maps ของ Tesla บนจอกลางที่คำนวณแบตและจุดชาร์จแม่นยำมาก',
      roofAndMirrors: 'หลังคากระจก Panoramic บานใหญ่แผ่นเดียว (ไม่มีม่านบังแดดไฟฟ้า) / กระจกมองข้างพับไฟฟ้าตัดแสงอัตโนมัติ',
      seatsAndSteering:
        'ไม่มีปุ่มกด Start (นั่งเบาะเหยียบเบรกเข้าเกียร์ขับได้ทันที) / พวงมาลัยปรับไฟฟ้า 4 ทิศ / เบาะคู่หน้าปรับไฟฟ้า (โฉมปรับใหม่ Juniper ได้เบาะเป่าลมคู่หน้าและจอหลัง 8 นิ้วเหมือน Model 3 Highland)',
      chargingPorts: 'แท่นชาร์จไร้สายคู่หน้า 2 ตำแหน่ง + USB-C 4 ช่อง + ช่อง 12V',
      cameraAndApp: 'กล้องรอบคัน Tesla Vision 8 ตัว + Sentry Mode + Dashcam ในตัว / Tesla App Phone Key',
    },
    reviewsAndAudit: {
      pros: [
        'พื้นที่เก็บสัมภาระรวม (ท้ายรถ 854 ลิตร + Frunk หน้า 117 ลิตร = เกือบ 1,000 ลิตรแบบไม่พับเบาะ) ใหญ่และอเนกประสงค์ที่สุดในกลุ่ม SUV งบไม่เกิน 2 ล้าน',
        'เบาะหลังนั่งสบายกว่า Model 3 ชัดเจน เพราะตัวรถสูง 1,624 มม. เบาะยกสูงไม่ชันเข่า สอดเท้าใต้เบาะหน้าได้ และคนสูง 185 ซม. นั่งไม่ติดเพดาน',
      ],
      consThai: [
        'วงเลี้ยวค่อนข้างกว้าง (รัศมี ~6.06 ม.) เวลาเลี้ยวกลับรถในถนน 2 เลนหรือทางวนขึ้นอาคารจอดรถแคบๆ ต้องตีวงกว้างกว่ารถทั่วไป',
        'ช่วงล่างในโฉมก่อนปรับปรุงค่อนข้างตึงตังกระด้างบนถนนคอนกรีตเมืองไทย (โฉมใหม่ Juniper นุ่มขึ้น) และหลังคากระจกบานใหญ่ไม่มีม่านบังแดดไฟฟ้า ร้อนศีรษะตอนเที่ยง',
        'เก๊ะหน้า (Glovebox) ไม่มีปุ่มเปิดที่ตัวเก๊ะ ต้องกดเปิดผ่านหน้าจอสัมผัส และไม่มีหน้าจอเล็กหลังพวงมาลัย',
        'ไม่แถม Home Charger (ต้องซื้อ Tesla Wall Connector + ค่าเดินสายติดตั้งเพิ่มเองราว 32,000–39,000 บาท)',
      ],
      consGlobalAndFixes: [
        'เหมาะมากสำหรับครอบครัวที่ขนของเยอะ เดินทางต่างจังหวัดบ่อย และต้องการใช้เครือข่าย Tesla Supercharger ที่ไว้ใจได้',
      ],
    },
    images: {
      front: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/85/3743/tesla-model-y-front-angle-low-view-846336.jpg',
      rear: 'https://imgcdn.zigwheels.my/large/gallery/exterior/133/2022/tesla-model-y-rear-angle-view-639286.jpg',
      dashboard: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/85/3743/tesla-model-y-dashboard-view-680666.jpg',
      rearSeats: 'https://imgcdn.zigwheels.my/large/gallery/interior/133/2022/tesla-model-y-rear-seats-328534.jpg',
      trunkOpen: 'https://imgcdn.zigwheels.my/large/gallery/exterior/133/2022/tesla-model-y-trunk-open-closer-view-896534.jpg',
    },
  },
  {
    id: 'zeekr-x',
    name: 'ZEEKR X (Standard RWD / Flagship AWD)',
    brand: 'ZEEKR (Geely Group)',
    bodyType: 'Premium Compact SUV',
    origin: 'นำเข้า CBU (ทำตลาดโดย ZEEKR Thailand)',
    tier: 'Tier 2 (แบรนด์พรีเมียมเครือ Geely ขยาย Zeekr House ต่อเนื่อง)',
    trims: [
      {
        name: 'ZEEKR X Standard RWD',
        listPrice: 1199000,
        promoPrice: 999000,
        note: 'แคมเปญส่วนลดพิเศษ / ขับหลัง 272 แรงม้า / แบต 66–69 kWh / 0–100 ใน 5.6 วิ / ล้อ 18 นิ้ว',
      },
      {
        name: 'ZEEKR X Flagship AWD (428 แรงม้า)',
        listPrice: 1349000,
        promoPrice: 1149000,
        note: 'ขับ 4 ล้อ AWD 428 แรงม้า / 0–100 ใน 3.8 วิ / จอ AR-HUD 24.3 นิ้ว + ลำโพง Yamaha 13 ตัว + ล้อ Forged 20 นิ้ว',
      },
    ],
    dimensions: {
      w_l_h: '1,836 x 4,432 x 1,566 มม. (ขนาดกะทัดรัดคล่องตัว พื้นฐาน SEA Platform เดียวกับ Volvo EX30)',
      wheelbase: '2,750 มม.',
      groundClearance: '170–191 มม. (ใต้ท้องสูง ลุยลูกระนาดสบาย)',
      turningRadius: '5.5 ม.',
      seating: '5 ที่นั่ง (วัสดุภายในหรูมาก แต่พื้นที่วางขาเบาะหลังและท้ายรถค่อนข้างกะทัดรัด)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลังอยู่ที่เสา B ซ้าย-ขวา (ไม่ใช่ตรงกลางคอนโซล) + พอร์ต USB-C หลัง',
      trunkCapacity: '362 ลิตร (ค่อนข้างเล็กสำหรับรถครอบครัว) / พับเบาะได้ 1,182 ลิตร + มีช่องเก็บของหน้า (Frunk) ขนาดเล็ก ~15–20 ลิตร (พอเก็บสายชาร์จฉุกเฉิน)',
      tailgateAndHood: 'ฝาท้ายไฟฟ้า (Power Tailgate) / ฝากระโปรงหน้าโช้คคู่ + Frunk หน้าขนาดเล็กสำหรับเก็บสายชาร์จ',
    },
    powerAndBattery: {
      drivetrain: 'ขับหลัง RWD หรือ ขับ 4 ล้อ AWD / ช่วงล่างหน้า MacPherson Strut + หลังอิสระ Multi-link',
      powerTorque: '272 แรงม้า / 343 Nm (Standard RWD) | 428 แรงม้า / 543 Nm (Flagship AWD)',
      accelTopSpeed: '0–100 กม./ชม. ใน 5.6 วิ (Std) / 3.8 วิ (Flagship AWD) | Top Speed 185–190 กม./ชม.',
      battery: '66 kWh Useable / 69 kWh Gross (NMC)',
      realRange: 'วิ่งจริง ~390–420 กม. (Standard) / ~360–390 กม. (Flagship AWD)',
      charging: 'DC สูงสุด 150–158 kW (10–80% ~28 นาที) / AC 11 kW (รุ่น Flagship รองรับ AC 3 เฟส) / V2L 3.3 kW',
    },
    cabinAndTech: {
      screens:
        'จอกลาง 14.6 นิ้ว + จอเรือนไมล์ดิจิทัล 8.8 นิ้วหลังพวงมาลัย + จอ AR-HUD 24.3 นิ้ว (Flagship) / รองรับ Wireless Apple CarPlay & Android Auto (แผนที่ขึ้นจอกลาง 14.6 นิ้ว และลูกศรนำทางขึ้นจอเรือนไมล์ 8.8 นิ้ว + AR-HUD)',
      roofAndMirrors:
        'หลังคากระจก Panoramic Glass Roof 1.21 ตร.ม. (ไม่มีม่านบังแดดไฟฟ้า) / ประตูไร้กรอบกระจก + กระจกมองข้างไร้กรอบ',
      seatsAndSteering:
        'ไม่มีปุ่มกด Start (นั่งเบาะ เหยียบเบรก เข้าเกียร์ก้านคอพวงมาลัยขับได้เลย) / เบาะคู่หน้าปรับไฟฟ้า + เบาะเป่าลมระบายอากาศและนวดไฟฟ้าคู่หน้า (Flagship)',
      chargingPorts: 'แท่นชาร์จไร้สาย 50W + USB-C ชาร์จเร็ว 60W + ช่องจ่ายไฟสำหรับตู้เย็นพกพาตรงคอนโซลหลัง',
      cameraAndApp: 'กล้องรอบคัน 360° + ระบบช่วยจอดอัตโนมัติ (APA) + กล้องบันทึกภาพ DVR ในตัว / ZEEKR App',
    },
    reviewsAndAudit: {
      pros: [
        'ใช้พื้นฐาน SEA Platform ร่วมกับ Volvo EX30 แต่ ZEEKR X ให้จอเรือนไมล์หลังพวงมาลัย 8.8 นิ้ว, จอ AR-HUD, เบาะเป่าลม+นวด, ช่องแอร์หลังเสา B และพื้นที่เบาะหลังที่นั่งสบายกว่า EX30 ชัดเจนในราคาที่ถูกกว่า 5–6 แสนบาท',
        'งานประกอบและวัสดุภายในหรูหราระดับรถยุโรป (เพดานผ้าไมโครไฟเบอร์, ลำโพง Yamaha 13 ตัว, ปุ่มปรับกระจกสีโรสโกลด์)',
      ],
      consThai: [
        'ไม่มีเก๊ะเก็บของฝั่งคนนั่งหน้าแบบมีฝาเปิดดั้งเดิม (No traditional passenger glovebox) แต่เปลี่ยนเป็นตะขอแขวนถุงไฟฟ้าและช่องวางของเปิดโล่งใต้คอนโซลกลางแทน',
        'พื้นที่เก็บสัมภาระท้ายรถเพียง 362 ลิตร และ Frunk หน้าเล็กมาก (ใส่ได้แค่สายชาร์จ) ไม่เหมาะกับครอบครัวที่ต้องขนรถเข็นเด็กขนาดใหญ่พร้อมกระเป๋าเดินทางหลายใบ',
        'ช่องแอร์หลังอยู่ที่เสา B ด้านข้าง (ช่วยเป่าตัวคนนั่งหลังได้ดี แต่แรงลมไม่แรงเท่าแอร์หน้า) และหลังคากระจกไม่มีม่านบังแดดไฟฟ้า',
      ],
      consGlobalAndFixes: [
        'เป็นรถ Compact SUV พรีเมียมที่ขับสนุกและหรูที่สุดรุ่นหนึ่งในงบ ~1.0–1.15 ล้านบาท เหมาะกับคนเมืองหรือครอบครัวเล็ก 2–4 คน',
      ],
    },
    images: {
      front: 'https://imgcdn.zigwheels.my/large/gallery/exterior/175/2436/zeekr-x-front-angle-low-view-310202.jpg',
      rear: 'https://imgcdn.zigwheels.my/large/gallery/exterior/175/2436/zeekr-x-rear-medium-side-view-412186.jpg',
      dashboard: 'https://imgcdn.zigwheels.my/large/gallery/interior/175/2436/zeekr-x-dashboard-view-487439.jpg',
      rearSeats: 'https://imgcdn.zigwheels.my/large/gallery/interior/175/2436/zeekr-x-rear-ac-controls-776200.jpg',
      trunkOpen: 'https://imgcdn.zigwheels.my/large/gallery/interior/175/2436/zeekr-x-folding-seats-904159.jpg',
    },
  },
  {
    id: 'volvo-ex30',
    name: 'Volvo EX30 (Core / Ultra / Twin Motor Performance)',
    brand: 'Volvo',
    bodyType: 'Premium B-SUV',
    origin: 'นำเข้า CBU (ทำตลาดโดย Volvo Car Thailand)',
    tier: 'Tier 1 (แบรนด์ยุโรปมาตรฐานความปลอดภัยสูง บริการหลังการขาย VPS ครอบคลุม)',
    trims: [
      {
        name: 'EX30 Core Single Motor Extended Range',
        listPrice: 1590000,
        promoPrice: 1490000,
        note: 'ขับหลัง 272 แรงม้า / แบต 69 kWh / 0–100 ใน 5.3 วิ / หลังคาทึบ (ไม่ร้อนแดด)',
      },
      {
        name: 'EX30 Ultra Single Motor Extended Range',
        listPrice: 1790000,
        promoPrice: 1690000,
        note: 'เพิ่มลำโพง Harman Kardon Soundbar / กล้อง 360° / ถอยจอดอัตโนมัติ Park Pilot Assist / หลังคากระจก Panoramic',
      },
      {
        name: 'EX30 Ultra Twin Motor Performance AWD (428 แรงม้า)',
        listPrice: 1890000,
        promoPrice: 1790000,
        note: 'ขับ 4 ล้อ AWD 428 แรงม้า 543 Nm / 0–100 ใน 3.6 วินาที (แรงที่สุดในประวัติศาสตร์ Volvo)',
      },
    ],
    dimensions: {
      w_l_h: '1,837 x 4,233 x 1,555 มม. (ตัวรถสั้นและกะทัดรัด ขับมุดในเมืองง่ายมาก)',
      wheelbase: '2,650 มม.',
      groundClearance: '165–171 มม.',
      turningRadius: '5.35 ม.',
      seating: '5 ที่นั่ง (คู่หน้านั่งสบายมาก แต่เบาะหลังแคบ คนตัวสูงเกิน 172 ซม. นั่งหลังเข่าชิดเบาะหน้า)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 60:40 ราบเรียบ / พื้นที่วางขาเบาะหลังค่อนข้างแคบ (Legroom สั้น) และเบาะรองนั่งหลังสั้น / ไม่มีที่วางแขนกลางหลัง / ไม่มีช่องแอร์หลังแยก (อาศัยลมแอร์จากคอนโซลหน้าเป่าไปด้านหลัง)',
      trunkCapacity: '318 ลิตร (รวมชั้นใต้พื้น 61 ลิตร) / พับเบาะได้ 904 ลิตร + มี Frunk หน้าขนาดเล็ก 7 ลิตร (วางสายชาร์จหรือชุดปะยาง)',
      tailgateAndHood: 'ฝาท้ายไฟฟ้า / ฝากระโปรงหน้าโช้คคู่ + Frunk หน้าขนาดจิ๋ว 7 ลิตรพร้อมฝาปิด',
    },
    powerAndBattery: {
      drivetrain: 'ขับหลัง RWD (272 hp) หรือ ขับ 4 ล้อ AWD (428 hp) / ช่วงล่างหน้า MacPherson + หลังอิสระ Multi-link',
      powerTorque: '272 แรงม้า / 343 Nm (Single Motor) | 428 แรงม้า / 543 Nm (Twin Motor AWD)',
      accelTopSpeed: '0–100 กม./ชม. ใน 5.3 วิ (RWD) / 3.6 วิ (AWD) | Top Speed ล็อกที่ 180 กม./ชม.',
      battery: '69 kWh Gross / 64 kWh Useable (NMC)',
      realRange: 'วิ่งจริง ~380–420 กม. (Single Motor) / ~350–380 กม. (Twin Motor AWD)',
      charging: 'DC สูงสุด 153 kW (10–80% ~26.5 นาที) / AC 11 kW (3 เฟส) / ไม่มี V2L',
    },
    cabinAndTech: {
      screens:
        'จอกลางแนวตั้ง 12.3 นิ้วเพียงจอเดียว (ไม่มีจอเรือนไมล์เล็กหลังพวงมาลัย และไม่มี HUD) / ระบบ Google Built-in (มี Google Maps แท้ฝังในรถลื่นมาก + รองรับ Wireless Apple CarPlay แสดงบนจอกลาง)',
      roofAndMirrors: 'หลังคาทึบ (รุ่น Core) หรือ หลังคากระจก Panoramic (รุ่น Ultra ไม่มีม่านบังแดดไฟฟ้า) / กระจกมองข้างไร้กรอบ',
      seatsAndSteering:
        'ไม่มีปุ่มกด Start (นั่งเบาะเหยียบเบรกเข้าเกียร์ก้านคอพวงมาลัยขับได้เลย) / เบาะคู่หน้าปรับไฟฟ้า (แต่ไม่มีระบบเบาะเป่าลมระบายอากาศ และปุ่มเลื่อนกระจกหน้าต่างย้ายมาอยู่ตรงคอนโซลกลางใช้ร่วมกันหน้า-หลัง)',
      chargingPorts: 'แท่นชาร์จไร้สาย + USB-C 4 ช่อง (หน้า 2 / หลัง 2) + ช่อง 12V ท้ายรถ',
      cameraAndApp: 'กล้อง 360° 3D + ระบบช่วยจอดอัตโนมัติ Park Pilot Assist (รุ่น Ultra) / Volvo Cars App + Digital Key',
    },
    reviewsAndAudit: {
      pros: [
        'อัตราเร่งและช่วงล่างระดับรถสปอร์ตยุโรป (0–100 ใน 3.6–5.3 วินาที) ตัวรถกะทัดรัด 4.23 ม. ขับและจอดในกรุงเทพฯ คล่องตัวมาก',
        'ระบบ Google Maps Built-in แท้ในจอ 12.3 นิ้ว คำนวณเปอร์เซ็นต์แบตเมื่อถึงปลายทางแม่นยำ พร้อมลำโพง Harman Kardon Soundbar เสียงดีมาก',
      ],
      consThai: [
        'เบาะหลังแคบมากสำหรับรถราคา 1.5–1.89 ล้านบาท คนสูง 175+ ซม. นั่งหลังเข่าติดเบาะหน้า พนักพิงค่อนข้างชัน และไม่มีที่วางแขนกลางหลัง',
        'ไม่มีช่องแอร์สำหรับผู้โดยสารตอนหลัง (No rear air vents) และไม่มีเบาะเป่าลมคู่หน้า เวลาจอดตากแดดเมืองไทยคนนั่งหลังจะเย็นช้ามาก',
        'เก๊ะหน้า (Glovebox) ไม่ได้อยู่ฝั่งคนนั่ง แต่ย้ายมาเป็นช่องเล็กๆ ตรงกลางใต้หน้าจอ และไม่มีปุ่มเปิดที่ตัวเก๊ะ ต้องกดปุ่มเปิดเก๊ะผ่านหน้าจอสัมผัสเท่านั้น',
        'ไม่มีจอเรือนไมล์หลังพวงมาลัยและไม่มี HUD ต้องหันมองความเร็วที่ขอบบนของจอกลาง รวมถึงสวิตช์กระจกหน้าต่างมีแค่ 2 ปุ่มตรงกลางต้องกดสลับ REAR เวลาจะเปิดกระจกหลัง',
      ],
      consGlobalAndFixes: [
        'ประกาศสำคัญ: Volvo Car มีการเรียกตรวจสอบ/เปลี่ยนโมดูลแบตเตอรี่ฟรีในล็อตแบต NMC เพื่อความปลอดภัยสูงสุด (ควรเช็กกับศูนย์ Volvo ว่าคันที่รับมอบอัปเดตโมดูลและซอฟต์แวร์เรียบร้อยแล้ว)',
      ],
    },
    images: {
      front: 'https://imgcdn.zigwheels.my/large/gallery/roadtest/12/2466/volvo-ex30-front-angle-low-view-594777.jpg',
      rear: 'https://imgcdn.zigwheels.my/large/gallery/roadtest/12/2466/volvo-ex30-rear-angle-view-780446.jpg',
      dashboard: 'https://imgcdn.zigwheels.my/large/gallery/roadtest/12/2466/volvo-ex30-dashboard-view-413652.jpg',
      rearSeats: 'https://imgcdn.zigwheels.my/large/gallery/roadtest/12/2466/volvo-ex30-rear-seats-564111.jpg',
      trunkOpen: 'https://imgcdn.zigwheels.my/large/gallery/roadtest/12/2466/volvo-ex30-trunk-open-193395.jpg',
    },
  },
  {
    id: 'gac-hyptec-ht',
    name: 'GAC AION HYPTEC HT (Pro / Luxury Gull-Wing ประตูปีกนก)',
    brand: 'GAC AION (HYPTEC)',
    bodyType: 'Luxury Mid-to-Large SUV',
    origin: 'นำเข้า / เครือ GAC AION ประเทศไทย (มีโรงงานระยอง)',
    tier: 'Tier 1 (เครือ GAC AION ลงทุนโรงงานในไทย ศูนย์บริการขยายทั่วประเทศ)',
    trims: [
      {
        name: 'HYPTEC HT 620 Pro (ประตูเปิดปกติ)',
        listPrice: 1449000,
        promoPrice: 1349000,
        note: 'แคมเปญส่วนลด / ประตูหลังเปิดแบบปกติใช้งานง่ายในที่แคบ / แบต 83.3 kWh 800V / 340 แรงม้า / เบาะนวด+ที่พักเท้าหลัง',
      },
      {
        name: 'HYPTEC HT 620 Luxury Gull-Wing (ประตูปีกนกไฟฟ้า)',
        listPrice: 1749000,
        promoPrice: 1649000,
        note: 'ประตูหลังเปิดแบบปีกนกไฟฟ้า (Gull-Wing Doors) พร้อมเซนเซอร์กันชน 12 จุด + ประตูคู่หน้าดูดไฟฟ้า',
      },
    ],
    dimensions: {
      w_l_h: '1,920 x 4,935 x 1,700 มม. (SUV ไซซ์ใหญ่ยาวเกือบ 5 เมตร หรูหราภูมิฐาน)',
      wheelbase: '2,935 มม.',
      groundClearance: '165–170 มม.',
      turningRadius: '5.6 ม. (แคบเกินตัวเมื่อเทียบกับความยาวรถ 4.93 เมตร)',
      seating: '5 ที่นั่งระดับ First Class (เบาะหลังเอนได้ถึง 143 องศา มีที่วางพักเท้าพับออกจากหลังเบาะหน้า)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 60:40 / เบาะหลังเอนนอนได้ถึง 143° พร้อมที่พักเท้า (Ottoman Footrest) และโต๊ะพับหลังเบาะหน้า / สอดเท้าได้สบายมาก / มีที่วางแขนกลางใหญ่ + ช่องแอร์หลังที่เสา B เย็นทั่วถึง + USB-C',
      trunkCapacity: '670 ลิตร (ใหญ่มาก ใส่ถุงกอล์ฟได้ 3–4 ใบ) / พับเบาะได้ 1,802 ลิตร + มีช่องเก็บของหน้า (Frunk) 55 ลิตร',
      tailgateAndHood: 'ฝาท้ายไฟฟ้า (Power Tailgate) / ฝากระโปรงหน้าโช้คคู่ + Frunk หน้า 55 ลิตร (ใส่กระเป๋าเป้หรือสายชาร์จได้สบาย)',
    },
    powerAndBattery: {
      drivetrain: 'ขับเคลื่อนล้อหลัง (RWD) / ช่วงล่างหน้าปีกนกคู่ Double Wishbone + หลังอิสระ 5-Link',
      powerTorque: '340 แรงม้า (250 kW) / แรงบิด 430 Nm',
      accelTopSpeed: '0–100 กม./ชม. ใน 5.8 วิ / ความเร็วสูงสุด 183 กม./ชม.',
      battery: '83.3 kWh (GAC Magazine Battery 2.0 LFP สถาปัตยกรรม 800V)',
      realRange: 'วิ่งจริงในเมือง ~480–520 กม. / ทางไกล ~440–470 กม. (NEDC 620 กม.)',
      charging: 'สถาปัตยกรรม 800V ชาร์จเร็ว DC สูงสุด 280 kW (10–70% ใน 15 นาที) / AC 11 kW / V2L 3.3 kW',
    },
    cabinAndTech: {
      screens:
        'จอกลาง 14.6 นิ้ว + จอเรือนไมล์ดิจิทัล 8.8 นิ้ววางตำแหน่งสูงมองข้ามวงพวงมาลัย / รองรับ Apple CarPlay (แผนที่ขึ้นจอกลาง 14.6 นิ้ว ส่วนจอเรือนไมล์ 8.8 นิ้วแสดงข้อมูลขับขี่และกราฟิก ADAS)',
      roofAndMirrors:
        'หลังคากระจก Panoramic 2.6 ตร.ม. + มีม่านบังแดดไฟฟ้าปิดทึบได้จากโรงงานทุกรุ่นย่อย / กระจก Acoustic 2 ชั้นรอบคัน',
      seatsAndSteering:
        'ไม่มีปุ่มกด Start (เหยียบเบรกเข้าเกียร์ก้านคอพวงมาลัยขับได้เลย) / เบาะหนัง Nappa คู่หน้าปรับไฟฟ้า + เบาะเป่าลมระบายอากาศ อุ่นเบาะ และระบบนวดไฟฟ้า 10 จุดคู่หน้า',
      chargingPorts: 'แท่นชาร์จไร้สาย 50W + USB-C 60W หน้า-หลัง + ช่อง 12V',
      cameraAndApp: 'กล้องรอบคัน 360° + ลำโพง Dolby Atmos 22 ตำแหน่ง / สั่งงานเปิดแอร์และประตูผ่านแอป',
    },
    reviewsAndAudit: {
      pros: [
        'ความสบายเบาะหลังเป็นอันดับ 1 ในงบ 1.3–1.7 ล้านบาท: เบาะหลังเอนได้ 143 องศา มีที่พักเท้าและโต๊ะพับ คนตัวสูง 185 ซม. นั่งไขว่ห้างได้สบายมาก พร้อมม่านหลังคาไฟฟ้าจากโรงงาน',
        'ได้แบตเตอรี่ LFP 83.3 kWh บนสถาปัตยกรรม 800V ชาร์จ DC 280 kW ไวมาก มี Frunk หน้า 55 ลิตร และท้ายรถใหญ่ถึง 670 ลิตร',
      ],
      consThai: [
        'รุ่นท็อปประตูปีกนก (Gull-Wing) แม้จะเท่และก้าวขึ้นรถสะดวก แต่เวลาจอดในห้างไทยที่เพดานเตี้ยกว่า 2.2 เมตร หรือจอดชิดเสา/รถคันข้างๆ แม้มีเซนเซอร์กันชนแต่ต้องระวังและใช้เวลาเปิด-ปิดนานกว่ารุ่นประตูธรรรมดา (รุ่น Pro ประตูธรรมดาใช้งานในไทยสะดวกกว่าและประหยัดงบ 3 แสน)',
        'ช่วงล่างเซ็ตมาแนวนุ่มนวลเน้นความสบายผู้โดยสาร เวลาเข้าโค้งแรงๆ หรือเปลี่ยนเลนเร็วจะมีอาการโยนตัวตามสไตล์ SUV ไซซ์ใหญ่',
        'การปรับกระจกมองข้างและฟังก์ชันหลักต้องเข้าเมนูในหน้าจอสัมผัส และระบบเตือนความปลอดภัย ADAS ร้องเตือนค่อนข้างถี่ในถนนเมืองไทย',
      ],
      consGlobalAndFixes: [
        'หากต้องการรถครอบครัวเน้นคนนั่งหลังสบายสุด ชาร์จ 800V ไว และมีม่านหลังคาไฟฟ้า รุ่น 620 Pro ประตูธรรมดา (~1.349 ล้าน) คุ้มค่าและใช้งานจริงในห้างไทยไร้กังวลที่สุด',
      ],
    },
    images: {
      front: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/113/3706/aion-hyptec-ht-front-angle-low-view-830231.jpg',
      rear: 'https://upload.wikimedia.org/wikipedia/commons/2/23/Aion_Hyper_HT_002.jpg',
      dashboard: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/113/3706/aion-hyptec-ht-dashboard-view-983225.jpg',
      rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/113/3706/aion-hyptec-ht-rear-seats-631366.jpg',
      trunkOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/113/3706/aion-hyptec-ht-front-seats-241613.jpg',
    },
  },
  {
    id: 'gwm-ora-07',
    name: 'GWM ORA 07 (Long Range / Ultra / Performance AWD)',
    brand: 'GWM (ORA)',
    bodyType: 'D-Segment Fastback Coupe Sedan',
    origin: 'นำเข้า CBU (ทำตลาดโดย GWM ประเทศไทย)',
    tier: 'Tier 1 (เครือข่าย GWM Store & Partner Store ทั่วไทย)',
    trims: [
      {
        name: 'ORA 07 Long Range',
        listPrice: 1299000,
        promoPrice: 1049000,
        note: 'แคมเปญส่วนลดพิเศษ / ขับหน้า 204 แรงม้า / แบตใหญ่ 83.5 kWh / วิ่งไกล NEDC 640 กม.',
      },
      {
        name: 'ORA 07 Long Range ULTRA',
        listPrice: 1399000,
        promoPrice: 1149000,
        note: 'เพิ่มสปอยเลอร์หลังยกไฟฟ้าอัตโนมัติ / เบาะนวด+เป่าลมคู่หน้า / HUD / ลำโพง Infinity 11 ตัว / ฝาท้ายไฟฟ้า + ช่วยจอด IIP',
      },
      {
        name: 'ORA 07 Performance AWD (408 แรงม้า)',
        listPrice: 1499000,
        promoPrice: 1249000,
        note: 'ขับ 4 ล้อ AWD 408 แรงม้า 680 Nm / 0–100 ใน 4.3 วิ / ล้อ 19 นิ้ว + คาลิปเปอร์เบรกสีส้ม',
      },
    ],
    dimensions: {
      w_l_h: '1,862 x 4,871 x 1,500 มม. (ซีดาน Fastback ทรงสปอร์ตหรู ยาว 4.87 เมตร)',
      wheelbase: '2,870 มม.',
      groundClearance: '125–135 มม. (เตี้ยสไตล์รถสปอร์ตคูเป้ ควรชะลอเมื่อผ่านลูกระนาด)',
      turningRadius: '5.95 ม.',
      seating: '5 ที่นั่ง (พื้นที่วางขาหลังกว้างมาก แต่หลังคาท้ายลาดเตี้ยตามทรงคูเป้)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + พอร์ต USB หลัง (คนตัวสูงเกิน 175 ซม. นั่งหลังศีรษะจะเฉียดกระจกหลังคาที่ลาดลง)',
      trunkCapacity: '333 ลิตร / พับเบาะได้ 1,045 ลิตร (ไม่มีช่องเก็บของหน้า Frunk)',
      tailgateAndHood: 'ฝาท้ายไฟฟ้าพร้อมเตะเปิด (รุ่น Ultra/Performance) / ฝากระโปรงหน้าโช้คคู่ (ไม่มี Frunk หน้า)',
    },
    powerAndBattery: {
      drivetrain: 'ขับหน้า FWD (LR/Ultra) หรือ ขับ 4 ล้อ AWD (Performance) / ช่วงล่างหน้า MacPherson + หลังอิสระ Multi-link',
      powerTorque: '204 แรงม้า / 340 Nm (LR/Ultra) | 408 แรงม้า / 680 Nm (Performance AWD)',
      accelTopSpeed: '0–100 กม./ชม. ใน 7.9 วิ (LR) / 4.3 วิ (Performance) | Top Speed 170–180 กม./ชม.',
      battery: '83.5 kWh (SVOLT Ternary NMC)',
      realRange: 'วิ่งจริง ~480–520 กม. (Long Range / Ultra) / ~410–450 กม. (Performance AWD)',
      charging: 'DC สูงสุด 88 kW (30–80% ~32–35 นาที) / AC 6.6 kW / รองรับ V2L 3.3 kW',
    },
    cabinAndTech: {
      screens:
        'จอกลาง 12.3 นิ้ว + เรือนไมล์ดิจิทัลทรงกระบอก 3 วง 10.25 นิ้ว + จอ HUD (Ultra/Perf) / รองรับ Wireless Apple CarPlay & Android Auto (แผนที่ขึ้นจอกลาง 12.3 นิ้ว และลูกศรนำทางขึ้น HUD)',
      roofAndMirrors:
        'หลังคากระจก Panoramic Glass Roof ยาวถึงเบาะหลัง (ไม่มีม่านบังแดดไฟฟ้า) / ประตูไร้กรอบกระจกทั้ง 4 บาน + สปอยเลอร์หลังไฟฟ้า',
      seatsAndSteering:
        'ไม่มีปุ่มกด Start (นั่งเบาะเหยียบเบรกเข้าเกียร์ก้านคอพวงมาลัยขับได้เลย) / มีปุ่มหมุนโหมดขับขี่และปุ่มแอร์จริงบนคอนโซลกลางทรงรถสปอร์ต / เบาะคู่หน้าปรับไฟฟ้า + เบาะเป่าลมระบายอากาศและนวดไฟฟ้า (Ultra/Perf)',
      chargingPorts: 'แท่นชาร์จไร้สาย 50W + USB-A / USB-C หน้า-หลัง + ช่อง 12V',
      cameraAndApp: 'กล้อง 360° + ระบบช่วยจอดอัตโนมัติ 3 รูปแบบ (IIP) และถอยหลังอัตโนมัติตามรอยเดิม 50 ม. / GWM App',
    },
    reviewsAndAudit: {
      pros: [
        'ดีไซน์ Fastback Coupe สปอร์ตหรู มีสปอยเลอร์หลังไฟฟ้า ประตูไร้กรอบ และภายในคงปุ่มหมุนแอร์จริงใช้งานง่ายไม่ต้องละสายตาไปจิ้มจอ',
        'รุ่น Long Range ULTRA ได้แบตใหญ่ 83.5 kWh วิ่งทางไกลจริงได้ราว 500 กม. พร้อมออปชันเบาะนวด+เป่าลม และระบบถอยจอดอัตโนมัติครบในราคาโปร ~1.149 ล้าน',
      ],
      consThai: [
        'ความเร็วชาร์จ DC สูงสุดเพียง 88 kW และชาร์จบ้าน AC 6.6 kW ถือว่าช้าเมื่อเทียบกับความจุแบต 83.5 kWh และคู่แข่งในระดับราคาเกินล้าน',
        'แนวหลังคาท้ายลาดลงแบบคูเป้ทำให้กระจกบังลมหลังแคบมองหลังผ่านกระจกมองหลังได้น้อย และคนตัวสูงเกิน 175–178 ซม. นั่งเบาะหลังแล้วศีรษะชิดกระจกหลังคาที่ไม่มีม่านบังแดดไฟฟ้า',
        'ไม่มีช่องเก็บของหน้า (ไม่มี Frunk) ทั้งที่ฝากระโปรงหน้ายาว และวงเลี้ยวค่อนข้างกว้าง (5.95 ม.)',
      ],
      consGlobalAndFixes: [
        'รุ่น Long Range ULTRA เป็นรุ่นย่อยที่คุ้มที่สุดเพราะได้ทั้งระยะทางวิ่งไกลสุดและออปชันครบเท่ารุ่นท็อปในราคาที่ประหยัดกว่า',
      ],
    },
    images: {
      front: 'https://imgcdn.zigwheels.my/large/gallery/roadtest/121/2080/gwm-ora-07-front-angle-low-view-727228.jpg',
      rear: 'https://imgcdn.zigwheels.my/large/gallery/roadtest/121/2080/gwm-ora-07-rear-angle-view-978827.jpg',
      dashboard: 'https://imgcdn.zigwheels.my/large/gallery/roadtest/121/2080/gwm-ora-07-dashboard-view-478568.jpg',
      rearSeats: 'https://imgcdn.zigwheels.my/large/gallery/interior/121/2080/gwm-ora-07-front-seats-964078.jpg',
      trunkOpen: 'https://imgcdn.zigwheels.my/large/gallery/roadtest/121/2080/gwm-ora-07-trunk-open-closer-view-970833.jpg',
    },
  },
  {
    id: 'mg-maxus-7',
    name: 'MG MAXUS 7 (X 7-Seater Luxury Electric MPV)',
    brand: 'MG',
    bodyType: 'Luxury 7-Seater MPV (ประตูสไลด์ไฟฟ้าคู่)',
    origin: 'นำเข้า CBU (ทำตลาดโดย MG ประเทศไทย)',
    tier: 'Tier 1 (ศูนย์บริการ MG ครอบคลุมทั่วประเทศ)',
    trims: [
      {
        name: 'MG MAXUS 7 รุ่น X (7 ที่นั่ง Captain Seats)',
        listPrice: 1769000,
        promoPrice: 1399000,
        note: 'แคมเปญส่วนลดใหญ่เหลือ 1.399 ล้าน / ประตูสไลด์ไฟฟ้าซ้าย-ขวา / แบตใหญ่ 90 kWh / เบาะแถว 2 Captain Seat ปรับไฟฟ้า',
      },
    ],
    dimensions: {
      w_l_h: '1,885 x 4,907 x 1,768 มม. (MPV 7 ที่นั่งขนาดกำลังดี เข้าจอดห้างไทยง่ายกว่าตัวใหญ่ Maxus 9)',
      wheelbase: '2,975 มม.',
      groundClearance: '140–150 มม.',
      turningRadius: '5.9 ม.',
      seating: '7 ที่นั่ง (2+2+3 เบาะแถวสองแยกอิสระ Captain Seat นั่งสบายมาก แถวสามผู้ใหญ่นั่งได้จริง)',
    },
    rearAndCargo: {
      rearSeats:
        'เบาะแถว 2 แบบ Captain Seats ปรับและเลื่อนหน้า-หลังพร้อมที่วางแขน / เบาะแถว 3 พับแยก 60:40 / มีช่องแอร์เพดานแยกสำหรับแถว 2 และแถว 3 พร้อมแผงควบคุมแอร์หลังดิจิทัล เย็นทั่วทั้ง 3 แถว',
      trunkCapacity: '250–320 ลิตรเมื่อกางครบ 3 แถว / พับเบาะแถว 3 ได้พื้นที่ 760+ ลิตร (ไม่มีช่องเก็บของหน้า Frunk)',
      tailgateAndHood: 'ฝาท้ายไฟฟ้า (Power Tailgate) + ประตูข้างสไลด์ไฟฟ้าคู่ซ้าย-ขวา / ฝากระโปรงหน้าไม่มี Frunk',
    },
    powerAndBattery: {
      drivetrain: 'ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหน้า MacPherson Strut + หลังอิสระ Multi-link',
      powerTorque: '245 แรงม้า (180 kW) / แรงบิด 350 Nm',
      accelTopSpeed: '0–100 กม./ชม. ~8.5 วิ / ความเร็วสูงสุด 180 กม./ชม.',
      battery: '90.0 kWh (NMC Cube Battery)',
      realRange: 'วิ่งจริงในเมือง ~430–460 กม. / ทางไกล ~390–420 กม. (NEDC 570 กม.)',
      charging: 'DC สูงสุด 120 kW (30–80% ~30 นาที) / AC 11 kW (3 เฟส) / รองรับ V2L 6.6 kW (จ่ายไฟภายนอกแรงมาก)',
    },
    cabinAndTech: {
      screens:
        'จอคู่เชื่อมกัน 12.3 นิ้ว (เรือนไมล์ 12.3 นิ้ว + จอกลาง 12.3 นิ้ว ชิป Snapdragon 8155) / รองรับ Wireless Apple CarPlay & Android Auto (แผนที่ขึ้นจอกลาง 12.3 นิ้ว)',
      roofAndMirrors: 'หลังคากระจก Panoramic Sunroof เปิดรับลมได้ + มีม่านบังแดดไฟฟ้าปิดทึบจากโรงงาน / กระจกมองข้างพับไฟฟ้า',
      seatsAndSteering:
        'ไม่มีปุ่มกด Start (นั่งเบาะคนขับ เหยียบเบรก เข้าเกียร์ก้านคอพวงมาลัยขับได้เลย) / เบาะหนัง Nappa คู่หน้าปรับไฟฟ้า + เบาะคนขับมีเป่าลมระบายอากาศ',
      chargingPorts: 'แท่นชาร์จไร้สาย 50W + พอร์ต USB ครบทั้ง 3 แถวที่นั่ง + V2L ภายในรถ',
      cameraAndApp: 'กล้องรอบคัน 360° 3D + กระจกมองหลังดิจิทัล / สั่งงานผ่านแอป MG i-SMART',
    },
    reviewsAndAudit: {
      pros: [
        'รถตู้ MPV ไฟฟ้าแท้ 7 ที่นั่งรุ่นเดียวในงบ ~1.399 ล้านบาทที่ได้ประตูสไลด์ไฟฟ้าคู่ แบตใหญ่ 90 kWh ชาร์จ DC 120 kW และมีม่านหลังคาไฟฟ้าพร้อมแอร์เพดานเย็นฉ่ำครบ 3 แถว',
        'ขนาดตัวรถ (กว้าง 1.88 ม. ยาว 4.90 ม.) กะทัดรัดกว่า MPV ยักษ์ระดับ 5.2 เมตร ทำให้แม่บ้านหรือคนขับเองในชีวิตประจำวันเลี้ยวขึ้นตึกจอดรถห้างไทยได้ไม่เหนื่อย',
      ],
      consThai: [
        'เบาะแถว 2 เป็น Captain Seat ที่เน้นความกะทัดรัด (ไม่มีระบบนวดไฟฟ้าและไม่มีเบาะเป่าลมในแถว 2 เหมือนรุ่นพี่ Maxus 9 ที่ราคา 2.5 ล้าน)',
        'เมื่อกางเบาะแถว 3 นั่งเต็ม 7 คน พื้นที่เก็บสัมภาระท้ายรถจะเหลือวางกระเป๋าเดินทางใบใหญ่แนวตั้งได้ราว 2–3 ใบ และไม่มี Frunk หน้า',
        'ช่วงล่างเมื่อวิ่งตัวเปล่าไม่บรรทุกคนจะมีอาการตึงตังเล็กน้อย แต่พอนั่ง 4–6 คนจะนุ่มหนึบกำลังดี',
      ],
      consGlobalAndFixes: [
        'หลังปรับราคาโปรโมชันลงมาเหลือ 1.399 ล้านบาท กลายเป็น MPV ครอบครัว 7 ที่นั่งพร้อมประตูสไลด์ไฟฟ้าที่คุ้มค่าที่สุดในตลาดไทย',
      ],
    },
    images: {
      front: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3604/mg-maxus-7-front-angle-low-view-462906.jpg',
      rear: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3604/mg-maxus-7-front-side-view-913562.jpg',
      dashboard: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/19/3604/mg-maxus-7-dashboard-view-608949.jpg',
      rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/19/3604/mg-maxus-7-rear-seats-422573.jpg',
      trunkOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/19/3604/mg-maxus-7-trunk-open-closer-view-193073.jpg',
    },
  },
  {
    id: 'deepal-e07',
    name: 'Changan Deepal E07 (Multitruck SUV แปลงกระบะท้ายไฟฟ้า)',
    brand: 'Changan (Deepal)',
    bodyType: 'Large Multitruck SUV / Pickup Crossover',
    origin: 'นำเข้า CBU (เครือ Changan Thailand)',
    tier: 'Tier 1 (เครือข่ายศูนย์ Deepal / Changan ทั่วไทย)',
    trims: [
      {
        name: 'Deepal E07 Plus RWD (800V)',
        listPrice: 1699000,
        promoPrice: 1599000,
        note: 'ขับหลัง 342 แรงม้า / แบตใหญ่ 89.98 kWh 800V / ชาร์จ DC 240 kW / ท้ายรถสไลด์กระจกเปิดเป็นกระบะไฟฟ้า',
      },
      {
        name: 'Deepal E07 Performance AWD (598 แรงม้า + ถุงลม)',
        listPrice: 2099000,
        promoPrice: 1999000,
        note: 'มอเตอร์คู่ AWD 598 แรงม้า / 0–100 ใน 3.96 วิ / ช่วงล่างถุงลม Air Suspension ปรับสูง-ต่ำได้ + โช้ค CDC',
      },
    ],
    dimensions: {
      w_l_h: '1,996 x 5,045 x 1,695 มม. (ขนาดใหญ่ยักษ์ กว้างเกือบ 2 เมตร ยาวกว่า 5 เมตร)',
      wheelbase: '3,120 มม.',
      groundClearance: '183–227 มม. (รุ่น AWD ถุงลมยกสูงลุยน้ำได้ถึง 600 มม.)',
      turningRadius: '6.1 ม.',
      seating: '5 ที่นั่ง (เบาะคู่หน้า Zero Gravity เอนนอนพร้อมนวด เบาะหลังกว้างมาก)',
    },
    rearAndCargo: {
      rearSeats:
        'พับเบาะหลังราบเรียบเชื่อมกับพื้นกระบะท้ายเป็นห้องนอนแคมป์ปิ้งยาวเกือบ 2 เมตรได้ / มีผนังกระจกไฟฟ้ากั้นแยกห้องโดยสารกับกระบะท้าย / มีช่องแอร์หลัง + USB-C',
      trunkCapacity: '524 ลิตร (กดปุ่มสไลด์ฝาครอบกระจกหลังเปิดเป็นกระบะท้าย Open Bed ขนจักรยานหรือต้นไม้สูงได้) + มี Frunk หน้าใหญ่ถึง 131 ลิตร',
      tailgateAndHood: 'ฝาท้ายกระบะพับลงไฟฟ้า + หลังคาท้ายสไลด์เปิด-ปิดไฟฟ้า / ฝากระโปรงหน้าโช้คคู่ + Frunk หน้ายักษ์ 131 ลิตร',
    },
    powerAndBattery: {
      drivetrain: 'ขับหลัง RWD (342 hp) หรือ ขับ 4 ล้อ AWD (598 hp) / ช่วงล่างหน้า Double Wishbone + หลัง H-Arm Multi-link (รุ่น AWD ได้ช่วงล่างถุงลม Air Suspension)',
      powerTorque: '342 แรงม้า / 365 Nm (RWD) | 598 แรงม้า / 645 Nm (AWD)',
      accelTopSpeed: '0–100 กม./ชม. ใน 6.7 วิ (RWD) / 3.96 วิ (AWD) | Top Speed 201–210 กม./ชม.',
      battery: '89.98 kWh (CATL Ternary NMC 800V)',
      realRange: 'วิ่งจริง ~480–520 กม. (RWD) / ~440–480 กม. (AWD)',
      charging: 'สถาปัตยกรรม 800V ชาร์จ DC สูงสุด 240 kW (30–80% เพียง 15 นาที) / AC 11 kW / V2L 6.6 kW',
    },
    cabinAndTech: {
      screens:
        'จอกลาง 15.4 นิ้ว หมุนหันได้ + จอ AR-HUD 28.8 นิ้ว + จอความบันเทิงพับลงตรงที่บังแดดฝั่งคนนั่งหน้า 12.3 นิ้ว (รุ่น AWD, ไม่มีจอเรือนไมล์เล็กหลังพวงมาลัย) / Wireless Apple CarPlay & Android Auto',
      roofAndMirrors: 'หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า / กระจกท้ายสไลด์เปิดเป็นกระบะไฟฟ้า',
      seatsAndSteering:
        'ไม่มีปุ่มกด Start (เหยียบเบรกเข้าเกียร์ก้านคอพวงมาลัยขับได้เลย) / เบาะคู่หน้า Zero Gravity ปรับไฟฟ้า 14 ทิศ + เบาะเป่าลม อุ่นเบาะ และนวดไฟฟ้า',
      chargingPorts: 'แท่นชาร์จไร้สาย 50W + USB-C 60W + ปลั๊กไฟ 220V ในกระบะท้ายสำหรับสายแคมป์ปิ้ง',
      cameraAndApp: 'กล้อง 540° + ระบบช่วยจอดอัตโนมัติ รีโมทเลื่อนรถเข้า-ออกซอง / Deepal App',
    },
    reviewsAndAudit: {
      pros: [
        'รถ EV รูปแบบเดียวในไทยที่เป็นทั้ง SUV หรูและกดปุ่มสไลด์ฝาท้ายแปลงร่างเป็นรถกระบะท้ายเปิดโล่งได้จริง พร้อม Frunk หน้าใหญ่ถึง 131 ลิตร',
        'ระบบไฟ 800V ชาร์จ DC 240 kW (30–80% ใน 15 นาที) และรุ่น AWD ได้ช่วงล่างถุงลม Air Suspension + 598 แรงม้าในงบไม่เกิน 2 ล้าน',
      ],
      consThai: [
        'ขนาดตัวรถใหญ่มาก (กว้าง 1,996 มม. ยาว 5,045 มม.) ยาวล้นกรอบช่องจอดมาตรฐาน 5.0 เมตรของห้างไทย และขับในซอยแคบต้องระวังมุมเลี้ยว',
        'ไม่มีจอเรือนไมล์เล็กหลังพวงมาลัย (ใช้ AR-HUD แทน) และชุดกลไกสไลด์กระจกฝาท้ายมีความซับซ้อน ควรดูแลซีลยางกันน้ำสม่ำเสมอ',
      ],
      consGlobalAndFixes: [
        'ตอบโจทย์สายแคมป์ปิ้ง กอล์ฟ เซิร์ฟบอร์ด หรือคนที่อยากได้รถอเนกประสงค์ขนของลุยได้โดยยังได้ความหรูระดับรถผู้บริหาร',
      ],
    },
    images: {
      front: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Nevo_E07_001.jpg',
      rear: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Nevo_E07_004.jpg',
      dashboard: 'https://upload.wikimedia.org/wikipedia/commons/2/2b/Nevo_E07_003.jpg',
      rearSeats: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Nevo_E07_005.jpg',
      trunkOpen: 'https://upload.wikimedia.org/wikipedia/commons/b/b3/Nevo_E07_006.jpg',
    },
  },
  {
    id: 'hyundai-ioniq-5',
    name: 'Hyundai IONIQ 5 (Premium / Exclusive / N Line 800V)',
    brand: 'Hyundai',
    bodyType: 'Mid-Size Retro-Futuristic Crossover (C/D-SUV)',
    origin: 'นำเข้าเกาหลี / รุ่นประกอบเกรดภูมิภาค (ทำตลาดโดย Hyundai Mobility Thailand)',
    tier: 'Tier 1 (แบรนด์หลักระดับโลก มาตรฐานงานวิศวกรรมและศูนย์ Hyundai ทั่วไทย)',
    trims: [
      {
        name: 'IONIQ 5 Premium (58 kWh)',
        listPrice: 1699000,
        promoPrice: 1399000,
        note: 'แคมเปญส่วนลดพิเศษ / แบต 58 kWh 800V / 170 แรงม้า / 0–100 ใน 8.5 วิ / ชาร์จเร็ว Ultra-Fast 350 kW (10–80% ใน 18 นาที) / หลังคาทึบ',
      },
      {
        name: 'IONIQ 5 Exclusive (72.6 kWh)',
        listPrice: 1829000,
        promoPrice: 1549000,
        note: 'แบตใหญ่ขึ้น 72.6 kWh / 217 แรงม้า / 0–100 ใน 7.4 วิ / DC สูงสุด 350 kW / หลังคา Vision Roof ม่านไฟฟ้า + เบาะ Relaxation คู่หน้า + ลำโพง Bose',
      },
      {
        name: 'IONIQ 5 N Line (84 kWh MY2026 ประกอบไทย)',
        listPrice: 1699000,
        promoPrice: 1399000,
        note: 'โปรล็อตแรก 400 คัน 1.399 ล้าน (คันที่ 401–600: 1.449 ล้าน) / แบต 84 kWh / 228 แรงม้า / 0–100 ใน 7.4 วิ / DC 350 kW / Bluelink App + Wireless CarPlay + ใบปัดน้ำฝนหลัง',
      },
    ],
    dimensions: {
      w_l_h: '1,890 x 4,635–4,655 x 1,605 มม.',
      wheelbase: '3,000 มม. (ฐานล้อยาวถึง 3 เมตรเท่าลีมูซีน พื้นห้องโดยสารเรียบโล่ง)',
      groundClearance: '160 มม.',
      turningRadius: '5.99 ม. (ฐานล้อยาว 3 เมตรทำให้วงเลี้ยวค่อนข้างกว้าง)',
      seating: '5 ที่นั่ง (เบาะหลังเลื่อนหน้า-หลังและปรับเอนไฟฟ้าได้ พื้นที่วางขากว้างมาก)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 60:40 / เบาะหลังเลื่อนหน้า-หลังได้ 135 มม. และปรับเอนได้ / สอดเท้าได้สบายมาก / มีม่านบังแดดประตูหลังในตัว + ช่องแอร์หลังที่เสา B + ปลั๊กไฟบ้าน 220V ใต้เบาะหลัง',
      trunkCapacity: '527 ลิตร / พับเบาะได้ 1,587 ลิตร + มีช่องเก็บของหน้า (Frunk) 57 ลิตรพร้อมฝาปิด',
      tailgateAndHood: 'ฝาท้ายไฟฟ้า (Smart Power Tailgate) / ฝากระโปรงหน้าโช้คคู่ + Frunk หน้า 57 ลิตร',
    },
    powerAndBattery: {
      drivetrain: 'ขับเคลื่อนล้อหลัง (RWD) แพลตฟอร์ม E-GMP 800V / ช่วงล่างหน้า MacPherson + หลังอิสระ Multi-link',
      powerTorque: '170 แรงม้า / 350 Nm (58 kWh) | 217–228 แรงม้า / 350 Nm (72.6 / 84 kWh)',
      accelTopSpeed: '0–100 กม./ชม. ใน 8.5 วิ (58 kWh) | 7.4 วิ (72.6 / 84 kWh) | Top Speed 185 กม./ชม.',
      battery: '58.0 / 72.6 / 84.0 kWh (NMC 800V)',
      realRange: 'วิ่งจริง ~350–380 กม. (58 kWh) / ~430–460 กม. (72.6 kWh) / ~490–520 กม. (84 kWh)',
      charging: 'สถาปัตยกรรม 800V รองรับตู้ชาร์จ DC สูงสุด 350 kW (ชาร์จจริง ~220–240 kW 10–80% เพียง 18 นาที) / AC 11 kW / V2L 3.6 kW (ทั้งในรถและหัวแปลงนอกรถ)',
    },
    cabinAndTech: {
      screens:
        'จอคู่ 12.3 นิ้ว (เรือนไมล์ 12.3 นิ้ว + จอกลาง 12.3 นิ้ว) / รองรับ Apple CarPlay & Android Auto (รุ่นแรกใช้สาย รุ่น N Line MY2026 ไร้สาย แผนที่ขึ้นจอกลาง 12.3 นิ้ว และแสดงลูกศรนำทางบนเรือนไมล์)',
      roofAndMirrors: 'รุ่น Premium หลังคาทึบ / รุ่น Exclusive และ N Line ได้หลังคากระจก Vision Roof พร้อมม่านบังแดดไฟฟ้าปิดทึบจากโรงงาน',
      seatsAndSteering:
        'มีปุ่มกด Start/Stop จริงบนคอนโซล พร้อมปุ่มกดแอร์และปุ่มลัดจริงใช้งานง่ายมาก / เบาะคู่หน้า Relaxation Seat ปรับเอนนอนพร้อมที่รองน่องไฟฟ้า + เบาะเป่าลมระบายอากาศคู่หน้า / คอนโซลกลาง Universal Island เลื่อนหน้า-หลังได้ 140 มม.',
      chargingPorts: 'แท่นชาร์จไร้สาย + USB หน้า-หลัง + ปลั๊กไฟ 220V V2L ใต้เบาะหลังเสียบโน้ตบุ๊ก/เครื่องใช้ไฟฟ้าได้ทันที',
      cameraAndApp: 'กล้องรอบคัน 360° + กล้องแสดงภาพมุมอับสายตาบนหน้าปัดเวลาเปิดไฟเลี้ยว (BVM) + ถอยจอดด้วยรีโมท RSPA + Bluelink App (N Line MY2026)',
    },
    reviewsAndAudit: {
      pros: [
        'งานวิศวกรรม E-GMP 800V ชาร์จ DC 10–80% ใน 18 นาทีจริงที่ตู้ 300+ kW และคงปุ่มกดStart จริง + ปุ่มแอร์จริง พร้อมเก๊ะหน้าแบบลิ้นชักเลื่อนออกด้านหน้าขนาดใหญ่จุของได้เยอะมาก',
        'ฐานล้อยาว 3,000 มม. ทำให้ห้องโดยสารโปร่งสบาย มีม่านหลังคาไฟฟ้า ม่านประตูหลัง เบาะเป่าลม และ Frunk หน้า 57 ลิตร',
      ],
      consThai: [
        'ฐานล้อยาว 3 เมตรทำให้รัศมีวงเลี้ยวค่อนข้างกว้าง (5.99 ม.) เวลากลับรถหรือเลี้ยวในซอยแคบต้องตีวงเผื่อมากกว่า SUV ทั่วไป',
        'ในโฉมก่อนไมเนอร์เชนจ์ (Premium / Exclusive) ไม่มีใบปัดน้ำฝนกระจกหลังมาให้ เวลาฝนตกหนักฝุ่นโคลนเกาะกระจกหลังมองยาก (รุ่น N Line โฉมใหม่เพิ่มใบปัดน้ำฝนหลังมาให้แล้ว)',
        'ราคาป้ายเดิมค่อนข้างสูงกว่าคู่แข่งจีน แต่เมื่อได้ส่วนลดแคมเปญ 2–3 แสนบาททำให้คุ้มค่ามากสำหรับคนที่ต้องการแบรนด์ Hyundai',
      ],
      consGlobalAndFixes: [
        'ควรเช็กการอัปเดตซอฟต์แวร์ชุดควบคุมการชาร์จ ICCU ล่าสุดจากศูนย์ Hyundai (มีแคมเปญอัปเดตฟรีให้รถทุกล็อต)',
      ],
    },
    images: {
      front: 'https://imgcdn.zigwheels.my/large/gallery/exterior/23/1820/hyundai-ioniq-5-front-angle-low-view-756609.jpg',
      rear: 'https://imgcdn.zigwheels.my/large/gallery/exterior/23/1820/hyundai-ioniq-5-rear-angle-view-945518.jpg',
      dashboard: 'https://imgcdn.oto.com/large/gallery/interior/15/2605/hyundai-ioniq-5-dashboard-view-521170.jpg',
      rearSeats: 'https://imgcdn.zigwheels.my/large/gallery/interior/23/1820/hyundai-ioniq-5-front-seats-397538.jpg',
      trunkOpen: 'https://imgcdn.zigwheels.my/large/gallery/interior/23/1820/hyundai-ioniq-5-sunroof-moonroof-910016.jpg',
    },
  },
];

// Verified HTTP-200 side-profile / front-side angle URLs for all 52 EV models in the catalog
export const VERIFIED_SIDE_IMAGE_URLS: Record<string, string> = {
  'byd-atto-1': 'https://imgcdn.oto.com/large/gallery/exterior/177/3260/byd-atto-1-medium-angle-front-view-980346.jpg',
  'geely-ex2': 'https://upload.wikimedia.org/wikipedia/commons/6/6a/Geely_Xingyuan_003.jpg',
  'wuling-binguo-ev': 'https://imgcdn.oto.com/large/gallery/exterior/110/2845/wuling-binguo-ev-rear-cross-side-view-735695.jpg',
  'changan-lumin': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/112/3686/changan-lumin-l-dc-front-cross-side-view-436354.jpg',
  'wuling-air-ev': 'https://imgcdn.oto.com/large/gallery/exterior/110/2615/wuling-ev-front-side-view-934978.jpg',
  'neta-v-ii': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/111/3684/neta-v-ii-front-side-view-837475.jpg',
  'chery-q': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/118/3857/chery-q-front-angle-high-view-988221.jpg',
  'gac-aion-ut': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/113/3703/aion-ut-side-view-121538.jpg',
  'mg-urban': 'https://upload.wikimedia.org/wikipedia/commons/7/78/Baojun_Yunduo_001.jpg',
  'byd-dolphin': 'https://imgcdn.oto.com/large/gallery/exterior/177/2883/byd-dolphin-rear-cross-side-view-906101.jpg',
  'mg4-electric-my2026': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3458/mg-4-electric-front-side-view-416020.jpg',
  'nio-firefly': 'https://upload.wikimedia.org/wikipedia/commons/6/64/Firefly_EV_02_China_2025-04-19.jpg',
  'gwm-ora-good-cat-ckd': 'https://upload.wikimedia.org/wikipedia/commons/b/bf/ORA_Funky_Cat_1X7A7359.jpg',
  'jaecoo-5-ev': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/116/3842/jaecoo-5-ev-side-view-368939.jpg',
  'changan-nevo-q05': 'https://upload.wikimedia.org/wikipedia/commons/c/c4/Nevo_Q05_001.jpg',
  'byd-atto-2': 'https://imgcdn.zigwheels.my/large/gallery/exterior/124/2634/byd-atto-2-front-side-view-527960.jpg',
  'chery-v23': 'https://upload.wikimedia.org/wikipedia/commons/6/63/ICAR_V23_001.jpg',
  'leapmotor-b10': 'https://imgcdn.oto.com/large/gallery/exterior/199/3357/leapmotor-b10-front-side-view-497608.jpg',
  'leapmotor-b03x': 'https://upload.wikimedia.org/wikipedia/commons/5/5a/Leapmotor_A10_007.jpg',
  'omoda-c5-ev': 'https://imgcdn.oto.com/large/gallery/roadtest/153/2792/chery-omoda-e5-front-side-view-379696.jpg',
  'omoda-4-ev': 'https://imgcdn.oto.com/large/gallery/exterior/220/3387/omoda-o4-side-view-183144.jpg',
  'gwm-ora-5-plus-ev': 'https://upload.wikimedia.org/wikipedia/commons/d/d2/GWM_Ora_03_GT_DSC_0753.jpg',
  'mg-s5-ev': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3697/mg-s5-ev-front-side-view-324245.jpg',
  'vinfast-vf5': 'https://imgcdn.oto.com/large/gallery/exterior/180/2888/vinfast-vf-5-rear-cross-side-view-113183.jpg',
  'mg-zs-ev': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3403/mg-zs-ev-front-side-view-543367.jpg',
  'mg-es': 'https://upload.wikimedia.org/wikipedia/commons/2/2d/MG_5_EV_%28EP_22%29_%28front%29.jpg',
  'byd-atto-3-my2026': 'https://upload.wikimedia.org/wikipedia/commons/1/10/BYD_Atto_3_1X7A6494.jpg',
  'deepal-s05-bev': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/112/3693/changan-deepal-s05-side-view-305204.jpg',
  'geely-ex5-my2026': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/110/3678/geely-ex5-front-side-view-886335.jpg',
  'gac-aion-v': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/113/3704/aion-v-front-side-view-512245.jpg',
  'gac-aion-y-plus': 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Aion_Y_006.jpg',
  'leapmotor-c10': 'https://imgcdn.zigwheels.my/large/gallery/exterior/172/2404/leapmotor-c10-full-side-view-384394.jpg',
  'jaecoo-6-ev': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/116/3843/jaecoo-6-ev-side-view-200161.jpg',
  'neta-x': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/111/3682/neta-x-front-cross-side-view-722230.jpg',
  'byd-seal-6-ev': 'https://upload.wikimedia.org/wikipedia/commons/f/f4/BYD_Seal_06_GT_001.jpg',
  'xpeng-l03': 'https://upload.wikimedia.org/wikipedia/commons/4/48/XPeng_Mona_M03_002.jpg',
  'deepal-l07': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/112/3689/changan-deepal-l07-front-side-view-543955.jpg',
  'byd-m6': 'https://imgcdn.oto.com/large/gallery/exterior/177/3039/byd-m6-rear-cross-side-view-325727.jpg',
  'geely-riddara-rd6': 'https://upload.wikimedia.org/wikipedia/commons/a/a4/2024_Riddara_RD6_86_kWh_AWD.jpg',
  'byd-seal': 'https://imgcdn.oto.com/large/gallery/exterior/177/2882/byd-seal-rear-medium-side-view-498227.jpg',
  'byd-sealion-7': 'https://imgcdn.zigwheels.my/large/gallery/roadtest/124/2545/byd-sealion-7-rear-cross-side-view-187269.jpg',
  'deepal-s07': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/112/3691/changan-deepal-s07-front-side-view-828492.jpg',
  'xpeng-g6': 'https://imgcdn.zigwheels.my/large/gallery/exterior/138/2663/xpeng-g6-front-cross-side-view-527027.jpg',
  'tesla-model-3-highland': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/85/3744/tesla-model-3-front-side-view-927781.jpg',
  'tesla-model-y': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/85/3743/tesla-model-y-front-side-view-909528.jpg',
  'zeekr-x': 'https://imgcdn.zigwheels.my/large/gallery/exterior/175/2436/zeekr-x-front-side-view-813470.jpg',
  'volvo-ex30': 'https://imgcdn.zigwheels.my/large/gallery/exterior/12/2466/volvo-ex30-front-side-view-796242.jpg',
  'gac-hyptec-ht': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/113/3706/aion-hyptec-ht-front-side-view-108664.jpg',
  'gwm-ora-07': 'https://imgcdn.zigwheels.my/large/gallery/exterior/121/2080/gwm-ora-07-front-side-view-535093.jpg',
  'mg-maxus-7': 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3604/mg-maxus-7-front-side-view-913562.jpg',
  'deepal-e07': 'https://upload.wikimedia.org/wikipedia/commons/b/b8/Nevo_E07_002.jpg',
  'hyundai-ioniq-5': 'https://imgcdn.zigwheels.my/large/gallery/exterior/23/1820/hyundai-ioniq-5-full-side-view-164043.jpg',
};

// Model-specific deep practical audit overrides for tricky/noteworthy cases
const PRACTICAL_OVERRIDES: Record<string, Partial<EVPracticalAudit>> = {
  'tesla-model-3-highland': {
    frunkDetail: 'มี Frunk หน้าใหญ่ 88 ลิตร (ใส่กระเป๋าเป้ใบใหญ่ + สายชาร์จได้สบาย)',
    hoodAndTailgatePowerDetail:
      'ฝากระโปรงหน้าปลดล็อกไฟฟ้าผ่านหน้าจอหรือแอป Tesla (โช้คแก๊สคู่ช่วยยก แต่ตอนปิดต้องใช้สองมือกดลงให้เข้าล็อก) / ฝาท้ายไฟฟ้า Power Tailgate ปิดลงมาค่อนข้างไวและแน่น ตั้งความสูงได้ (ห้ามฝืนใช้มือดึงลงเอง)',
    startSystem:
      'ไม่มีปุ่ม Start และไม่มีก้านเกียร์ (เหยียบเบรกแล้วปัดเข้าเกียร์เดินหน้า-ถอยหลังบนหน้าจอสัมผัส 15.4 นิ้ว หรือกดปุ่มสำรองเหนือกระจกมองหลัง)',
    gloveboxDetail:
      'มีเก๊ะหน้าแบบแม่เหล็กไฟฟ้า ไม่มีปุ่มกดเปิดที่ตัวเก๊ะ (ต้องกดสั่งเปิดผ่านหน้าจอกลาง 15.4 นิ้ว หรือสั่งด้วยเสียง และตั้งรหัส PIN ล็อกเก๊ะได้)',
    mapDisplayDetail:
      'ไม่มีจอเล็กหลังพวงมาลัย และไม่รองรับ CarPlay แต่มี Google Maps แท้ในระบบ Tesla บนจอกลาง 15.4 นิ้วที่คำนวณเปอร์เซ็นต์แบตถึงปลายทางแม่นยำที่สุด',
    rearComfortAndAc:
      'มีช่องแอร์หลังพร้อมจอสัมผัส 8 นิ้ว แอร์เย็นฉ่ำ แต่เบาะหลังค่อนข้างเตี้ยและพื้นรถสูงทำให้คนสูง 178+ ซม. นั่งชันเข่าเล็กน้อย',
    rearAcControlDetail:
      'แอร์หลังปรับเองได้เต็มรูปแบบ! มีหน้าจอสัมผัส 8 นิ้วสำหรับผู้โดยสารตอนหลัง กดเปิด-ปิด ปรับความแรงพัดลม ทิศทางลม และดู YouTube/Netflix จากข้างหลังได้เลย',
    lowSlungAndClearanceDetail:
      'ตัวรถเตี้ย (138 มม.) และฐานล้อยาว 2,875 มม. เวลาขึ้น-ลงทางลาดห้างชันหรือข้ามลูกระนาดใหญ่ในหมู่บ้านเมื่อนั่ง 4–5 คน ต้องหยอดช้าๆ ระวังท้องรถครูด',
    pedalAndDriverErgonomics:
      'พื้นที่ขาคนขับโปร่งไม่ติดเข่าเพราะคอนโซลกลางไม่บาน แต่บังคับใช้ One-Pedal Driving (ถอนคันเร่งแล้วหน่วงเบรกแรงจนหยุดนิ่ง ปรับปิด Regen ไม่ได้) และไฟเลี้ยวเป็นปุ่มกดบนพวงมาลัยที่กดยากมากตอนกำลังหมุนพวงมาลัยในวงเวียน',
    adasAndDrivingAidsDetail:
      'Basic Autopilot (ACC + Autosteer ประคองเลน) นิ่งและแม่นยำมากบนทางด่วน แต่ไม่มีเซนเซอร์อัลตราโซนิกกะระยะ (ใช้กล้อง Tesla Vision แทน ซึ่งกะระยะเสา/กระถางเตี้ยๆ ไม่แม่นเท่าเซนเซอร์จริง) และไม่มีไฟเตือนมุมอับที่กระจกมองข้าง',
    softwareAndAppDetail:
      'ซอฟต์แวร์ลื่นที่สุดในตลาด อัปเดต OTA ถี่เหมือนไอโฟน / Tesla App เสถียรและเร็วที่สุด: สั่งเปิดแอร์ ตั้งโหมด Dog/Camp Mode, ดูกล้องรอบคันสดผ่านมือถือ (Live Sentry Mode), เปิด Frunk/ฝาท้าย, แชร์กุญแจมือถือ และขยับรถ (ถอยเข้า-ออกซองในรุ่น EAP/FSD) ได้ครบ / ข้อเสียคือการติดต่อศูนย์บริการต้องเปิด Ticket ในแอปเท่านั้น โทรคุยกับเจ้าหน้าที่ยาก',
    suspensionAndRideQuirks:
      'โฉม Highland ปรับโช้ค Frequency Selective Damping นุ่มและเงียบกว่าโฉมเก่ามาก ขับความเร็วสูงนิ่งคมกริบ ไม่ย้วยและไม่ตึงตังเหมือนรุ่นแรก',
    homeChargerCost:
      'ไม่แถมเครื่องชาร์จบ้าน! ต้องซื้อ Tesla Wall Connector (23,000 บ.) + ค่าเดินสายติดตั้งมาตรฐาน (9,000–16,000 บ.) รวมเตรียมงบ ~32,000–39,000 บาท',
  },
  'tesla-model-y': {
    frunkDetail: 'มี Frunk หน้าใหญ่ถึง 117 ลิตร (ใส่กระเป๋าเดินทาง Cabin 20 นิ้วได้)',
    hoodAndTailgatePowerDetail:
      'ฝากระโปรงหน้าปลดล็อกไฟฟ้าผ่านหน้าจอ/แอป Tesla พร้อมโช้คแก๊สคู่ / ฝาท้ายไฟฟ้า Power Liftgate บานใหญ่มาก ปิดลงมาเร็วและมีแรงกดช่วงล็อกกลอน ต้องระวังเพดานเตี้ยในคอนโด (ตั้งล็อกระดับความสูงฝาท้ายค้างไว้ได้)',
    startSystem: 'ไม่มีปุ่ม Start (ใช้มือถือเป็น Phone Key เดินขึ้นรถ เหยียบเบรก เข้าเกียร์ขับได้ทันที)',
    gloveboxDetail: 'มีเก๊ะหน้าแบบแม่เหล็กไฟฟ้า ไม่มีปุ่มกดที่ตัวเก๊ะ (ต้องกดปุ่มเปิดเก๊ะผ่านหน้าจอสัมผัส 15 นิ้ว)',
    mapDisplayDetail:
      'ไม่มีจอเล็กหลังพวงมาลัย แสดงแผนที่ Google Maps ในตัวรถบนจอกลาง 15 นิ้วขนาดใหญ่ (ไม่รองรับ CarPlay)',
    rearComfortAndAc:
      'มีช่องแอร์หลังเย็นเร็ว ตัวรถสูง 1.62 ม. เบาะหลังยกสูงโปร่งสบาย คนสูง 185 ซม. นั่งหัวไม่ติดและไม่ชันเข่า ปรับเอนพนักพิงได้',
    rearAcControlDetail:
      'โฉมปัจจุบันปรับทิศทางบานเกล็ดแอร์หลังได้ด้วยมือ (การปรับอุณหภูมิและความแรงลมต้องปรับจากจอกลางด้านหน้า หรือผ่านแอป Tesla บนมือถือ ส่วนโฉม Juniper มีจอหลัง 8 นิ้วให้ปรับเองได้)',
    lowSlungAndClearanceDetail:
      'ใต้ท้องสูง 167–172 มม. ผ่านลูกระนาดและทางลาดห้างไทยได้สบายกว่า Model 3 มาก ไม่ค่อยมีปัญหาขูดท้องรถ',
    pedalAndDriverErgonomics:
      'ตำแหน่งเบาะคนขับสูงโปร่งทัศนวิสัยดี พื้นที่หัวเข่ากว้างไม่เบียดคอนโซล แต่ระบบเบรก Regen บังคับแบบ One-Pedal หน่วงแรง ต้องเกร็งข้อเท้าเลี้ยงคันเร่งให้เนียนไม่อย่างนั้นคนนั่งหลังจะหัวทิ่มเมารถ',
    adasAndDrivingAidsDetail:
      'มี Basic Autopilot คุมความเร็วและประคองเลนบนทางด่วนได้เสถียรมาก แต่ใช้กล้องล้วน (Tesla Vision) ไม่มีเซนเซอร์กะระยะ ultrasonic และไม่มีไฟเตือนมุมอับที่กระจกมองข้าง (ต้องเหลือบดูภาพกล้องมุมอับบนจอกลางเวลาเปิดไฟเลี้ยว)',
    softwareAndAppDetail:
      'ซอฟต์แวร์และ Tesla App ดีที่สุดในกลุ่ม EV: สั่งเปิดแอร์ล่วงหน้า, ดูกล้องรอบคันสดผ่านมือถือ (Sentry Mode Live Camera), เช็กพิกัด GPS เรียลไทม์, ปลดล็อก Frunk/ฝาท้าย, ตั้งจำกัดความเร็ว Valet Mode ได้ครบโดยไม่หน่วง',
    suspensionAndRideQuirks:
      'ช่วงล่างเซ็ตมาค่อนข้างเฟิร์มติดแข็งตึงตังเวลาผ่านรอยต่อถนนคอนกรีตหรือฝาท่อในกรุงเทพฯ (โดยเฉพาะคันที่ใส่ล้อ 20 นิ้ว) แต่แลกมากับการเข้าโค้งความเร็วสูงที่คมและไม่โยนตัว',
    homeChargerCost:
      'ไม่แถมเครื่องชาร์จบ้าน! ต้องซื้อ Tesla Wall Connector + ค่าเดินสายติดตั้งเพิ่มเอง รวมงบ ~32,000–39,000 บาท',
  },
  'volvo-ex30': {
    frunkDetail: 'มี Frunk หน้าขนาดจิ๋ว 7 ลิตรพร้อมฝาปิด (พอเก็บสายชาร์จฉุกเฉินหรือชุดปะยาง)',
    hoodAndTailgatePowerDetail:
      'ฝากระโปรงหน้าโช้คแก๊สเปิดด้วยก้านดึงในรถ / ฝาท้ายไฟฟ้า (ในรุ่น Ultra; รุ่น Core เปิดมือ) ปุ่มกดปิดฝาท้ายอยู่ต่ำตรงกันชนหลัง และจังหวะฝาท้ายปิดลงมาค่อนข้างไว',
    startSystem: 'ไม่มีปุ่ม Start (พกคีย์การ์ด/Digital Key นั่งเบาะ เหยียบเบรก ดึงก้านเกียร์คอพวงมาลัยขับได้เลย)',
    gloveboxDetail:
      'ไม่มีเก๊ะฝั่งคนนั่ง! ย้ายเก๊ะมาเป็นช่องขนาดเล็กตรงกลางใต้จอกลาง และต้องกดปุ่มเปิดเก๊ะผ่านหน้าจอสัมผัส 12.3 นิ้ว',
    mapDisplayDetail:
      'ไม่มีจอเล็กหลังพวงมาลัย แสดงแผนที่ Google Maps Built-in แท้ (หรือ Wireless CarPlay) บนจอกลางแนวตั้ง 12.3 นิ้วจุดเดียว',
    rearComfortAndAc:
      'ไม่มีช่องแอร์หลัง (อาศัยแอร์หน้าเป่ามา) แดดเมืองไทยคนนั่งหลังเย็นช้า และเบาะหลังแคบ คนสูง 175+ ซม. นั่งเข่าติดเบาะหน้า',
    rearAcControlDetail:
      'ไม่มีช่องแอร์หลัง และไม่มีปุ่มปรับแอร์ด้านหลังเลย (ต้องให้คนหน้าเร่งแอร์จากจอกลางเป่าส่งมาข้างหลังอย่างเดียว)',
    lowSlungAndClearanceDetail:
      'ใต้ท้องสูง 165–171 มม. และระยะฐานล้อสั้น (2,650 มม.) ทำให้ขึ้นทางลาดชันและข้ามลูกระนาดได้คล่องตัว ไม่ขูดท้องรถ',
    pedalAndDriverErgonomics:
      'เบาะหน้าและตำแหน่งแป้นคันเร่ง-เบรกออกแบบตามสรีระยุโรป นั่งขับสบายมาก แต่ปุ่มเปิดกระจกหน้าต่างถูกย้ายไปไว้ตรงที่วางแขนคอนโซลกลาง และหากต้องการเปิดกระจกบานหลังต้องกดปุ่มสลับ "REAR" ก่อนทำให้กดผิดจังหวะบ่อย',
    adasAndDrivingAidsDetail:
      'ระบบความปลอดภัย Volvo Pilot Assist ครบมาก (ACC, Lane Change Assist, เตือนเปิดประตูชนมอเตอร์ไซค์, เบรกอัตโนมัติหน้า-หลัง) แต่เซนเซอร์红外จับสายตาคนขับ (Driver Alert) บนคอพวงมาลัยจู้จี้มาก หันมองจอกลางหรือหาวนิดเดียวก็ร้องเตือน',
    softwareAndAppDetail:
      'ใช้ระบบ Google Built-in โหลดแอป Google Maps / Spotify / YouTube ได้ในตัว แต่ซอฟต์แวร์ล็อตแรกมีบั๊กจอดำหรือปุ่มบนพวงมาลัยไม่ตอบสนองจนต้องอัปเดต OTA แก้ไข / แอป Volvo EX30 App สั่งเปิดแอร์ ล็อกรถ ดูสถานะชาร์จและพิกัดรถได้ แต่บางครั้งเชื่อมต่อช้ากว่าแอป Tesla',
    suspensionAndRideQuirks:
      'ช่วงล่างนุ่มหนึบแน่นซับแรงกระแทกดีเกินตัวและพวงมาลัยคมมาก แต่ในโหมดมอเตอร์คู่ 428 แรงม้า คันเร่งไวจัดจนผู้โดยสารเวียนหัวได้ถ้ากดคันเร่งไม่เนียน',
    homeChargerCost:
      'แคมเปญปกติแถม Volvo Wallbox พร้อมติดตั้งมาตรฐานฟรี (หากเดินสายเกินระยะโปรโมชัน คิดเพิ่ม ~350–500 บ./เมตร)',
  },
  'zeekr-x': {
    frunkDetail: 'มี Frunk หน้าขนาดเล็ก ~15–20 ลิตร (เหมาะเก็บสายชาร์จและอุปกรณ์ฉุกเฉิน)',
    hoodAndTailgatePowerDetail:
      'ฝากระโปรงหน้าโช้คแก๊สคู่ / ฝาท้ายไฟฟ้า Power Tailgate ทุกรุ่นย่อย เปิด-ปิดนุ่มนวล ตั้งระดับความสูงผ่านจอได้',
    startSystem: 'ไม่มีปุ่ม Start (นั่งเบาะคนขับ เหยียบเบรก เข้าเกียร์ก้านคอพวงมาลัยออกตัวได้ทันที)',
    gloveboxDetail:
      'ไม่มีเก๊ะหน้าแบบฝาเปิดฝั่งคนนั่ง! เปลี่ยนเป็นตะขอแขวนถุงไฟฟ้าและช่องวางกระเป๋าเปิดโล่งตรงคอนโซลกลางแทน',
    mapDisplayDetail:
      'รองรับ Wireless CarPlay/Android Auto แผนที่ขึ้นจอกลาง 14.6 นิ้วเต็มตา ส่วนจอเล็ก 8.8 นิ้วและ AR-HUD โชว์ลูกศรนำทาง/แผนที่รถ',
    rearComfortAndAc:
      'มีช่องแอร์หลังที่เสา B ซ้าย-ขวา (เย็นสบายตัว) พื้นที่เบาะหลังนั่งได้จริงดีกว่า EX30 คนสูง 178 ซม. นั่งไม่ติดหัว แต่ Legroom ระดับพอดีตัว',
    rearAcControlDetail:
      'มีช่องแอร์หลังอยู่ที่เสา B ซ้าย-ขวา ปรับทิศทางบานเกล็ดและเปิด-ปิดช่องลมด้วยมือได้ แต่ปรับอุณหภูมิหรือแรงพัดลมแยกเองจากเบาะหลังไม่ได้ (ต้องปรับจากจอกลางด้านหน้า)',
    lowSlungAndClearanceDetail:
      'ใต้ท้องสูง ~170 มม. ทรง B-SUV ยกสูงกำลังดี ข้ามลูกระนาดและทางลาดห้างไทยได้สบายไม่ติดท้อง',
    pedalAndDriverErgonomics:
      'คอนโซลกลางโปร่งโล่ง (ในรุ่น Standard คอนโซลไม่กั้นทึบ) ทำให้หัวเข่าขวาคนขับไม่เบียดคอนโซล แป้นคันเร่งและแป้นเบรกขนาดมาตรฐานเหยียบง่าย แต่การปรับกระจกมองข้างและพวงมาลัยต้องเข้าไปกดในหน้าจอแล้วใช้ปุ่มบนพวงมาลัยเลื่อน',
    adasAndDrivingAidsDetail:
      'ระบบ ZEEKR AD มีกล้องและเรดาร์ครบ (ACC, ALC เปลี่ยนเลนอัตโนมัติ, ถอยจอดอัตโนมัติ APA, กล้อง 360°) ทำงานนุ่มนวลกว่าแบรนด์จีนรุ่นประหยัด ไม่ค่อยกระชากพวงมาลัยแรง',
    softwareAndAppDetail:
      'ชิป Snapdragon 8155 จอลื่นมาก (รุ่น Flagship จอกลางสไลด์ไฟฟ้าไปฝั่งคนนั่งได้) / แอป ZEEKR App สั่งเปิดแอร์ ล็อก/ปลดล็อก เปิดฝาท้าย เช็กสถานะชาร์จและแชร์ Digital Key ได้ แต่ฟีเจอร์รีโมทขยับรถบางรายการต้องอยู่ในระยะ Bluetooth ใกล้ตัวรถ',
    suspensionAndRideQuirks:
      'ใช้พื้นฐาน SEA เดียวกับ Volvo EX30 แต่เซ็ตช่วงล่างให้นุ่มนวลและซับแรงกระแทกถนนไทยได้ดีกว่า เก็บเสียงลมและเสียงยางเงียบระดับรถยุโรป',
    homeChargerCost:
      'แถมฟรี VREMT Home Charger 7/11 kW พร้อมติดตั้งมาตรฐาน (เดินสายฟรี 30 เมตร เกินคิด ~300–450 บ./เมตร)',
  },
  'deepal-s07': {
    frunkDetail: 'มี Frunk หน้าใหญ่สะใจถึง 125 ลิตร (วางกระเป๋าเดินทาง 20 นิ้วในฝากระโปรงหน้าได้เลย)',
    hoodAndTailgatePowerDetail:
      'ฝากระโปรงหน้าโช้คแก๊สคู่ ยกเบาแรงมาก / ฝาท้ายไฟฟ้า Power Tailgate พร้อมตั้งระดับความสูงได้ (จังหวะปิดลงมาค่อนข้างไวและมีเสียงเตือนชัดเจน ห้ามใช้มือกดฝืนลงเอง)',
    startSystem: 'ไม่มีปุ่ม Start (นั่งเบาะ เหยียบเบรก ดึงก้านเกียร์คอพวงมาลัยลงขับได้เลย)',
    gloveboxDetail: 'มีเก๊ะเก็บของฝั่งคนนั่งหน้าแบบมือจับเปิดปกติ ใช้งานง่าย ไม่ต้องกดผ่านหน้าจอ',
    mapDisplayDetail:
      'ไม่มีจอเรือนไมล์เล็กหลังพวงมาลัย ใช้ AR-HUD ยิงความเร็วและลูกศรนำทางขึ้นกระจกหน้า ส่วนแผนที่ Google Maps (Wireless CarPlay) ขึ้นจอกลาง 15.6 นิ้ว',
    rearComfortAndAc:
      'มีช่องแอร์หลังพร้อมแผงปรับสัมผัส เย็นทั่วถึง เบาะหลังกว้างมาก พื้นเรียบ คนสูง 180+ ซม. นั่งสบายทั้งขาและพื้นที่เหนือศีรษะ',
    rearAcControlDetail:
      'แอร์หลังมีแผงควบคุมระบบสัมผัส (Touch Panel) อยู่หลังคอนโซลกลาง คนนั่งหลังกดปรับเปิด-ปิดแอร์后และสั่งเลื่อนเบาะคนนั่งหน้า (Boss Switch) จากข้างหลังได้เอง',
    lowSlungAndClearanceDetail:
      'ใต้ท้องสูง 165 มม. ผ่านลูกระนาดและทางลาดห้างได้ปกติ แต่ถ้าบรรทุกเต็ม 5 คนพร้อมของเต็มท้ายแล้วลงคอสะพานแรงๆ ด้วยโช้คเดิมที่นิ่ม อาจมีอาการยุบตัวเยอะ',
    pedalAndDriverErgonomics:
      'เบาะคนขับกว้างนั่งสบาย มีที่รองน่องปรับไฟฟ้า (ในรุ่นอัปเกรด) แป้นคันเร่งและเบรกขนาดปกติ แต่คอนโซลกลางทรงสะพานค่อนข้างกว้าง คนตัวใหญ่ที่ชอบนั่งกางเข่าขวาอาจแตะขอบคอนโซลกลางเล็กน้อย และปุ่มปรับแอร์/ปรับกระจกต้องกดในจอทั้งหมด',
    adasAndDrivingAidsDetail:
      'มี ADAS L2 ครบ (IACC, Lane Keep, Blind Spot, ถอยจอดอัตโนมัติ) แต่ผู้ใช้ไทยใน Pantip บ่นตรงกันว่าระบบ LKA ประคองเลนดึงพวงมาลัยสู้มือแรงเวลาขับทับเส้นจราจรเลือนๆ หรือจังหวะเบี่ยงหลบมอเตอร์ไซค์ จนหลายคนต้องกดปิดทุกครั้งที่ขึ้นรถ',
    softwareAndAppDetail:
      'ชิป Snapdragon 8155 จอ 15.6 นิ้วหันซ้าย-ขวาได้ ลื่นไหลดี แต่มีเคสเซนเซอร์กระจกมองข้างปรับองศาเพี้ยนบางจังหวะ / Deepal App สั่งเปิดแอร์ ล็อกรถ ดูสถานะแบตและพิกัด GPS ได้ แต่บางจังหวะแอปตื่นช้า (Latency 3–8 วินาที) เวลาจอดในอาคารอับสัญญาณ',
    suspensionAndRideQuirks:
      'จุดอ่อนหลักของล็อตปีแรกคือโช้คหลังเซ็ตมานิ่มย้วย เวลาวิ่งทางไกล 110+ กม./ชม. แล้วเจอคลื่นถนนจะมีอาการโยนตัวเด้งขึ้นลงจนคนนั่งหลังเวียนหัว (รุ่น MY2025–2026 ปรับโช้คให้เฟิร์มขึ้นแล้ว หรือเจ้าของหลายคนนิยมอัปเกรดโช้คแต่งเพิ่ม)',
    homeChargerCost:
      'แคมเปญส่วนใหญ่แถม Home Charger 7 kW พร้อมติดตั้งฟรี (เช็กโควตาสายไฟฟรี 20–30 เมตรกับเซลล์ หากบ้านต้องขอมิเตอร์ TOU เพิ่ม ~4,500–7,000 บ.)',
  },
  'deepal-l07': {
    frunkDetail: 'มี Frunk หน้าใหญ่ 71 ลิตร (ใส่กระเป๋าเป้หรือกระเป๋าเดินทางใบเล็กได้สบาย)',
    hoodAndTailgatePowerDetail:
      'ฝากระโปรงหน้าโช้คแก๊สคู่ / ฝาท้ายไฟฟ้าแบบ Fastback Liftback เปิดยกทั้งบานกระจกหลัง กว้างและหยิบของง่ายมาก (ต้องระวังเพดานเตี้ยเพราะฝาท้ายยกสูง)',
    startSystem: 'ไม่มีปุ่ม Start (นั่งเบาะ เหยียบเบรก เข้าเกียร์ก้านคอพวงมาลัยขับได้เลย)',
    gloveboxDetail: 'มีเก๊ะเก็บของฝั่งคนนั่งหน้าแบบมือเปิดปกติ',
    mapDisplayDetail:
      'ไม่มีจอเล็กหลังพวงมาลัย (ใช้ AR-HUD ยิงขึ้นกระจกหน้า) แผนที่ Google Maps จาก Wireless CarPlay ขึ้นจอกลางหมุนได้ 14.6 นิ้ว',
    rearComfortAndAc:
      'มีช่องแอร์หลัง พื้นที่วางขายาวมาก (ฐานล้อ 2.90 ม.) แต่หลังคาลาดสไตล์ Fastback คนสูงเกิน 178 ซม. พื้นที่เหนือศีรษะค่อนข้างพอดีและไม่มีม่านบังแดดหลังคาไฟฟ้า',
    rearAcControlDetail:
      'มีช่องแอร์หลังพร้อมแผงสัมผัสหลังคอนโซลกลาง ปรับเปิด-ปิดจากเบาะหลังได้',
    lowSlungAndClearanceDetail:
      'ตัวรถเตี้ย (150 มม.) และฐานล้อยาวถึง 2,900 มม. เวลาขึ้นทางลาดชันหรือข้ามลูกระนาดสูงต้องชะลอความเร็วเพื่อไม่ให้ใต้ท้องครูด',
    pedalAndDriverErgonomics:
      'ท่านั่งขับแบบสปอร์ตซีดานจมต่ำ แป้นคันเร่งและเบรกวางตำแหน่งดี แต่พื้นรถยกสูงขึ้นมาจากแบตเตอรี่ทำให้เวลาปรับเบาะต่ำสุดขาจะเหยียดแนวราบ',
    adasAndDrivingAidsDetail:
      'มีระบบช่วยขับขี่ IACC และกล้อง 540° ครบ แต่ระบบรักษารถให้อยู่ในเลน (LKA) ดึงพวงมาลัยค่อนข้างไวและแรงเหมือน S07 แนะนำตั้งเป็นเตือนสั่นแทนดึงกลับอัตโนมัติเมื่อขับในเมือง',
    softwareAndAppDetail:
      'จอกลาง 14.6 นิ้วชิป Snapdragon 8155 ลื่นไหล รองรับ Wireless CarPlay / สั่งเปิดแอร์ ล็อกรถ เช็กสถานะแบตผ่าน Deepal App ได้ (มีดีเลย์เล็กน้อยตอนปลุกรถจากโหมด Sleep)',
    suspensionAndRideQuirks:
      'จุดศูนย์ถ่วงต่ำกว่า S07 ทำให้เข้าโค้งนิ่งกว่า แต่ช่วงล่างหลังยังมีจังหวะเด้งยืดตัวเร็วเมื่อผ่านคอสะพานความเร็วสูง',
    homeChargerCost:
      'รถราคาโปรเคลียร์สต็อก (~8.99 แสน) ไม่แถม Home Charger แล้ว หากต้องซื้อ Wallbox ติดตั้งเองเตรียมงบ ~18,000–25,000 บาท',
  },
  'byd-seal': {
    frunkDetail: 'มี Frunk หน้า 53 ลิตร พร้อมฝาปิดกันฝุ่นเรียบร้อย',
    hoodAndTailgatePowerDetail:
      'ฝากระโปรงหน้าโช้คแก๊สคู่ช่วยยก / ฝาท้ายไฟฟ้า Power Tailgate เปิด-ปิดนุ่มนวลพร้อมตั้งความสูงได้',
    startSystem:
      'มีปุ่มกด Start/Stop จริงที่คอนโซลกลางข้างหัวเกียร์คริสตัล (คุ้นเคยเหมือนรถทั่วไป ไม่สับสนว่ารถดับหรือยัง)',
    gloveboxDetail: 'มีเก๊ะหน้าแบบมือเปิดปกติ แต่ตัวลิ้นชักค่อนข้างตื้น ใส่ของชิ้นหนาได้ไม่มาก',
    mapDisplayDetail:
      'รองรับ Wireless CarPlay/Android Auto แผนที่ Google Maps ขึ้นจอกลาง 15.6 นิ้วเต็มจอ (จอเล็ก 10.25 นิ้วหลังพวงมาลัยโชว์ข้อมูลขับขี่/ลูกศรนำทาง)',
    rearComfortAndAc:
      'มีช่องแอร์หลังแต่ตำแหน่งค่อนข้างต่ำ พื้นที่วางขากว้างแต่หลังคาลาดและพื้นรถสูงทำให้คนสูง 178+ ซม. นั่งชันเข่าและหัวใกล้กระจกหลังคา',
    rearAcControlDetail:
      'มีช่องแอร์หลังปรับทิศทางบานเกล็ดและเปิด-ปิดลมด้วยมือได้ แต่ไม่มีหน้าจอปรับอุณหภูมิแยกที่ด้านหลัง (ต้องสั่งปรับจากจอกลางด้านหน้า หรือสั่งงานด้วยเสียง "สวัสดี BYD")',
    lowSlungAndClearanceDetail:
      'ข้อควรระวังอันดับ 1! ใต้ท้องรถเตี้ยมาก (120–145 มม.) และฐานล้อยาว 2,920 มม. ผู้ใช้ไทยยืนยันว่าเวลาขึ้นทางลาดห้างชันหรือข้ามลูกระนาดสูงเมื่อนั่งเต็มคัน มีโอกาสครูดชายล่างหรือท้องรถง่าย ต้องหยอดเอียงช่วยและติดแผ่นการ์ดกันกระแทกใต้ท้อง',
    pedalAndDriverErgonomics:
      'เบาะสปอร์ตโอบกระชับมาก แป้นคันเร่งและแป้นเบรกขนาดมาตรฐาน ฟีลลิ่งเบรกเนียนเป็นธรรมชาติ แต่คอนโซลกลางค่อนข้างสูงและกว้าง คนตัวใหญ่อาจรู้สึกกระชับช่วงหัวเข่าขวา ส่วนช่องแอร์ด้านหน้าไม่สามารถเอามือปัดบานเกล็ดเองได้ ต้องเลื่อนทิศทางลมบนหน้าจอสัมผัสเท่านั้น!',
    adasAndDrivingAidsDetail:
      'มี ADAS ครบชุด (ACC, ELKA, BSD, RCTA, RCTB เบรกอัตโนมัติเมื่อถอยหลังมีรถตัด, DOW เตือนเปิดประตู) แต่ระบบ ELKA ดึงพวงมาลัยกลับค่อนข้างแรงเวลาเปลี่ยนเลนโดยไม่เปิดไฟเลี้ยว และมีเสียงเตือนจำกัดความเร็วที่ต้องกดปิดในจอ',
    softwareAndAppDetail:
      'จอหมุนได้ 15.6 นิ้วลื่นมาก รองรับสั่งงานเสียงภาษาไทย / แอป BYD App เสถียร: สั่งเปิดแอร์ล่วงหน้า (ตั้งอุณหภูมิได้), ล็อก/ปลดล็อกรถ, ดูสถานะแบต/เวลาชาร์จ, เช็กแรงดันลมยาง 4 ล้อ, ดูพิกัด GPS และใช้มือถือเป็น Digital Key (NFC/Bluetooth) ได้ / สิ่งที่ทำไม่ได้คือไม่มีโหมดดูภาพกล้องรอบคันสดผ่านมือถือ',
    suspensionAndRideQuirks:
      'โครงสร้าง CTB + ช่วงล่างหน้า Double Wishbone หลัง 5-Link (รุ่น AWD มีโช้ค FSD) เกาะถนนคมและแน่นที่สุดรุ่นหนึ่งในงบ 1–1.2 ล้าน ไม่ย้วยโยนตัว แต่จะรับรู้รอยต่อถนนชัดเจนกว่ารถ SUV',
    homeChargerCost:
      'แคมเปญ Rêver แถม Home Charger 7 kW พร้อมติดตั้งมาตรฐาน (เดินสายฟรีตามระยะโปร ~25–30 เมตร)',
  },
  'byd-sealion-7': {
    frunkDetail: 'มี Frunk หน้า 58 ลิตร พร้อมฝาปิด เก็บสายชาร์จและกระเป๋าได้สบาย',
    hoodAndTailgatePowerDetail:
      'ฝากระโปรงหน้าโช้คแก๊สคู่ / ฝาท้ายไฟฟ้าพร้อมระบบเตะเปิด (Kick Sensor) เปิด-ปิดสมูทและตั้งความสูงได้',
    startSystem: 'มีปุ่มกด Start/Stop จริงบนคอนโซลกลาง พร้อมปุ่มลัดควบคุมหลัก',
    gloveboxDetail:
      'มีเก๊ะหน้าแบบมือเปิดปกติ + ช่องวางกระเป๋าขนาดใหญ่ใต้คอนโซลกลาง (Floating Console)',
    mapDisplayDetail:
      'รองรับ Wireless CarPlay/Android Auto แผนที่ขึ้นจอกลาง 15.6 นิ้ว ส่วนจอเรือนไมล์ 10.25 นิ้วและ HUD โชว์ข้อมูลขับขี่และลูกศรนำทาง',
    rearComfortAndAc:
      'แอร์หลังเย็นฉ่ำ เบาะหลังกว้างมาก ปรับเอนได้ มีม่านหลังคาไฟฟ้าปิดทึบ คนสูง 185 ซม. นั่งหลังสบายไม่ติดหัวและไม่ชันเข่า',
    rearAcControlDetail:
      'มีช่องแอร์หลังปรับบานเกล็ดด้วยมือได้ (การปรับอุณหภูมิและแรงพัดลมควบคุมจากจอกลางหรือสั่งงานด้วยเสียงภาษาไทย)',
    lowSlungAndClearanceDetail:
      'แก้จุดอ่อนของ BYD Seal ได้หมดจด! ยกความสูงใต้ท้องขึ้นมาเป็น 157–163 มม. ผ่านลูกระนาดและทางลาดห้างไทยได้สบาย ไม่ต้องกลัวขูดท้อง',
    pedalAndDriverErgonomics:
      'ห้องโดยสารกว้างขวาง เบาะหนัง Nappa นั่งสบาย พวงมาลัย 4 ทิศทาง แป้นคันเร่ง-เบรกเหยียบเต็มเท้า และสำคัญมากคือ "ช่องแอร์ด้านหน้ากลับมาใช้มือจับปรับบานเกล็ดเองได้แล้ว" ไม่ต้องจิ้มปรับทิศทางลมในจอเหมือน BYD Seal',
    adasAndDrivingAidsDetail:
      'มีระบบช่วยขับขี่ ADAS ครบเต็มระบบ พร้อมกล้อง 360° คมชัด แต่ระบบเตือนออกนอกเลนยังมีจังหวะดึงพวงมาลัยสู้มือเมื่อขับบนถนนที่ตีเส้นซ้อนกัน',
    softwareAndAppDetail:
      'ใช้ชิปประมวลผลรุ่นใหม่ จอ 15.6 นิ้วลื่นมาก / เชื่อมต่อ BYD App สั่งเปิดแอร์ล่วงหน้า ล็อกรถ เช็กลมยาง เช็กสถานะชาร์จ พิกัด GPS และใช้ NFC/Bluetooth Digital Key ได้ครบ (จุดที่ผู้ใช้ Pantip เตือนให้ระวังคือมือจับเปิดประตูด้านในหากดึงกระชากแรงเกินไปมีเคสสลักพลาสติกหัก ซึ่งศูนย์เคลมเปลี่ยนให้)',
    suspensionAndRideQuirks:
      'ช่วงล่างหน้า Double Wishbone + หลัง 5-Link พร้อมโช้ค FSD ทุกรุ่นย่อย เซ็ตมาลงตัวระหว่างความนุ่มสบายของ SUV กับความหนึบแน่นเวลาวิ่งความเร็วสูง ไม่ย้วยเหมือน Atto 3',
    homeChargerCost: 'แถมฟรี Home Charger พร้อมบริการติดตั้งมาตรฐานจาก Rêver Automotive',
  },
  'xpeng-g6': {
    frunkDetail: 'ไม่มีช่องเก็บของหน้า (ไม่มี Frunk ใต้ฝากระโปรงหน้าเป็นชุดระบบแอร์และระบายความร้อน)',
    hoodAndTailgatePowerDetail:
      'ฝากระโปรงหน้าโช้คแก๊สคู่ (แต่เปิดไปก็ไม่มีช่องเก็บของ Frunk) / ฝาท้ายไฟฟ้า Power Tailgate เปิดกว้างและปิดลงมานุ่มนวล ตั้งระดับความสูงผ่านจอได้',
    startSystem: 'ไม่มีปุ่ม Start (เหยียบเบรกแล้วดึงก้านเกียร์คอพวงมาลัยลงเข้าเกียร์ D ขับได้เลย)',
    gloveboxDetail: 'มีเก๊ะหน้าฝั่งคนนั่งแบบมือจับเปิดปกติ ใช้งานสะดวกไม่ต้องกดผ่านหน้าจอ',
    mapDisplayDetail:
      'รองรับ Wireless Apple CarPlay & Android Auto แผนที่ขึ้นจอกลาง 14.96 นิ้วเต็มจอ ส่วนจอเล็ก 10.2 นิ้วหลังพวงมาลัยแสดงกราฟิก XPILOT 3D และลูกศรนำทาง',
    rearComfortAndAc:
      'มีช่องแอร์หลัง เบาะหลังปรับเอนพนักพิงได้มากถึง 38.4 องศา พื้นที่วางขากว้างมาก คนสูง 185 ซม. นั่งสบายไม่ติดหัว แต่หลังคากระจกไม่มีม่านไฟฟ้าในตัว (ต้องติดม่านเสริมหรือฟิล์มกันร้อนเกรดสูง)',
    rearAcControlDetail:
      'มีช่องแอร์หลังปรับทิศทางลมด้วยมือได้ (การปรับอุณหภูมิและแรงลมสั่งผ่านจอกลางด้านหน้า หรือแอปมือถือ)',
    lowSlungAndClearanceDetail:
      'ใต้ท้องสูง 160 มม. ข้ามลูกระนาดและขึ้นทางลาดห้างได้สบาย ไม่ติดท้องรถ',
    pedalAndDriverErgonomics:
      'พื้นที่ขาคนขับและคนนั่งหน้ากว้างโปร่ง ไม่ติดคอนโซล แป้นคันเร่งและแป้นเบรกไล่น้ำหนักเนียนมาก (โหมด X-Pedal หน่วงนุ่มนวลไม่หัวทิ่ม) แต่ไม่มีปุ่มปรับแอร์จริง และต้องปรับทิศทางช่องแอร์คู่หน้าผ่านหน้าจอสัมผัส',
    adasAndDrivingAidsDetail:
      'จุดเด่นที่สุดของรุ่น! ระบบ XPILOT 2.5 (ชิป NVIDIA Orin-X) ประคองเลน เปลี่ยนเลนอัตโนมัติเมื่อยกไฟเลี้ยว และถอยจอดอัตโนมัติ (Auto Park + สั่งเลื่อนรถเข้า-ออกซองนอกรถผ่านแอป) ทำงานฉลาดและนุ่มนวลทัดเทียม Tesla ไม่กระชากพวงมาลัยมั่ว',
    softwareAndAppDetail:
      'ระบบ Xmart OS (Snapdragon 8155) ลื่นไหลมาก / แอป XPENG App ความสามารถสูงมาก: สั่งเปิดแอร์ล่วงหน้า, ล็อก/ปลดล็อก, ดูสถานะชาร์จ 800V, และไฮไลต์คือสั่ง "เลื่อนรถเดินหน้า-ถอยหลังเข้าออกซองจอดแคบๆ" จากนอกรถผ่านแอปมือถือได้จริง!',
    suspensionAndRideQuirks:
      'โครงสร้างアルミ Die-casting + ช่วงล่างหน้า Double Wishbone หลัง Multi-link เซ็ตมานุ่มหนึบผู้ดี เก็บอาการบนถนนขรุขระได้ดีมาก ไม่ตึงตังเท่า Model Y และไม่ย้วยเท่า S07',
    homeChargerCost: 'แถมฟรี Wallbox Home Charger พร้อมบริการติดตั้งมาตรฐานจาก XPENG Thailand',
  },
  'gac-hyptec-ht': {
    frunkDetail: 'มี Frunk หน้า 55 ลิตร (ใส่กระเป๋าเดินทางใบเล็กหรือสายชาร์จได้แยกเป็นสัดส่วน)',
    hoodAndTailgatePowerDetail:
      'ฝากระโปรงหน้าโช้คแก๊สคู่ / ฝาท้ายไฟฟ้า Power Tailgate / รุ่น Luxury Gullwing ประตูหลังเปิดยกปีกนกไฟฟ้าพร้อมเรดาร์ 12 จุดกันชนสิ่งกีดขวาง (ต้องมีระยะห่างด้านข้าง ~34 ซม. และความสูงเพดาน ~2.3 ม. เวลาเปิดปิดประตูไฟฟ้าจะมีเสียงเตือนและกางออกด้วยความเร็วคงที่ ต้องระวังเพดานท่อคอนโดเตี้ย)',
    startSystem: 'ไม่มีปุ่ม Start (เหยียบเบรกเข้าเกียร์ก้านคอพวงมาลัยขับได้ทันที)',
    gloveboxDetail: 'มีเก๊ะหน้าฝั่งคนนั่งแบบมือจับเปิดปกติ บุกำมะหยี่ด้านในเรียบร้อย',
    mapDisplayDetail:
      'รองรับ Apple CarPlay แผนที่ขึ้นจอกลาง 14.6 นิ้วชัดเจน ส่วนจอเรือนไมล์ 8.8 นิ้ววางตำแหน่งสูงเหนือพวงมาลัยมองเห็นง่ายไม่โดนก้านพวงมาลัยบัง',
    rearComfortAndAc:
      'เบาะหลังนั่งสบายที่สุดในงบ 1.4–1.7 ล้าน! เอนได้ถึง 143 องศา มีที่วางพักเท้าพับออกจากหลังเบาะคนนั่งหน้า + โต๊ะพับอเนกประสงค์ + ช่องแอร์ที่เสา B เย็นฉ่ำ คนสูง 185 ซม. นั่งไขว่ห้างได้สบาย',
    rearAcControlDetail:
      'มีช่องแอร์หลังที่เสา B ซ้าย-ขวา ปรับบานเกล็ดแยกได้ (อุณหภูมิและแรงพัดลมควบคุมจากจอกลางด้านหน้า)',
    lowSlungAndClearanceDetail:
      'ใต้ท้องสูง 165–170 มม. ผ่านลูกระนาดและทางลาดห้างได้สบาย แต่ตัวรถกว้างถึง 1,920 มม. และยาว 4,935 มม. ต้องระวังเวลาจอดในช่องจอดแคบ',
    pedalAndDriverErgonomics:
      'เบาะหนัง Nappa นุ่มมากพร้อมระบบนวด 10 จุดและเป่าลมคู่หน้า พวงมาลัยทรงรี (Oval) ไม่บังจอเรือนไมล์ แป้นคันเร่งและเบรกนุ่มเนียนไม่กระชาก',
    adasAndDrivingAidsDetail:
      'มีระบบ ADAS L2 ครบชุด (ACC, Lane Keep, BSD, กล้อง 360°) ทำงานนุ่มนวลเน้นความสบายของผู้โดยสาร แต่ระบบเตือนออกนอกเลนในซอยแคบมีเสียงเตือนค่อนข้างถี่',
    softwareAndAppDetail:
      'จอกลาง 14.6 นิ้วชิป Snapdragon 8155 ลื่นไหลพร้อมลำโพง Dolby Atmos 22 ตัว / เชื่อมต่อแอป GAC AION App สั่งเปิดแอร์ ล็อกรถ เปิด-ปิดประตู/ฝาท้าย และเช็กสถานะแบตเตอรี่ได้',
    suspensionAndRideQuirks:
      'ช่วงล่างเซ็ตมาเน้นความนุ่มนวลซับแรงสั่นสะเทือนสไตล์รถผู้บริหาร นั่งหลังสบายมาก แต่เวลาเข้าโค้งแรงๆ ด้วยความเร็วสูงจะมีอาการโยนตัวของตัวถังบ้างตามธรรมชาติของโช้คนุ่ม',
    homeChargerCost: 'แถมฟรี Home Charger พร้อมบริการติดตั้งมาตรฐานจาก GAC AION Thailand',
  },
  'gwm-ora-07': {
    frunkDetail: 'ไม่มีช่องเก็บของหน้า (ไม่มี Frunk แม้ฝากระโปรงหน้าจะยาวตามทรงสปอร์ตคูเป้)',
    hoodAndTailgatePowerDetail:
      'ฝากระโปรงหน้าโช้คแก๊สคู่ (ไม่มี Frunk) / ฝาท้ายไฟฟ้าพร้อม Kick Sensor เตะเปิด + สปอยเลอร์หลังไฟฟ้า актив ยกตัวขึ้นอัตโนมัติที่ความเร็ว 70 กม./ชม.',
    startSystem: 'ไม่มีปุ่ม Start (นั่งเบาะ เหยียบเบรก หมุน/ดึงเกียร์ขับได้เลย)',
    gloveboxDetail: 'มีเก๊ะหน้าฝั่งคนนั่งแบบมือจับเปิดปกติ',
    mapDisplayDetail:
      'รองรับ Wireless Apple CarPlay & Android Auto แผนที่ขึ้นจอกลาง 12.3 นิ้ว ส่วนเรือนไมล์ทรงหลอด 3 วง 10.25 นิ้วและ HUD โชว์ข้อมูลขับขี่สไตล์รถสปอร์ตคลาสสิก',
    rearComfortAndAc:
      'มีช่องแอร์หลัง พื้นที่วางขายาวสบาย แต่ด้วยแนวหลังคาลาดทรง Fastback Coupe ทำให้คนสูงเกิน 175–178 ซม. นั่งเบาะหลังแล้วศีรษะจะเฉียดกระจกหลังคากว่าซีดานทั่วไป และไม่มีม่านบังแดดหลังคาไฟฟ้า',
    rearAcControlDetail:
      'มีช่องแอร์หลังพร้อมพอร์ต USB ปรับทิศทางบานเกล็ดด้วยมือได้ (แรงลมและอุณหภูมิปรับจากคอนโซลหน้าที่มีปุ่มหมุนแอร์จริง 3 วงใช้งานง่ายมาก)',
    lowSlungAndClearanceDetail:
      'ตัวรถเตี้ยมาก (125–135 มม.) และฐานล้อยาว 2,870 มม. ต้องระวังชายกันชนหน้าและใต้ท้องขูดเวลาขึ้นทางลาดห้างชันหรือข้ามลูกระนาดสูง',
    pedalAndDriverErgonomics:
      'จุดเด่นคือคอนโซลกลางทรง T-Shape มี "ปุ่มหมุนแอร์จริงและปุ่มโหมดขับขี่จริง" ใช้งานง่ายโดยไม่ต้องละสายตามองจอ แป้นคันเร่งและเบรกวางตำแหน่งดี แต่คอนโซลกลางทรงสูงโอบตัวคนขับทำให้คนขาใหญ่อาจรู้สึกกระชับที่หัวเข่าขวา',
    adasAndDrivingAidsDetail:
      'มีระบบช่วยขับขี่อัจฉริยะครบที่สุดรุ่นหนึ่ง (ACC, ถอยจอดอัตโนมัติ 3 รูปแบบ IIP, ระบบช่วยถอยหลังอัตโนมัติตามรอยเดิม 50 เมตร ARA, กล้อง 360°) ระบบช่วยจอดทำงานแม่นยำมาก',
    softwareAndAppDetail:
      'ชิป Snapdragon 8155 หน้าจอลื่นกว่ารุ่นน้อง Good Cat ชัดเจน / เชื่อมต่อ GWM App สั่งเปิดแอร์ล่วงหน้า ล็อก/ปลดล็อก ปิดหน้าต่าง เช็กสถานะชาร์จและพิกัด GPS ได้เสถียรดี',
    suspensionAndRideQuirks:
      'เซ็ตช่วงล่างนุ่มหนึบสไตล์ Grand Tourer ซับแรงกระแทกถนนไทยได้นุ่มนวลกว่า BYD Seal แต่ความคมในการมุดโค้งแรงๆ จะเป็นรอง Seal เล็กน้อย',
    homeChargerCost: 'แถมฟรี GWM Home Charger พร้อมติดตั้งมาตรฐาน (เดินสายฟรีตามระยะแคมเปญ)',
  },
  'mg-maxus-7': {
    frunkDetail: 'ไม่มีช่องเก็บของหน้า (ไม่มี Frunk เพราะหน้ารถสั้นตามทรงรถตู้ MPV)',
    hoodAndTailgatePowerDetail:
      'ฝากระโปรงหน้าเปิดมือสำหรับเซอร์วิส / ประตูสไลด์ไฟฟ้าคู่ซ้าย-ขวา + ฝาท้ายไฟฟ้า Power Tailgate (ประตูสไลด์ไฟฟ้ามีเซนเซอร์กันหนีบและเปิด-ปิดจากรีโมท/ปุ่มกดที่เสา B ได้สะดวกมาก)',
    startSystem: 'ไม่มีปุ่ม Start (นั่งเบาะคนขับ เหยียบเบรก ดึงก้านเกียร์คอพวงมาลัยขับได้เลย)',
    gloveboxDetail: 'มีเก๊ะหน้าฝั่งคนนั่งแบบมือจับเปิดปกติ พร้อมช่องเก็บของรอบคันเยอะมากตามสไตล์รถ MPV',
    mapDisplayDetail:
      'รองรับ Wireless Apple CarPlay & Android Auto แผนที่ขึ้นจอกลาง 12.3 นิ้ว ส่วนจอเรือนไมล์ 12.3 นิ้วเชื่อมติดกันแสดงข้อมูลขับขี่ชัดเจน',
    rearComfortAndAc:
      'แอร์เพดานเย็นฉ่ำครบทั้งแถว 2 และแถว 3! เบาะแถว 2 เป็น Captain Seat แยกอิสระมีทางเดินกลาง (Walk-through) หลังคาสูง 1.76 ม. คนตัวสูง 185+ ซม. นั่งสบายทุกแถว และมีม่านหลังคาไฟฟ้าปิดทึบกันแดด 100%',
    rearAcControlDetail:
      'แอร์หลังปรับเองได้แยกอิสระ! มีแผงควบคุมแอร์ดิจิทัลสำหรับผู้โดยสารตอนหลัง ปรับอุณหภูมิและความแรงพัดลมแอร์เพดานแยกจากข้างหลังได้เองโดยไม่ต้องรบกวนคนขับ',
    lowSlungAndClearanceDetail:
      'ใต้ท้องสูง 140–150 มม. พร้อมสเกิร์ตข้างทรง MPV เวลาขึ้นทางลาดชันมากเมื่อนั่งเต็ม 7 คนควรชะลอความเร็วไม่ให้กระแทก',
    pedalAndDriverErgonomics:
      'ตำแหน่งเบาะคนขับสูงทัศนวิสัยโปร่งเหมือนขับรถตู้พรีเมียม คอนโซลหน้าไม่บีบเข่า มีที่พักแขนแยกและเดินทะลุแถวหน้าได้สบาย แป้นคันเร่ง-เบรกเหยียบง่ายนุ่มเท้า',
    adasAndDrivingAidsDetail:
      'มีระบบความปลอดภัย ADAS มาตรฐาน Euro NCAP 5 ดาวครบ (ACC, AEB, LKA, BSD, DOW เตือนเปิดประตูสไลด์/ประตูหน้าเมื่อมีรถวิ่งมา, กล้อง 360° + กระจกมองหลังดิจิทัล)',
    softwareAndAppDetail:
      'ใช้ชิป Snapdragon 8155 หน้าจอ 12.3 นิ้วลื่นกว่า MG รุ่นประหยัด / เชื่อมต่อแอป MG i-SMART สั่งเปิดแอร์ ล็อกรถ เช็กแบตและพิกัด GPS ได้ (แต่แอป i-SMART บางจังหวะเชื่อมต่อช้า 5–10 วินาที)',
    suspensionAndRideQuirks:
      'ช่วงล่างหลังอิสระ Multi-link เมื่อขับคนเดียวตัวเปล่าจะรู้สึกตึงตังเล็กน้อย แต่พอนั่งผู้โดยสาร 4–7 คน น้ำหนักกดลงแล้วช่วงล่างจะนุ่มหนึบนิ่งสบายมาก',
    homeChargerCost: 'แถมฟรี MG Home Charger พร้อมติดตั้งมาตรฐานจาก MG ประเทศไทย',
  },
  'deepal-e07': {
    frunkDetail: 'มี Frunk หน้าใหญ่ยักษ์ถึง 131 ลิตร (ใส่กระเป๋าเดินทาง + อุปกรณ์แคมป์ปิ้งได้เต็มที่)',
    hoodAndTailgatePowerDetail:
      'ฝากระโปรงหน้าโช้คแก๊สคู่ / ฝาท้าย 2 ระบบ: กดปุ่มสไลด์ฝาครอบกระจกหลังเปิดโล่งเป็นกระบะท้ายไฟฟ้า + ฝาท้ายกระบะพับลงด้วยไฟฟ้า (กลไกซับซ้อนและเท่มาก ห้ามฝืนกดด้วยมือ)',
    startSystem: 'ไม่มีปุ่ม Start (เหยียบเบรกเข้าเกียร์ก้านคอพวงมาลัยขับได้เลย)',
    gloveboxDetail: 'มีเก๊ะหน้าฝั่งคนนั่งแบบปกติ พร้อมช่องเก็บของคอนโซลกลางขนาดใหญ่',
    mapDisplayDetail:
      'ไม่มีจอเรือนไมล์เล็กหลังพวงมาลัย ใช้จอ AR-HUD 28.8 นิ้วขนาดใหญ่ยิงข้อมูลและลูกศรนำทางขึ้นกระจกหน้า ส่วนแผนที่ Google Maps (Wireless CarPlay) ขึ้นจอกลาง 15.4 นิ้ว (รุ่น AWD มีจอ 12.3 นิ้วพับลงตรงที่บังแดดคนนั่งหน้าด้วย)',
    rearComfortAndAc:
      'มีช่องแอร์หลัง เบาะหลังกว้างมากระดับรถ D-SUV พับเบาะหลังเชื่อมกับกระบะท้ายเป็นเตียงนอนยาวเกือบ 2 เมตรได้ คนสูง 185 ซม. นั่งและนอนเหยียดขาได้สบาย พร้อมม่านหลังคาไฟฟ้า',
    rearAcControlDetail:
      'มีช่องแอร์หลังพร้อมแผงควบคุมสำหรับผู้โดยสารตอนหลัง ปรับแรงลมและสั่งงานผ่านจอหรือเสียงได้',
    lowSlungAndClearanceDetail:
      'ใต้ท้องสูงมาก 183–227 มม. (รุ่น AWD ช่วงล่างถุงลมยกสูง-โหลดต่ำได้ ลุยน้ำได้ถึง 600 มม.) หมดปัญหาขูดลูกระนาดหรือทางลาดชันโดยสิ้นเชิง',
    pedalAndDriverErgonomics:
      'เบาะคู่หน้า Zero Gravity ปรับไฟฟ้า 14 ทิศทางพร้อมนวดและเป่าลม นั่งสบายมาก แต่ตัวรถกว้างเกือบ 2 เมตร (1,996 มม.) และยาวกว่า 5 เมตร (5,045 มม.) คนขับต้องกะระยะซ้าย-ขวาในซอยแคบและช่องจอดห้างไทยให้คุ้นมือ',
    adasAndDrivingAidsDetail:
      'มีระบบช่วยขับขี่ครบชุดพร้อมกล้อง 540° และระบบช่วยจอดอัตโนมัติ + เลื่อนรถเข้า-ออกซองด้วยรีโมท ซึ่งจำเป็นมากสำหรับรถที่กว้างเกือบ 2 เมตร',
    softwareAndAppDetail:
      'ซอฟต์แวร์จอกลาง 15.4 นิ้วลื่นไหล สั่งปรับโหมดแคมป์ปิ้ง เปิด-ปิดฝาครอบกระบะท้าย และควบคุมช่วงล่างถุงลมผ่านหน้าจอ/แอป Deepal App ได้',
    suspensionAndRideQuirks:
      'รุ่น AWD ได้ช่วงล่างถุงลม Air Suspension + โช้คแปรผัน CDC นุ่มหนึบซับแรงกระแทกยอดเยี่ยมและปรับความสูงตัวรถได้ตามความเร็ว',
    homeChargerCost: 'แถมฟรี Home Charger พร้อมบริการติดตั้งมาตรฐานจาก Changan Thailand',
  },
  'hyundai-ioniq-5': {
    frunkDetail: 'มี Frunk หน้า 57 ลิตร พร้อมฝาปิดกันฝุ่น',
    hoodAndTailgatePowerDetail:
      'ฝากระโปรงหน้าโช้คแก๊สคู่ / ฝาท้ายไฟฟ้า Smart Power Tailgate (เดินถือของไปยืนท้ายรถพร้อมกุญแจ ฝาท้ายเปิดเองอัตโนมัติ และตั้งระดับความสูง/ความเร็วการเปิด-ปิดฝาท้ายในเมนูจอได้ 2 ระดับ)',
    startSystem: 'มีปุ่มกด Start/Stop จริงบนแผงคอนโซล พร้อมปุ่มกดแอร์จริงใช้งานง่าย',
    gloveboxDetail:
      'โดดเด่นมาก! เก๊ะหน้าเป็นแบบลิ้นชักเลื่อนออกแนวราบ (Drawer-type Glovebox) ลึกและใหญ่ ใส่กระเป๋าถือหรือโน้ตบุ๊กได้สบาย',
    mapDisplayDetail:
      'รองรับ Apple CarPlay & Android Auto แผนที่ขึ้นจอกลาง 12.3 นิ้ว และจอเรือนไมล์ 12.3 นิ้วแสดงข้อมูลนำทางชัดเจน',
    rearComfortAndAc:
      'มีช่องแอร์หลังที่เสา B + ม่านประตูหลัง + ม่านหลังคาไฟฟ้า เบาะหลังเลื่อนหน้า-หลังได้ 135 มม. และปรับเอนได้ ฐานล้อ 3 เมตรกว้างระดับรถผู้บริหาร คนตัวสูงนั่งสบายมาก',
    rearAcControlDetail:
      'มีช่องแอร์หลังที่เสา B ซ้าย-ขวา ปรับทิศทางบานเกล็ดและเปิด-ปิดลมด้วยมือได้ (อุณหภูมิและแรงพัดลมปรับจากแผงแอร์ด้านหน้าที่มีปุ่มแยกชัดเจน)',
    lowSlungAndClearanceDetail:
      'ใต้ท้องสูง 160 มม. ไม่เตี้ยขูดลูกระนาด แต่ฐานล้อยาวมากถึง 3,000 มม. ทำให้เวลากลับรถหรือขึ้นทางลาดวนในตึกจอดรถแคบๆ ต้องตีวงเลี้ยวเผื่อ (วงเลี้ยว 5.99 ม.)',
    pedalAndDriverErgonomics:
      'ออกแบบตามหลักสรีรศาสตร์ยอดเยี่ยม! คอนโซลกลาง Universal Island เลื่อนถอยหลังได้ 140 มม. พื้นหน้าโล่งเดินข้ามซ้าย-ขวาได้ ไม่ติดหัวเข่าขวาเลย แป้นคันเร่ง-เบรกขนาดใหญ่ และมี Paddle Shift หลังพวงมาลัยปรับระดับ Regen ได้ 4 ระดับ (ตั้งแต่ปล่อยไหลฟรี Level 0 ไปจนถึง i-Pedal หยุดสนิท)',
    adasAndDrivingAidsDetail:
      'ระบบ Hyundai SmartSense เสถียรและเป็นธรรมชาติมาก ไม่กระชากพวงมาลัยมั่ว พร้อมกล้อง Blind-Spot View Monitor (BVM) แสดงภาพวิดีโอมุมอับสายตาขึ้นบนจอเรือนไมล์ทันทีที่ยกก้านไฟเลี้ยว และถอยจอดด้วยรีโมทกุญแจ RSPA',
    softwareAndAppDetail:
      'ซอฟต์แวร์ Hyundai เสถียร ไม่ค้าง มีปุ่มลัดจริงให้กดครบ / รุ่น N Line MY2026 เพิ่มรองรับแอป Hyundai Bluelink สั่งเปิดแอร์-ล็อกรถผ่านมือถือและ Wireless Apple CarPlay แล้ว (ส่วนรุ่น Premium/Exclusive ล็อตนำเข้าเดิมสั่งเปิดแอร์และเลื่อนรถเดินหน้า-ถอยหลังผ่านรีโมทกุญแจ Smart Key)',
    suspensionAndRideQuirks:
      'ช่วงล่างเซ็ตมานุ่มสุขุมซับแรงกระแทกดีมาก เก็บเสียงเงียบ ไม่เด้งย้วย แต่เนื่องจากฐานล้อยาว 3 เมตร เวลาเปลี่ยนเลนกระชั้นชิดจะให้ความรู้สึกเป็นรถครอบครัวขนาดใหญ่มากกว่ารถสปอร์ตคล่องตัว',
    homeChargerCost: 'แถมฟรี Home Charger พร้อมบริการติดตั้งมาตรฐานจาก Hyundai Mobility Thailand',
    sunroofAndShadeDetail:
      'แยกตามรุ่นย่อย: รุ่น Premium เป็นหลังคาทึบ ส่วนรุ่น Exclusive และ N Line MY2026 ได้หลังคากระจก Vision Roof ขนาดใหญ่พร้อม "ม่านบังแดดไฟฟ้า (Electric Rollblind)" กดปุ่มเลื่อนเปิด-ปิดทึบกันแดดไทยได้ 100% ไม่ต้องติดม่านเสริม',
    doorHandleAndEntryDetail:
      'มือจับประตูด้านนอกแบบเรียบฝังตัวถัง (Flush Door Handles) ในรุ่น Exclusive/N Line กางออกด้วยมอเตอร์ไฟฟ้าอัตโนมัติเมื่อเดินถือรีกุญแจเข้าใกล้ (Auto Pop-out) ส่วนด้านในเป็นมือดึงกลไกปกติ ใช้งานง่ายแม้แบต 12V หมด',
    drivingModesAndAutopilotDetail:
      'มีปุ่ม Drive Mode จริงบนพวงมาลัย (Eco / Normal / Sport / Snow) + แป้น Paddle Shift ปรับ Regen 4 ระดับถึง i-Pedal หยุดสนิท / ระบบขับอัตโนมัติ Hyundai SmartSense (SCC Stop & Go ตามคันหน้า + LFA ประคองกลางเลนนิ่งมาก + HDA 2 ช่วยเปลี่ยนเลนอัตโนมัติเมื่อยกไฟเลี้ยวในรุ่นท็อป)',
    dashcamUsbAndSentryDetail:
      'จอกลาง 12.3 นิ้วคู่เรือนไมล์ 12.3 นิ้ว / ไม่มีกล้องบันทึก DVR และไม่มีโหมดบันทึกรอบคันตอนจอดจากโรงงานสเปกไทย อีกทั้งไม่มีช่อง USB ตรงกระจกมองหลัง ต้องเดินสายไฟกล้องหน้ารถเก็บขอบเสา A ลงมาเสียบพอร์ต USB/12V ที่คอนโซลหน้า',
    historicalBugsAndFixesDetail:
      'ปัญหาประจำรุ่นที่เคยพบทั่วโลกและในไทยคือ "กล่องควบคุมการชาร์จ ICCU (Integrated Charging Control Unit)" เสียหรือฟิวส์ขาดทำให้แบตลูกเล็ก 12V ไม่ชาร์จจนรถสตาร์ทไม่ติด — ปัจจุบัน Hyundai Thailand มีแคมเปญ Recall อัปเดตซอฟต์แวร์ ICCU และเปลี่ยนอะไหล่ชุดปรับปรุงให้ฟรี รวมถึงโฉม N Line MY2026 ประกอบไทยเพิ่มใบปัดน้ำฝนหลัง Bluelink และ Wireless CarPlay มาให้ครบแล้ว',
  },
  'lepas-l6-ev': {
    frunkDetail:
      'มี Frunk หน้าขนาด 38 ลิตร พร้อมฝาปิดกันฝุ่นเรียบร้อย (ใส่สายชาร์จฉุกเฉิน, สาย V2L หรือกระเป๋าเป้ใบเล็กแยกจากห้องโดยสารได้)',
    hoodAndTailgatePowerDetail:
      'ฝากระโปรงหน้าโช้คแก๊สคู่ (เปิดง่ายไม่หนัก) / ฝาท้าย: รุ่น Premium ได้ฝาท้ายไฟฟ้าอัตโนมัติตั้งระดับความสูงได้ ส่วนรุ่น Dynamic เป็นปลดล็อกไฟฟ้าและยกเปิดด้วยมือ (มีช่องเก็บของซ่อนใต้พื้นท้ายอีก 99 ลิตร)',
    startSystem:
      'ระบบไร้ปุ่มสตาร์ท (Sit-to-Start): พกกุญแจ Smart Keyless เดินขึ้นรถ เหยียบเบรกแล้วเข้าเกียร์ที่ก้านคอพวงมาลัยออกตัวได้ทันที และดับระบบอัตโนมัติเมื่อล็อกรถ',
    gloveboxDetail:
      'มีเก๊ะเก็บของฝั่งคนนั่งหน้าแบบมือจับเปิดปกติ พร้อมช่องเก็บของขนาดใหญ่ใต้คอนโซลกลางแบบลอยตัว (ใส่กระเป๋าสะพายหรือรองเท้าได้)',
    mapDisplayDetail:
      'รองรับ Apple CarPlay และ Android Auto แบบไร้สาย ขึ้นแผนที่ Google Maps เต็มจอกลางแนวตั้ง 13.2 นิ้ว (2K) ส่วนจอเรือนไมล์ 8.8 นิ้วหลังพวงมาลัยแสดงความเร็วและระบบ ADAS',
    rearComfortAndAc:
      'มีช่องแอร์หลังพร้อมพอร์ต USB-C + ที่วางแขนกลางหลัง + สอดปลายเท้าใต้เบาะหน้าได้สบาย · รุ่น Premium มีหลังคากระจก Panoramic พร้อมม่านบังแดดไฟฟ้าปิดทึบกันแดดไทยได้ 100% (รุ่น Dynamic หลังคาทึบไม่ร้อนหัว)',
    sunroofAndShadeDetail:
      'แยกชัดเจนตามรุ่นย่อย: รุ่น Dynamic (729,900 บ.) เป็นหลังคาเหล็กทึบกันความร้อน ส่วนรุ่น Premium (799,900 บ.) ได้หลังคากระจก Panoramic Sunroof พร้อมม่านบังแดดไฟฟ้าปิดทึบจากโรงงาน',
    doorHandleAndEntryDetail:
      'ประตูมีกรอบกระจกแข็งแรงเก็บเสียงดี + มือจับประตูด้านนอกแบบเรียบฝังตัวถังกางออกด้วยมอเตอร์ไฟฟ้าอัตโนมัติ (Flush Door Handles) เมื่อปลดล็อกรถ และมีก้านดึงกลไกด้านในเปิดได้แม้แบต 12V หมด',
    dashcamUsbAndSentryDetail:
      'จอกลาง 13.2 นิ้วมีฟังก์ชันกล้อง 360°/540° มองใต้ท้องรถ + ระบบ Sentry Mode บันทึกวิดีโอเหตุการณ์รอบตัวรถขณะจอด (แนะนำติดกล้องหน้าแยกเพื่อบันทึกระหว่างขับละเอียดขึ้น)',
    homeChargerCost:
      'แถมฟรี Home Charger พร้อมติดตั้ง + ประกันภัยชั้น 1 นาน 1 ปี + รับประกันแบตเตอรี่ตลอดอายุการใช้งาน (Lifetime Warranty) จาก LEPAS Thailand',
  },
  'gwm-ora-good-cat-ckd': {
    homeChargerCost:
      'แคมเปญปกติแถมฟรี GWM Home Charger 7 kW พร้อมติดตั้งมาตรฐาน (เดินสายฟรีตามระยะโปรโมชัน หากต้องอัปเกรดมิเตอร์ TOU การไฟฟ้ามีค่าใช้จ่าย ~4,500–7,000 บ.)',
  },
  'byd-m6': {
    sunroofAndShadeDetail:
      'แยกตามรุ่นย่อย: รุ่น Dynamic เป็นหลังคาทึบไม่ร้อนศีรษะ ส่วนรุ่นท็อป Extended ได้หลังคากระจก Panoramic พร้อม "ม่านบังแดดไฟฟ้า (Electric Sunshade)" ปิดทึบกันแดดไทยได้ 100%',
  },
  'byd-seal-6-ev': {
    sunroofAndShadeDetail:
      'แยกตามรุ่นย่อย: รุ่น Standard และ Dynamic เป็นหลังคาเหล็กทึบไม่ร้อนหัว ส่วนรุ่นท็อป Premium ได้หลังคากระจก Panoramic พร้อม "ม่านบังแดดไฟฟ้า (Electric Sunshade)" ปิดทึบจากโรงงาน',
    doorHandleAndEntryDetail:
      'ประตูมีกรอบกระจกแข็งแรงเก็บเสียงดี พร้อมมือจับประตูด้านนอกแบบดึงกึ่งเรียบตัวถัง (Semi-Flush Mechanical Pull Handle) ทนทานไม่ต้องกลัวมอเตอร์ค้าง และเปิดจากด้านใน-นอกได้ปกติแม้แบต 12V หมด',
  },
};

export function getEVPracticalAudit(car: EVModel): EVPracticalAudit {
  const override = PRACTICAL_OVERRIDES[car.id];
  const meta = getEVComputedMeta(car);

  // 1. Frunk detail
  const combinedCargo = `${car.rearAndCargo.trunkCapacity} ${car.rearAndCargo.tailgateAndHood}`;
  const positiveCargo = combinedCargo.replace(/ไม่มี[^/.·|)\n]*?(?:Frunk|ช่องเก็บของหน้า)/gi, '');
  const frunkLitersMatch = positiveCargo.match(/Frunk[^0-9]*?(\d+)\s*ลิตร/i);
  let frunkDetail: string;
  if (override?.frunkDetail) {
    frunkDetail = override.frunkDetail;
  } else if (frunkLitersMatch) {
    const liters = Number(frunkLitersMatch[1]);
    frunkDetail =
      liters >= 70
        ? `มี Frunk หน้าขนาดใหญ่ ${liters} ลิตร (ใส่กระเป๋าเดินทางใบเล็ก/ของมีกลิ่นแยกได้สบาย)`
        : `มีช่องเก็บของหน้า (Frunk) ${liters} ลิตร (เก็บสายชาร์จ/กระเป๋าเป้ได้)`;
  } else if (/มี\s*Frunk|มีช่องเก็บของหน้า/i.test(positiveCargo)) {
    frunkDetail = 'มีช่องเก็บของใต้ฝากระโปรงหน้า (Frunk) สำหรับเก็บสายชาร์จและของใช้';
  } else {
    frunkDetail =
      'ไม่มีช่องเก็บของหน้า (ไม่มี Frunk ใต้ฝากระโปรงหน้าเป็นห้องเครื่อง/ชุดระบายความร้อน)';
  }

  // 2. Front Hood & Rear Tailgate Power / Speed / Anti-Pinch Detail
  const tgText = car.rearAndCargo.tailgateAndHood;
  let hoodAndTailgatePowerDetail: string;
  if (override?.hoodAndTailgatePowerDetail) {
    hoodAndTailgatePowerDetail = override.hoodAndTailgatePowerDetail;
  } else {
    const hoodPart = /โช้คแก๊ส|โช้คคู่|โช้คไฮดรอลิก/.test(tgText)
      ? 'ฝากระโปรงหน้ามีโช้คแก๊สช่วยยก เปิดง่ายไม่ต้องค้ำไม้'
      : 'ฝากระโปรงหน้าเปิดมือแบบใช้ก้านไม้ค้ำยัน (ไม่มีไฟฟ้าและไม่มีโช้คแก๊ส)';

    let tailgatePart: string;
    if (/เตะเปิด|Kick\s*Sensor/i.test(tgText)) {
      tailgatePart =
        'ฝาท้ายไฟฟ้า Power Tailgate พร้อมเซนเซอร์เตะเปิด (Kick Sensor) และตั้งระดับความสูงได้ (มีระบบกันหนีบ แต่อย่าใช้มือกดฝืนปิดลงมาเองเพราะเฟืองมอเตอร์จะรูด)';
    } else if (/ฝาท้ายไฟฟ้า|Power\s*Tailgate|Power\s*Liftback|Power\s*Trunk/i.test(tgText)) {
      tailgatePart =
        'มีฝาท้ายไฟฟ้า Power Tailgate กดเปิด-ปิดด้วยปุ่ม/รีโมท/หน้าจอ (จังหวะปิดลงมาค่อนข้างไวพร้อมเสียงเตือน และมีเซนเซอร์กันหนีบซึ่งจะเด้งกลับเมื่อเจอแรงต้าน ห้ามใช้มือดึงกดลงเองแบบฝาธรรมดา)';
    } else if (/ระบบดูดไฟฟ้า/.test(tgText)) {
      tailgatePart = 'ประตูท้ายเปิดด้านข้างพร้อมระบบดูดไฟฟ้าปิดสนิทอัตโนมัติ (Soft-close)';
    } else {
      tailgatePart =
        'ฝาท้ายเปิด-ปิดด้วยมือธรรมดา (โช้คแก๊สช่วยผ่อนแรง ไม่มีมอเตอร์ไฟฟ้า จึงไม่ต้องกังวลเรื่องมอเตอร์ฝาท้ายเสียหรือปิดหนีบเร็วเกินไป)';
    }
    hoodAndTailgatePowerDetail = `${hoodPart} / ${tailgatePart}`;
  }

  // 3. Push Start vs Sit-to-Start (Brake-to-Ready)
  let startSystem: string;
  if (override?.startSystem) {
    startSystem = override.startSystem;
  } else if (/byd-|mg-zs-ev|mg-es|gac-aion-y-plus/.test(car.id)) {
    startSystem =
      'มีปุ่มกด Start/Stop จริงในห้องโดยสาร (กดเปิด-ปิดระบบรถชัดเจน คุ้นเคยง่ายสำหรับคนย้ายมาจากรถน้ำมัน)';
  } else if (
    /mg4-|mg-s5-|mg-urban|mg-maxus-|xpeng-|deepal-|changan-nevo|leapmotor-|zeekr-|omoda-|jaecoo-|gac-aion-v|gac-aion-ut|gac-hyptec|geely-|gwm-ora|neta-|nio-firefly|wuling-/.test(
      car.id
    )
  ) {
    startSystem =
      'ระบบไร้ปุ่มสตาร์ท (Sit-to-Start): พกกุญแจ/การ์ดขึ้นรถ เหยียบเบรกแล้วเข้าเกียร์ออกตัวได้ทันที และดับเครื่องอัตโนมัติเมื่อลงจากรถแล้วกดล็อก';
  } else {
    startSystem = 'มีระบบ Smart Entry พร้อมปุ่ม Start หรือเหยียบเบรกพร้อมขับทันที (Ready Mode)';
  }

  // 4. Glovebox (เก๊ะหน้า)
  let gloveboxDetail: string;
  if (override?.gloveboxDetail) {
    gloveboxDetail = override.gloveboxDetail;
  } else if (/wuling-air-ev|changan-lumin|chery-q/.test(car.id)) {
    gloveboxDetail =
      'ไม่มีเก๊ะหน้าแบบฝาปิด (เป็นช่องวางของเปิดโล่งและถาดวางของหน้าคอนโซลตามสไตล์รถ Micro EV)';
  } else if (/byd-atto-3/.test(car.id)) {
    gloveboxDetail =
      'มีเก๊ะเก็บของฝั่งคนนั่งหน้าแบบมือจับเปิดปกติ ขนาดลึกพอสมควร + ช่องเก็บของใต้คอนโซลกลาง';
  } else {
    gloveboxDetail =
      'มีเก๊ะเก็บของฝั่งคนนั่งหน้า (Glovebox) แบบมือจับเปิดปกติ ใช้งานง่ายไม่ต้องกดผ่านหน้าจอ + ช่องเก็บของใต้คอนโซลกลาง';
  }

  // 5. Map on small screen vs large screen
  const screensText = car.cabinAndTech.screens;
  let mapDisplayDetail: string;
  if (override?.mapDisplayDetail) {
    mapDisplayDetail = override.mapDisplayDetail;
  } else if (/ไม่มีเรือนไมล์/.test(screensText)) {
    mapDisplayDetail =
      'ไม่มีจอเล็กหลังพวงมาลัย (ใช้จอ AR-HUD ยิงลูกศรนำทางขึ้นกระจกหน้า) ส่วนแผนที่ Google Maps แสดงเต็มบนจอกลาง';
  } else if (/ไม่รองรับ\s*Apple\s*CarPlay|ไม่มี\s*CarPlay/i.test(screensText)) {
    mapDisplayDetail =
      'มีระบบแผนที่นำทางในตัวรถบนจอกลาง (ไม่รองรับ CarPlay จากโรงงาน ต้องใช้แอปในรถหรือกล่อง CarPlay Box เสริม)';
  } else if (/Wireless\s*Apple\s*CarPlay|ไร้สาย/i.test(screensText)) {
    mapDisplayDetail =
      'เชื่อมต่อ Google Maps / Apple Maps แบบไร้สายขึ้นจอกลางใหญ่ได้เต็มจอ ส่วนจอเล็กหลังพวงมาลัยแสดงข้อมูลขับขี่/ลูกศรนำทาง';
  } else {
    mapDisplayDetail =
      'รองรับการขึ้นแผนที่นำทางบนจอกลางขนาดใหญ่ ส่วนจอเล็กหลังพวงมาลัยแสดงความเร็ว สถานะแบต และระบบช่วยขับขี่';
  }

  // 6. Rear AC & Tall Passenger Comfort
  const rearText = car.rearAndCargo.rearSeats;
  const roofText = car.cabinAndTech.roofAndMirrors;
  let rearComfortAndAc: string;
  if (override?.rearComfortAndAc) {
    rearComfortAndAc = override.rearComfortAndAc;
  } else {
    const hasRearAc =
      /ช่องแอร์หลัง|แอร์เพดาน/.test(rearText) && !/ไม่มีช่องแอร์หลัง/.test(rearText);
    const acPart = hasRearAc
      ? 'มีช่องแอร์หลังเป่าแยก เย็นเร็วทั่วถึง'
      : 'ไม่มีช่องแอร์หลัง (อาศัยลมแอร์จากคอนโซลหน้าเป่ามา ตอนเที่ยงแดดจัดแถวหลังจะเย็นช้ากว่า)';
    const footPart = /สอดปลายเท้าใต้เบาะคู่หน้าไม่ได้|สอดเท้า.*ไม่ได้/.test(rearText)
      ? 'สอดปลายเท้าใต้เบาะหน้าไม่ได้เมื่อปรับเบาะหน้าต่ำสุด'
      : 'สอดปลายเท้าใต้เบาะหน้าได้ นั่งวางเท้าสบาย';
    const shadePart = /ไม่มีม่านบังแดดไฟฟ้า|ไม่มีม่าน/.test(roofText)
      ? 'หลังคากระจกไม่มีม่านไฟฟ้า (ควรติดฟิล์มกันร้อนเพิ่ม)'
      : /ม่านบังแดดไฟฟ้า|หลังคาทึบ/.test(roofText)
        ? 'หลังคามีม่านไฟฟ้าปิดทึบหรือเป็นหลังคาทึบ ไม่ร้อนศีรษะ'
        : '';
    rearComfortAndAc = [acPart, footPart, shadePart].filter(Boolean).join(' · ');
  }

  // 7. Can Rear Passengers Adjust Rear AC Themselves?
  let rearAcControlDetail: string;
  if (override?.rearAcControlDetail) {
    rearAcControlDetail = override.rearAcControlDetail;
  } else if (/ไม่มีช่องแอร์หลัง/.test(rearText)) {
    rearAcControlDetail =
      'ไม่มีช่องแอร์แถวหลังและไม่มีปุ่มปรับแอร์ด้านหลัง (ต้องให้คนนั่งหน้าช่วยเร่งพัดลมแอร์หน้าและหันบานเกล็ดกลางเป่าส่งมาข้างหลัง)';
  } else if (/แอร์เพดาน|แผงควบคุมแอร์หลัง|ปรับแอร์หลัง/.test(rearText)) {
    rearAcControlDetail =
      'มีช่องแอร์หลังพร้อมสวิตช์/แผงควบคุมให้คนนั่งหลังปรับความแรงพัดลมและทิศทางลมเองได้จากเบาะหลัง';
  } else {
    rearAcControlDetail =
      'มีช่องแอร์หลังตรงท้ายคอนโซลกลาง คนนั่งหลังเอามือปรับทิศทางบานเกล็ดซ้าย-ขวา/ขึ้น-ลง และหมุนเปิด-ปิดช่องลมเองได้ แต่การปรับอุณหภูมิและความแรงพัดลมรวมต้องปรับจากหน้าจอกลางด้านหน้า';
  }

  // 8. Low-Slung Car / Ground Clearance / Speed Bump Scraping Risk
  const gcText = car.dimensions.groundClearance;
  const gcNumMatch = gcText.match(/(\d{3})/);
  const gcMm = gcNumMatch ? Number(gcNumMatch[1]) : 150;
  let lowSlungAndClearanceDetail: string;
  if (override?.lowSlungAndClearanceDetail) {
    lowSlungAndClearanceDetail = override.lowSlungAndClearanceDetail;
  } else if (gcMm <= 135) {
    lowSlungAndClearanceDetail = `ตัวรถค่อนข้างเตี้ยมาก (${gcText}) เมื่อนั่งเต็ม 4–5 คนความสูงจะลดลงอีกราว 15–20 มม. เวลาข้ามลูกระนาดสูงในหมู่บ้านหรือขึ้น-ลงทางลาดห้างชันต้องหยอดช้าๆ ระวังชายกันชนหน้าและแผ่นปิดใต้ท้องขูด`;
  } else if (gcMm <= 155) {
    lowSlungAndClearanceDetail = `ความสูงใต้ท้องระดับปานกลาง (${gcText}) ขับในเมืองและขึ้นห้างทั่วไปได้ปกติ แต่ถ้าบรรทุกผู้โดยสารเต็มคันแล้วเจอทางลาดชันหักศอกหรือน้ำท่วมขังเกินครึ่งล้อควรชะลอหยอด`;
  } else {
    lowSlungAndClearanceDetail = `ทรงยกสูง (${gcText}) มีระยะห่างใต้ท้องและมุมปะทะหน้าโปร่ง ข้ามลูกระนาดสูง ทางขรุขระ และลุยน้ำรอระบายในกรุงเทพฯ ได้มั่นใจ ไม่ค่อยมีปัญหาขูดท้องรถ`;
  }

  // 9. Accelerator / Brake Pedal Size & Driver Knee Room / Cockpit Ergonomics
  const steerText = car.cabinAndTech.seatsAndSteering;
  let pedalAndDriverErgonomics: string;
  if (override?.pedalAndDriverErgonomics) {
    pedalAndDriverErgonomics = override.pedalAndDriverErgonomics;
  } else if (/wuling-air-ev|changan-lumin|chery-q/.test(car.id)) {
    pedalAndDriverErgonomics =
      'แป้นคันเร่งและแป้นเบรกมีขนาดค่อนข้างเล็กและวางชิดกันตามความกว้างตัวถังรถจิ๋ว (คนเท้าใหญ่เบอร์ 43+ ควรลองเหยียบจริงก่อน) พวงมาลัยปรับได้ 2 ทิศทาง (ขึ้น-ลง ดึงเข้าหาตัวไม่ได้) แต่ไม่มีคอนโซลกลางกั้นทำให้ช่วงหัวเข่าไม่ติด';
  } else if (/byd-atto-1|neta-v-ii|vinfast-vf5/.test(car.id)) {
    pedalAndDriverErgonomics =
      'แป้นคันเร่งและเบรกขนาดกะทัดรัดน้ำหนักเบา พื้นที่ฝั่งคนขับโปร่งพอดีตัวสำหรับคนเอเชีย แต่พวงมาลัยในรุ่นเริ่มต้นปรับได้ 2 ทิศทาง (ขึ้น-ลง) และเบาะคนขับรองรับต้นขาค่อนข้างสั้นเมื่อขับทางไกลเกิน 2 ชม.';
  } else if (/mg4-electric/.test(car.id)) {
    pedalAndDriverErgonomics =
      'ตำแหน่งนั่งขับสปอร์ตและแป้นคันเร่ง-เบรกตอบสนองไวแม่นยำ แต่ "ถาดยื่นวางเกียร์และชาร์จมือถือตรงคอนโซลกลาง" ยื่นออกมาค่อนข้างเหลี่ยม คนขับที่ชอบวางขาขวาพิงคอนโซลอาจโดนขอบถาดกดหน้าแข้ง/หัวเข่าขวาได้';
  } else {
    const fourWay = /4\s*ทิศ/.test(steerText)
      ? 'พวงมาลัยปรับได้ 4 ทิศทาง (ขึ้น-ลง-เข้า-ออก) ปรับหาท่านั่งที่ถนัดได้ง่าย'
      : 'พวงมาลัยปรับระดับขึ้น-ลงได้';
    pedalAndDriverErgonomics = `แป้นคันเร่งและแป้นเบรกขนาดมาตรฐาน ระยะห่างแป้นเหยียบปลอดภัยไม่ชิดกันเกินไป / ${fourWay} คอนโซลกลางไม่บีบหัวเข่าขวา และปรับระดับการหน่วงเบรก (Regen) ได้หลายระดับผ่านหน้าจอเพื่อให้ถอนคันเร่งแล้วไม่หัวทิ่ม`;
  }

  // 10. ADAS Driving Aids (Missing vs Included & Lane Keep Steering Tug Quirks)
  const trimNotes = car.trims.map((t) => `${t.name}: ${t.note}`).join(' | ');
  let adasAndDrivingAidsDetail: string;
  if (override?.adasAndDrivingAidsDetail) {
    adasAndDrivingAidsDetail = override.adasAndDrivingAidsDetail;
  } else if (/ไม่มีระบบช่วยขับขี่\s*ADAS|ไม่มี\s*ADAS/i.test(trimNotes + ' ' + car.reviewsAndAudit.consThai.join(' '))) {
    if (car.trims.length > 1 && /ADAS|ACC/.test(trimNotes)) {
      adasAndDrivingAidsDetail =
        'ระวังรุ่นย่อยเริ่มต้น! รุ่นเริ่มต้นถูกตัดระบบช่วยขับขี่ ADAS ออก (ได้แค่ Cruise Control ธรรมดาหรือไม่มีระบบช่วยเบรกฉุกเฉิน AEB) ต้องซื้อรุ่นท็อปถึงจะได้ ACC Stop & Go และระบบช่วยคุมเลน';
    } else {
      adasAndDrivingAidsDetail =
        'ไม่มีระบบช่วยขับขี่อัจฉริยะ ADAS (ไม่มี Adaptive Cruise Control แปรผันความเร็ว และไม่มีระบบช่วยดึงพวงมาลัย/เบรกฉุกเฉินอัตโนมัติ เน้นผู้ขับขี่ควบคุมเอง 100%)';
    }
  } else {
    adasAndDrivingAidsDetail =
      'มีระบบช่วยขับขี่ ADAS ระดับ L2 ครบ (Adaptive Cruise Control Stop & Go, ช่วยเบรกฉุกเฉิน AEB, เตือนมุมอับสายตา BSD, เตือนรถตัดหลัง RCTA) / ข้อสังเกตจากการใช้งานจริงบนถนนไทย: ระบบประคองเลน (LKA/ELKA) มักเซ็ตมาไวและดึงพวงมาลัยสู้มือเวลาเบี่ยงหลบมอเตอร์ไซค์หรือเจอเส้นถนนเลือน ผู้ใช้ส่วนใหญ่แนะนำให้ตั้งเป็นโหมด "เตือนสั่น" แทนการดึงกลับอัตโนมัติในเมือง';
  }

  // 11. Software Stability & Mobile App Remote Capabilities (What it CAN and CANNOT do)
  const camAppText = car.cabinAndTech.cameraAndApp;
  let softwareAndAppDetail: string;
  if (override?.softwareAndAppDetail) {
    softwareAndAppDetail = override.softwareAndAppDetail;
  } else if (/สั่งงานผ่านแอปไม่ได้|ไม่มีระบบสั่งเปิดแอร์ผ่านแอป/.test(camAppText)) {
    softwareAndAppDetail =
      'ซอฟต์แวร์หน้าจอเน้นใช้งานพื้นฐานทั่วไป / ข้อจำกัดสำคัญ: ไม่รองรับการเชื่อมต่อแอปมือถือเพื่อสั่งเปิดแอร์ล่วงหน้าหรือเช็กสถานะรถจากระยะไกล (ต้องกดเปิดจากรีโมทกุญแจที่ตัวรถเท่านั้น)';
  } else if (car.brand.includes('BYD')) {
    softwareAndAppDetail =
      'ซอฟต์แวร์ BYD DiLink เสถียรและรองรับอัปเดต OTA + สั่งงานเสียงภาษาไทย / แอป BYD App สั่งได้ครบ: เปิดแอร์ล่วงหน้าพร้อมตั้งอุณหภูมิ, ล็อก/ปลดล็อกรถ, เช็ก % แบตและสถานะชาร์จ, ดูแรงดันลมยาง TPMS, เช็กพิกัด GPS และใช้มือถือเป็น Digital Key (NFC/Bluetooth) / สิ่งที่ทำไม่ได้: ดูภาพสดจากกล้องรอบคันผ่านมือถือไม่ได้ และไม่สามารถสั่งเลื่อนรถเข้า-ออกซองผ่านแอป';
  } else if (car.brand.includes('MG')) {
    softwareAndAppDetail =
      'ซอฟต์แวร์จอกลางใช้งานง่ายแต่มีจังหวะบูทเริ่มต้นหรือสลับหน้ากล้อง 360° หน่วงเล็กน้อย / แอป MG i-SMART สั่งเปิดแอร์ล่วงหน้า ล็อก/ปลดล็อก เช็ก % แบต ค้นหาตำแหน่งรถ GPS และตั้งขอบเขตแจ้งเตือนรถออกนอกพื้นที่ได้ / ข้อจำกัด: เซิร์ฟเวอร์แอป i-SMART บางช่วงส่งคำสั่งช้า 5–15 วินาที หรือเชื่อมต่อไม่ติดหากรถจอดในชั้นใต้ดินที่อับสัญญาณมือถือ';
  } else if (car.brand.includes('GWM')) {
    softwareAndAppDetail =
      'เชื่อมต่อแอป GWM App สั่งเปิดแอร์ล่วงหน้า ล็อก/ปลดล็อก ปิดกระจกหน้าต่าง เช็กสถานะแบตเตอรี่/การชาร์จ และดูพิกัด GPS รถได้ครบ / ข้อจำกัด: หน้าจอกลางในรุ่นประหยัดบางจังหวะสลับเมนูหน่วง และระบบสั่งงานด้วยเสียงรับคำสั่งภาษาไทยเฉพาะประโยคมาตรฐาน';
  } else if (car.brand.includes('AION') || car.brand.includes('GAC')) {
    softwareAndAppDetail =
      'จอกลางขนาดใหญ่ทัชลื่นไหลดี แต่คำแปลเมนูภาษาไทยบางหมวดยังแปลตรงตัวดูเข้าใจยาก / แอป GAC AION App สั่งเปิดแอร์ล่วงหน้า ล็อก/ปลดล็อก เปิดฝาท้าย และเช็กสถานะชาร์จได้ / ข้อจำกัด: แอปยังไม่รองรับการดูกล้องรอบคันสดจากระยะไกลและบางครั้งต้องรีเฟรชสถานะแบตเอง';
  } else if (car.brand.includes('Changan') || car.brand.includes('Deepal')) {
    softwareAndAppDetail =
      'จอกลางชิป Snapdragon ลื่นไหลทันสมัย รองรับอัปเดต OTA / แอปมือถือสั่งเปิดแอร์ล่วงหน้า ล็อก/ปลดล็อก เช็ก % แบตและพิกัด GPS ได้ / ข้อจำกัด: เวลาจอดรถทิ้งไว้หลายชั่วโมงจนรถเข้าโหมดประหยัดไฟ (Deep Sleep) การกดสั่งเปิดแอร์ผ่านแอปครั้งแรกอาจใช้เวลาปลุกรถราว 5–10 วินาที';
  } else {
    softwareAndAppDetail = `ระบบหน้าจอรองรับเมนูภาษาไทยและการเชื่อมต่อสมาร์ตโฟน (${camAppText}) / แอปมือถือรองรับการสั่งเปิดแอร์ล่วงหน้า ล็อก/ปลดล็อกรถ เช็กปริมาณแบตเตอรี่และพิกัด GPS (ความเร็วในการสั่งงานขึ้นอยู่กับสัญญาณอินเทอร์เน็ตซิมในตัวรถ ณ จุดจอด)`;
  }

  // 12. Suspension & Real-World Driving Feel on Thai Roads
  const dtText = car.powerAndBattery.drivetrain;
  let suspensionAndRideQuirks: string;
  if (override?.suspensionAndRideQuirks) {
    suspensionAndRideQuirks = override.suspensionAndRideQuirks;
  } else if (/gac-aion-y-plus/.test(car.id)) {
    suspensionAndRideQuirks =
      'ช่วงล่างหลังคานบิดเซ็ตมาเน้นความนุ่มนิ่มในเมือง แต่พอวิ่งความเร็ว 100+ กม./ชม. หรือลงคอสะพานจะมีอาการโยนตัวและเด้งยืดยุบค่อนข้างมาก คนนั่งเบาะหลังอาจรู้สึกเวียนหัวเมารถได้ง่ายหากขับเร็วบนถนนลูกคลื่น';
  } else if (/mg4-electric/.test(car.id)) {
    suspensionAndRideQuirks =
      'จุดเด่นที่สุดคือขับหลัง RWD + ช่วงล่าง 5-Link กระจายน้ำหนัก 50:50 ขับสนุกและเข้าโค้งคมที่สุดในงบต่ำล้าน แต่ข้อแลกเปลี่ยนคือช่วงล่างติดเฟิร์ม/แข็งตึงตังเมื่อผ่านถนนขรุขระหรือลูกระนาด คนที่ชอบรถนุ่มนิ่มอาจรู้สึกสะเทือน';
  } else if (/byd-dolphin/.test(car.id)) {
    suspensionAndRideQuirks =
      'รุ่นประกอบไทย MY2025–2026 เปลี่ยนช่วงล่างหลังจากคานบิดเป็นอิสระ Multi-link แล้ว ทำให้ซับแรงกระแทกนุ่มนวลและลดอาการท้ายเด้งโยนตัวกว่ารุ่นปีแรกชัดเจน ขับในเมืองคล่องตัวมาก แต่พวงมาลัยยังมีน้ำหนักเบาในย่านความเร็วสูง';
  } else if (/byd-atto-3/.test(car.id)) {
    suspensionAndRideQuirks =
      'ช่วงล่างอิสระ Multi-link เซ็ตมานุ่มสบายซับหลุมบ่อในเมืองได้ดีมาก แต่มีอาการโคลงตัว (Body Roll) เวลาเข้าโค้งเร็วๆ หรือเปลี่ยนเลนกะทันหัน ไม่เหมาะกับสายซิ่งมุดความเร็วสูง';
  } else if (/Multi-link|5-Link|อิสระ/i.test(dtText)) {
    suspensionAndRideQuirks = `ใช้ช่วงล่างหลังแบบอิสระ (${dtText}) ช่วยซับแรงกระแทกจากรอยต่อถนนและคอสะพานในไทยได้นุ่มนวลกว่าคานบิด ท้ายไม่ดีดดิ้นเวลาเจอทางขรุขระในโค้ง และเก็บอาการตัวถังได้ดีทั้งในเมืองและทางไกล`;
  } else {
    suspensionAndRideQuirks = `ใช้ช่วงล่างหลังแบบคานบิด Torsion Beam (${dtText}) ขับในเมืองความเร็วไม่เกิน 90–100 กม./ชม. คล่องตัวและดูแลรักษาง่าย แต่เมื่อเจอถนนขรุขระต่อเนื่องหรือลงคอสะพานแรงๆ ด้านหลังจะมีอาการสะเทือนและดีดตัวมากกว่าช่วงล่างอิสระ Multi-link`;
  }

  // 13. Home Charger & Installation Cost
  let homeChargerCost: string;
  if (override?.homeChargerCost) {
    homeChargerCost = override.homeChargerCost;
  } else if (/wuling-air-ev|changan-lumin|chery-q/.test(car.id)) {
    homeChargerCost =
      'แถมสายชาร์จพกพาเสียบปลั๊กบ้าน (ควรเดินสายกราวด์และเต้ารับเฉพาะ EV งบราว 3,500–8,000 บ. หรือติด Wallbox เพิ่ม ~15,000 บ.)';
  } else if (/mg-urban|mg4-electric|neta-v-ii/.test(car.id) || meta.maxDiscount >= 180000) {
    homeChargerCost =
      'รุ่นราคาโปรหั่นหนักบางดีลเลอร์ไม่แถม Home Charger (หากต้องซื้อ Wallbox 7 kW พร้อมเดินสายติดตั้งเอง เตรียมงบ ~18,000–25,000 บ. หรือเช็กเงื่อนไขแถมฟรีกับเซลล์ก่อนจอง)';
  } else {
    homeChargerCost =
      'แคมเปญมาตรฐานแถมฟรี Home Charger 7 kW พร้อมติดตั้ง (ฟรีสายไฟ ~20–30 ม. หากเกินคิด ~300–450 บ./ม. และค่าขออัปเกรดมิเตอร์ TOU การไฟฟ้า ~4,500–7,000 บ.)';
  }

  // 14. Sunroof / Glass Roof & Sunshade Mechanism (Electric vs Manual vs No Shade vs Solid Steel Roof)
  let sunroofAndShadeDetail: string;
  if (override?.sunroofAndShadeDetail) {
    sunroofAndShadeDetail = override.sunroofAndShadeDetail;
  } else if (
    /tesla-model-3|tesla-model-y|byd-seal$|deepal-l07|xpeng-g6|zeekr-x|volvo-ex30|gwm-ora-07|xpeng-l03/.test(
      car.id
    )
  ) {
    sunroofAndShadeDetail =
      'มีหลังคากระจก Panoramic Glass Roof ขนาดใหญ่เต็มบาน (เป็นกระจกชิ้นเดียวเปิดรับลมไม่ได้) และ "ไม่มีม่านบังแดดไฟฟ้ามาให้จากโรงงาน" — แม้กระจกจะเคลือบสารกัน UV/IR แล้ว แต่เจอแดดเที่ยงเมืองไทยยังรู้สึกไอความร้อนแผ่ลงศีรษะ แนะนำติดฟิล์มเซรามิกเกรดท็อปที่หลังคาหรือใช้ม่านบังแดดแบบคลิปหนีบ/ม่านแม่เหล็กเสริม';
  } else if (
    /byd-atto-3|geely-ex5|mg-zs-ev|gwm-ora-good-cat|omoda-c5-ev|jaecoo-6-ev/.test(car.id)
  ) {
    sunroofAndShadeDetail =
      'จัดเต็มที่สุด! ได้หลังคากระจก Panoramic Sunroof ที่ "กดปุ่มเปิดแง้ม/เลื่อนเปิดกระจกรับลมได้ด้วยไฟฟ้า" พร้อม "ม่านบังแดดไฟฟ้า (Electric Sunshade)" ปิดทึบกันแดดเมืองไทยได้ 100% สั่งเปิด-ปิดผ่านสวิตช์เพดานหรือสั่งงานด้วยเสียงได้เลย';
  } else if (
    /byd-sealion-7|byd-m6|deepal-s07|deepal-s05|gac-aion-v|gac-aion-y-plus|gac-aion-ut|gac-hyptec-ht|leapmotor-c10|leapmotor-b10|mg-s5-ev|mg-maxus-7|deepal-e07|neta-x|jaecoo-5-ev|changan-nevo-q05|byd-atto-2|byd-dolphin|mg-urban/.test(
      car.id
    )
  ) {
    const isTopTrimOnlyRoof = /byd-dolphin|mg-urban|gac-aion-ut|changan-nevo-q05|byd-m6/.test(car.id);
    sunroofAndShadeDetail = isTopTrimOnlyRoof
      ? 'แยกตามรุ่นย่อย: รุ่นเริ่มต้นเป็นหลังคาทึบไม่ร้อนศีรษะ ส่วนรุ่นท็อป/Extended ได้หลังคากระจก Panoramic Glass Roof พร้อม "มีม่านบังแดดไฟฟ้า (Electric Sunshade)" ปิดทึบกันความร้อนตอนกลางวันได้สนิท 100%'
      : 'มีหลังคากระจก Panoramic Glass Roof (บานกระจกตายตัวไม่รั่วซึมง่าย) มาพร้อม "มีม่านบังแดดไฟฟ้า (Electric Sunshade)" จากโรงงาน กดปุ่มเลื่อนม่านปิดทึบกันความร้อนตอนกลางวันได้สนิท 100% และเปิดม่านชมวิวตอนกลางคืนได้สะดวกมาก';
  } else if (/หลังคาทึบ/.test(roofText) || /byd-atto-1|mg4-|mg-es|wuling-|changan-lumin|neta-v-ii|vinfast-vf5|geely-ex2|chery-q|geely-riddara-rd6|omoda-4-ev|leapmotor-b03x|chery-v23/.test(car.id)) {
    sunroofAndShadeDetail =
      'เป็นหลังคาเหล็กทึบ (Solid Steel Roof) บุฉนวนกันความร้อนด้านใน ไม่มีซันรูฟและไม่มีหลังคากระจก — ข้อดีสำหรับเมืองไทยคือ "ไม่ร้อนศีรษะตอนเที่ยง 100%, แอร์เย็นไว, ไม่ต้องกลัวม่านไฟฟ้าเสียหรือยางขอบซันรูฟเสื่อมน้ำรั่วในระยะยาว และค่าเบี้ยเคลมกระจกหลังคาเป็นศูนย์"';
  } else {
    sunroofAndShadeDetail = `รูปแบบหลังคา: ${roofText} (หากเป็นรุ่นหลังคากระจกที่มีม่านบังแดดไฟฟ้าจะช่วยกันความร้อนแดดเมืองไทยได้ดีกว่าแบบไม่มีม่านชัดเจน)`;
  }

  // 15. Door Handle & Door Entry Mechanism (EV Flush Motorized vs Push-Flush vs Button E-Latch vs Conventional Pull + Emergency Release)
  let doorHandleAndEntryDetail: string;
  if (override?.doorHandleAndEntryDetail) {
    doorHandleAndEntryDetail = override.doorHandleAndEntryDetail;
  } else if (/gac-hyptec-ht/.test(car.id)) {
    doorHandleAndEntryDetail =
      'มือจับประตูหน้าแบบเรียบฝังตัวถังกางออกด้วยมอเตอร์ไฟฟ้า (Auto Pop-out Flush Handle) + กระจกไร้กรอบ Frameless / ไฮไลต์รุ่น Luxury Gullwing: ประตูคู่หลังเป็น "ประตูปีกนกเปิดยกขึ้นด้วยไฟฟ้า (Electric Gullwing Doors)" พร้อมเซนเซอร์เรดาร์ 12 จุดกันชนสิ่งกีดขวางและปุ่มกดเปิด-ปิดไฟฟ้า (มีคันโยกกลไกฉุกเฉินสำรองกรณีแบตหมด)';
  } else if (/mg-maxus-7/.test(car.id)) {
    doorHandleAndEntryDetail =
      'ประตูคู่หน้ามือจับแบบรถทั่วไปดึงเปิดง่าย / ประตูผู้โดยสารแถวหลังซ้าย-ขวาเป็น "ประตูสไลด์ไฟฟ้าคู่ (Dual Power Sliding Doors)" กดปุ่มที่มือจับ ที่เสา B รีโมท หรือหน้าจอเพื่อเลื่อนเปิด-ปิดอัตโนมัติพร้อมระบบกันหนีบ ขึ้น-ลงในช่องจอดแคบห้างไทยสะดวกที่สุดไม่ต้องกลัวเปิดประตูกระแทกคันข้างๆ';
  } else if (/zeekr-x/.test(car.id)) {
    doorHandleAndEntryDetail =
      'ดีไซน์ล้ำแบบรถไฟฟ้าแท้: ประตูไร้กรอบกระจก (Frameless Doors) และในรุ่น Flagship/สเปกไร้ก้านจับใช้ "ปุ่มกดไฟฟ้าที่เสา B / ช่องสอดนิ้วกดสวิตช์ไฟฟ้า" ส่วนจากด้านในกดปุ่ม E-Latch ไฟฟ้าเพื่อผลักประตูออก (มีก้านดึงสลิงกลไกฉุกเฉินซ่อนอยู่ใต้ที่วางแขนประตูกรณีแบต 12V หมด)';
  } else if (/tesla-model-3|tesla-model-y/.test(car.id)) {
    doorHandleAndEntryDetail =
      'แบบรถไฟฟ้า Tesla แท้: ประตูไร้กรอบกระจก (Frameless Windows) ทั้ง 4 บาน / มือจับด้านนอกแบบเรียบฝังตัวถังต้องใช้นิ้วโป้ง "กดด้านป้านแล้วดึงก้านออกด้วยมือ (Manual Pivot Flush Handle)" / ด้านในเปิดด้วย "ปุ่มกดไฟฟ้า E-Latch" บนที่วางแขน และมีคันโยกกลไกฉุกเฉินอยู่หน้าสวิตช์กระจก (คำเตือน: ห้ามดึงคันโยกฉุกเฉินเล่นตอนปกติเพราะกระจกไร้กรอบจะไม่ลดระดับลงก่อนเปิด ทำให้ขอบกระจกสีกับคิ้วโครเมียม!)';
  } else if (/deepal-s07|deepal-l07|xpeng-g6|gwm-ora-07|deepal-e07/.test(car.id)) {
    doorHandleAndEntryDetail =
      'สไตล์รถสปอร์ตไฟฟ้าพรีเมียม: ประตูกระจกไร้กรอบ (Frameless Doors) ทั้ง 4 บาน + มือจับประตูด้านนอกแบบเรียบฝังตัวถังที่ "กางออกด้วยมอเตอร์ไฟฟ้าอัตโนมัติ (Motorized Pop-out Flush Handle)" เมื่อพกกุญแจเดินเข้าใกล้ และหดเก็บเรียบเมื่อออกตัว (ด้านในมีทั้งปุ่มกด/มือดึงพร้อมกลไกสำรองเปิดได้แม้ไฟ 12V หมด)';
  } else if (
    /byd-seal$|byd-sealion-7|byd-seal-6-ev|deepal-s05|geely-ex5|gac-aion-v|gac-aion-y-plus|gac-aion-ut|leapmotor-c10|leapmotor-b10|omoda-c5-ev|jaecoo-6-ev|neta-x|byd-dolphin|mg-urban|nio-firefly|changan-lumin|wuling-binguo|wuling-air-ev/.test(
      car.id
    )
  ) {
    const isMotorizedFlush =
      /byd-seal$|byd-sealion-7|deepal-s05|geely-ex5|gac-aion-v|gac-aion-y-plus|leapmotor-c10|leapmotor-b10|jaecoo-6-ev|changan-lumin/.test(
        car.id
      );
    doorHandleAndEntryDetail = isMotorizedFlush
      ? 'ประตูมีกรอบกระจกแข็งแรงเก็บเสียงดี + มือจับด้านนอกเป็นแบบรถไฟฟ้าสมัยใหม่ "เรียบเนียนไปกับตัวถังและกางออกด้วยมอเตอร์ไฟฟ้าอัตโนมัติ (Motorized Flush Door Handles)" เมื่อปลดล็อกรถ ส่วนด้านในเป็นก้านดึงกลไกปกติ ใช้งานคุ้นมือและเปิดออกได้ทันทีแม้ระบบไฟ 12V ขัดข้อง'
      : 'ประตูมีกรอบกระจกมาตรฐาน + มือจับด้านนอกดีไซน์กึ่งเรียบตัวถังหรือมือจับดึงเปิดแบบกลไก (Mechanical Pull / Semi-Flush Handle) ข้อดีคือทนทานมาก ไม่ต้องกลัวมอเตอร์กางมือจับค้าง และผู้สูงอายุหรือคนทั่วไปเปิดขึ้นรถได้ทันทีโดยไม่ต้องสอนวิธีจับ';
  } else if (/byd-atto-3/.test(car.id)) {
    doorHandleAndEntryDetail =
      'มือจับด้านนอกเป็นแบบดึงเปิดเหมือนรถทั่วไป (มีปุ่มกด Keyless ที่มือจับคนขับ) ทนทานและจับถนัดมือมาก / ส่วนมือเปิดด้านในดีไซน์เป็นเอกลักษณ์แบบ "ก้านบิดทรงลำโพงทวีตเตอร์" หมุนดึงเข้าหาตัวเพื่อเปิดประตู (เป็นกลไกสลิงล้วน เปิดออกได้เสมอแม้แบต 12V หมด)';
  } else {
    doorHandleAndEntryDetail =
      'ใช้ประตูมีกรอบกระจกพร้อมมือจับด้านนอกและด้านในแบบกลไกดึงเปิดเหมือนรถยนต์ทั่วไป (Conventional Pull Door Handles) — ข้อดีคือเข้าใจง่ายตั้งแต่ครั้งแรกที่ใช้ ไม่ต้องกดกระดกให้เสียจังหวะ ไม่มีมอเตอร์กางมือจับให้เสี่ยงเสีย และเปิดประตูจากด้านใน-ด้านนอกได้ทันทีแม้แบตเตอรี่ 12V หมดเกลี้ยง';
  }

  // 16. Driving Modes, Regenerative Braking & Basic/Advanced Autopilot (Follow Car Ahead, Lane Centering, Auto Lane Change)
  let drivingModesAndAutopilotDetail: string;
  if (override?.drivingModesAndAutopilotDetail) {
    drivingModesAndAutopilotDetail = override.drivingModesAndAutopilotDetail;
  } else if (/tesla-model-3|tesla-model-y/.test(car.id)) {
    drivingModesAndAutopilotDetail =
      'โหมดอัตราเร่ง: Chill (นุ่มนวลประหยัด) / Standard (หรือ Sport ในรุ่น Performance) + โหมดพวงมาลัย 3 ระดับ + บังคับใช้ One-Pedal Driving หน่วงเบรกจนหยุดสนิท (ตั้งปิด Regen ให้ไหลฟรีแบบรถน้ำมันไม่ได้) / ระบบขับอัตโนมัติ: มี "Basic Autopilot" เป็นมาตรฐานทุกคัน (กดเปิดแล้วรถขับตามคันหน้า ACC Stop & Go จนถึงจุดหยุดนิ่ง + Autosteer ประคองพวงมาลัยให้อยู่กึ่งกลางเลนอย่างแม่นยำบนทางด่วน; หากซื้อแพ็กเกจ EAP เพิ่มถึงจะได้เปลี่ยนเลนอัตโนมัติเมื่อเปิดไฟเลี้ยวและถอยจอดอัตโนมัติ)';
  } else if (/xpeng-g6|xpeng-l03/.test(car.id)) {
    drivingModesAndAutopilotDetail =
      'โหมดขับขี่: Eco / Comfort / Sport / Individual + โหมด X-Pedal (One-Pedal หยุดสนิทได้นุ่มนวลมาก หรือปรับ Regen เบาให้ปล่อยไหลได้เหมือนรถน้ำมัน) / ระบบขับอัตโนมัติ XPILOT 2.5 (ชิป NVIDIA Orin-X): ขับตามคันหน้า ACC Stop & Go + LCC ประคองพวงมาลัยกึ่งกลางเลนเนียนระดับแถวหน้า + "ALC เปลี่ยนเลนอัตโนมัติเพียงแค่ยกก้านไฟเลี้ยว" + ถอยจอดอัตโนมัติและสั่งเลื่อนรถเข้า-ออกซองผ่านมือถือโดยไม่ต้องเพิ่มเงินซื้อแพ็กเกจเสริม';
  } else if (/zeekr-x|volvo-ex30/.test(car.id)) {
    drivingModesAndAutopilotDetail =
      'โหมดขับขี่ปรับตั้งค่าน้ำหนักพวงมาลัยและการตอบสนองคันเร่งได้ (รุ่น AWD สลับโหมดขับ 2 ล้อประหยัดไฟกับขับ 4 ล้อเต็มกำลังได้) + เปิด/ปิดโหมด One-Pedal Drive ได้อิสระ (ใครไม่ชอบรถหน่วงหัวทิ่มสามารถปิดให้ไหลเหมือนรถน้ำมันได้) / ระบบช่วยขับขี่อัตโนมัติ (ZEEKR AD / Volvo Pilot Assist): ขับตามคันหน้า ACC Stop & Go + ประคองรถกึ่งกลางเลน LCC + ระบบช่วยเปลี่ยนเลนอัตโนมัติ ALC เมื่อเปิดไฟเลี้ยว ทำงานเสถียรและไม่กระตุกพวงมาลัย';
  } else if (/wuling-air-ev|changan-lumin|chery-q|wuling-binguo/.test(car.id)) {
    drivingModesAndAutopilotDetail =
      'โหมดขับขี่พื้นฐาน 3 โหมด: Eco+ / Eco / Normal / Sport พร้อมปรับระดับการหน่วงชาร์จไฟกลับ (Regen) ได้ / ระบบช่วยขับขี่: เน้นคนขับควบคุมเอง มีเฉพาะ Cruise Control ล็อกความเร็วคงที่ในบางรุ่นย่อย (ไม่มีระบบเรดาร์ขับตามคันหน้า ACC Stop & Go, ไม่มีระบบประคองกลางเลน และไม่มี Autopilot เนื่องจากออกแบบมาเพื่อขับในเมืองความเร็วต่ำ-ปานกลาง)';
  } else if (/byd-atto-1|neta-v-ii|vinfast-vf5|mg-urban/.test(car.id)) {
    drivingModesAndAutopilotDetail =
      'โหมดขับขี่พื้นฐาน: Eco / Normal / Sport + ปรับระดับหน่วงเบรก Regen ได้ 2 ระดับ (Standard ไหลคล้ายรถน้ำมัน ไม่ทำให้คนนั่งเมารถ / High หน่วงช่วยชะลอ) / ระบบขับตามคันหน้า: รุ่นย่อยเริ่มต้นให้มาเป็น Cruise Control ล็อกความเร็วธรรมดา (ต้องเลือกรุ่นย่อยตัวท็อปถึงจะได้ระบบช่วยขับตามคันหน้าหรือระบบเตือนออกนอกเลน)';
  } else if (car.brand.includes('BYD')) {
    drivingModesAndAutopilotDetail =
      'โหมดขับขี่ 4 โหมด: Eco / Normal / Sport / Snow + ปรับน้ำหนักพวงมาลัยและการหน่วงเบรก Regen ได้ 2 ระดับ (จุดเด่นของ BYD คือโหมด Standard ถอนคันเร่งแล้วไหลนุ่มนวลเหมือนรถน้ำมันทั่วไป คนย้ายมาจากรถสันดาปขับได้ทันทีโดยไม่เวียนหัว) / ระบบช่วยขับขี่อัตโนมัติ (DiPilot L2): มีระบบ "ACC Stop & Go ขับตามคันหน้าแปรผันความเร็วจนถึงจุดหยุดนิ่งและออกตัวตามเอง" + "ICC/LCC ประคองพวงมาลัยให้อยู่กลางเลน" (ข้อแนะนำ: บนถนนในเมืองที่มีมอเตอร์ไซค์แทรก ควรปิด ELKA ดึงพวงมาลัยและเปิดใช้เฉพาะตอนขึ้นทางด่วน/วิ่งทางไกล)';
  } else if (car.brand.includes('Changan') || car.brand.includes('Deepal')) {
    drivingModesAndAutopilotDetail =
      'โหมดขับขี่ 4 โหมด: Eco / Comfort / Sport / Custom (ตั้งค่าความไวคันเร่ง น้ำหนักพวงมาลัย และแรงหน่วง Regen 0–100% ได้ละเอียดมาก) / ระบบช่วยขับอัตโนมัติ IACC (Integrated Adaptive Cruise Control L2): กดเปิดที่ก้านเกียร์แล้วรถจะ "ขับตามคันหน้า Stop & Go ตามจังหวะรถติด + ประคองพวงมาลัยตามโค้งให้อยู่กึ่งกลางเลน (Lane Centering)" พร้อมแสดงกราฟิกรถรอบข้างบนจอ';
  } else if (car.brand.includes('MG')) {
    drivingModesAndAutopilotDetail =
      'โหมดขับขี่สูงสุด 5 โหมด: Eco / Normal / Sport / Snow / Custom + ปรับระดับ Regen ได้ 3 ระดับและมีโหมด One-Pedal หยุดสนิทในรุ่นใหม่ (เช่น MG4, MG S5) / ระบบช่วยขับอัตโนมัติ: มี "ACC Stop & Go ขับตามคันหน้าจนหยุดนิ่ง + TJA/ICA ช่วยประคองพวงมาลัยตามเลนทั้งช่วงรถติดและทางไกล" (ในรุ่น MG4 D เริ่มต้นบางล็อตต้องเช็กว่ามี ACC หรือไม่ ส่วนรุ่นท็อปและ MG S5 มีครบ)';
  } else {
    drivingModesAndAutopilotDetail =
      'มีโหมดขับขี่พื้นฐานครบ (Eco ประหยัดไฟ / Normal สมดุล / Sport เร่งแซงทันใจ) พร้อมปรับระดับการหน่วงเบรก Regen และน้ำหนักพวงมาลัยได้ / มาพร้อมระบบช่วยขับขี่อัจฉริยะ L2: ระบบล็อกความเร็วแปรผันตามคันหน้า (ACC Stop & Go ชะลอจนหยุดนิ่งและออกตัวตามคันหน้าอัตโนมัติ) + ระบบประคองรถให้อยู่กึ่งกลางเลน (LCC / ICA) ช่วยลดความเมื่อยล้าเวลาเดินทางไกลและตอนรถติดบนทางด่วน';
  }

  // 17. Center Screen + Rear-View Mirror Dashcam USB Port + Built-in DVR / 360 Surround Sentry Recording
  let dashcamUsbAndSentryDetail: string;
  if (override?.dashcamUsbAndSentryDetail) {
    dashcamUsbAndSentryDetail = override.dashcamUsbAndSentryDetail;
  } else if (/tesla-model-3|tesla-model-y/.test(car.id)) {
    dashcamUsbAndSentryDetail =
      'ครบที่สุดโดยไม่ต้องติดกล้องเพิ่ม! จอกลาง 15–15.4 นิ้วทำหน้าที่เป็นศูนย์ควบคุมระบบ "Dashcam บันทึกวิดีโอ 4 ทิศทางรอบคันขณะขับขี่ (หน้า, หลัง, ซ้าย, ขวา)" + "Sentry Mode บันทึกเหตุการณ์ 360° รอบคันอัตโนมัติตอนจอดและดูภาพสดผ่านแอปมือถือได้" โดยบันทึกไฟล์ลงแฟลชไดรฟ์ USB ที่เสียบไว้ในเก๊ะหน้าจากโรงงาน (จึงไม่จำเป็นต้องมีพอร์ต USB หลังกระจกมองหลังเพื่อติดกล้องหน้ารถแยกเลย)';
  } else if (/deepal-s07|deepal-l07|deepal-s05|deepal-e07|changan-nevo-q05/.test(car.id)) {
    dashcamUsbAndSentryDetail =
      'ให้มาครบทั้ง 2 แบบ! 1) มีระบบ "บันทึกภาพรอบคัน 360° Built-in DVR" จากกล้องรอบตัวรถทั้ง 4 ทิศทางลงหน่วยความจำ ดูย้อนหลังบนจอกลาง 14.6–15.6 นิ้วได้เลยโดยไม่ต้องติดกล้องเพิ่ม และ 2) มี "ช่องพอร์ต USB ตรงโคนกระจกมองหลัง" เผื่อให้สำหรับคนที่อยากติดกล้องหน้ารถความละเอียด 4K แยกเพิ่มเติมโดยไม่ต้องเดินสายไฟอ้อมเสา A';
  } else if (/xpeng-g6|xpeng-l03|zeekr-x/.test(car.id)) {
    dashcamUsbAndSentryDetail =
      'จอกลางความละเอียดสูงรองรับระบบบันทึกวิดีโอจากกล้องหน้า/กล้องรอบคันในตัวรถ + โหมดเฝ้าระวังตอนจอด (Sentry / Parking Monitor) และยังมี "ช่องพอร์ต USB จ่ายไฟ 5V บริเวณหลังกระจกมองหลัง" มาให้เสียบสายกล้องหน้ารถสั้นๆ ได้ทันทีโดยไม่ต้องรื้อแผงเสา A';
  } else if (car.brand.includes('BYD')) {
    dashcamUsbAndSentryDetail =
      'จอกลางหมุนได้ของ BYD รองรับแอป "กล้องบันทึกภาพหน้ารถจากโรงงาน (Built-in Front DVR)" ซึ่งติดอยู่ตรงชุดเคสหลังกระจกมองหลัง บันทึกภาพด้านหน้าลงการ์ด MicroSD และกดเปิดดูคลิปย้อนหลังบนจอกลางได้ทันที (ในรถ BYD บางล็อตที่ไม่ได้ติดตัวกล้องมาจากโรงงาน จะมีสายไฟ/พอร์ตตรงกระจกมองหลังเตรียมไว้ให้เสียบปลั๊กกล้องตรงรุ่น OEM ได้ใน 5 นาที) / ข้อสังเกต: บันทึกเฉพาะกล้องหน้าขณะเปิดระบบรถ ไม่ได้บันทึก 4 ทิศทางรอบคันตอนจอดดับเครื่องแบบ Sentry Mode ของ Tesla';
  } else if (
    car.brand.includes('MG') ||
    car.brand.includes('GWM') ||
    car.brand.includes('GAC') ||
    car.brand.includes('AION') ||
    car.brand.includes('Geely') ||
    car.brand.includes('Leapmotor') ||
    car.brand.includes('OMODA') ||
    car.brand.includes('JAECOO')
  ) {
    dashcamUsbAndSentryDetail =
      'สะดวกมากสำหรับคนติดกล้องหน้ารถ! มี "ช่องพอร์ต USB-A จ่ายไฟ 5V ซ่อนอยู่ด้านหลังชุดกระจกมองหลัง" ให้เสียบสายไฟกล้องหน้ารถเส้นสั้นได้เลย ไม่ต้องเดินสายยาวเลาะขอบยางเสา A ลงมาเกะกะที่คอนโซลกลาง / ส่วนกล้อง 360° บนจอกลางใช้สำหรับดูภาพรอบคันเวลาถอยจอดและเลี้ยวเท่านั้น (ไม่ได้บันทึกไฟล์วิดีโอ 360° ตลอดเวลาเป็นกล้องวงจรปิดตอนจอด)';
  } else if (/wuling-air-ev|wuling-binguo|changan-lumin/.test(car.id)) {
    dashcamUsbAndSentryDetail =
      'มีพอร์ต USB จ่ายไฟบริเวณหลังกระจกมองหลังสำหรับเสียบกล้องบันทึกหน้ารถได้สะดวก ไม่ต้องลากสายลงมาถึงช่องจุดบุหรี่ด้านล่าง / ไม่มีระบบบันทึกรอบคัน 360° จากโรงงาน';
  } else {
    dashcamUsbAndSentryDetail =
      'จอกลางแสดงผลภาพจากกล้องถอยหลัง/กล้องรอบคันขณะขับขี่ สำหรับการบันทึกเหตุการณ์แนะนำติดกล้องหน้ารถ (Dashcam) เพิ่มเติม โดยสามารถต่อไฟจากช่อง USB บริเวณกระจกมองหลังหรือเดินสายเก็บขอบเสา A ลงมายังช่องไฟ 12V/USB คอนโซลหน้า';
  }

  // 18. Historical Software/Hardware Bugs Reported by Owners & How OTA / 2025-2026 Revisions Resolved Them
  let historicalBugsAndFixesDetail: string;
  if (override?.historicalBugsAndFixesDetail) {
    historicalBugsAndFixesDetail = override.historicalBugsAndFixesDetail;
  } else if (/tesla-model-3|tesla-model-y/.test(car.id)) {
    historicalBugsAndFixesDetail =
      'บั๊กประจำรุ่นที่ผู้ใช้ไทยเจอบ่อย: 1) ระบบปัดน้ำฝนอัตโนมัติ (Auto Wiper ที่ใช้กล้องแทนเซนเซอร์น้ำฝน) บางครั้งปัดเองตอนแดดออกหรือปัดช้าตอนฝนปรอย -> แก้ด้วยอัปเดต OTA ให้ปรับความไวที่ลูกกลิ้งพวงมาลัยได้ทันที 2) อาการเบรกชะลอเองเมื่อเห็นเงาสะพาน (Phantom Braking) ตอนเปิด Autopilot -> เฟิร์มแวร์ 2025–2026 ลดอาการลงมากแล้ว 3) แอร์มีกลิ่นอับชื้นเมื่อจอดในที่อับ -> OTA เพิ่มระบบเป่าคอยล์แอร์ให้แห้งอัตโนมัติหลังดับเครื่อง (Keep Climate / Cabin Overheat Protection)';
  } else if (/volvo-ex30/.test(car.id)) {
    historicalBugsAndFixesDetail =
      'บั๊กล็อตแรกปี 2024 ที่เคยเป็นประเด็น: หน้าจอกลางค้าง/รีสตาร์ทเอง, ปุ่มสัมผัสบนพวงมาลัยไม่ตอบสนองบางจังหวะ, Wireless CarPlay ยังไม่เปิดให้ใช้ในเฟิร์มแวร์แรก และสัญญาณกุญแจ Digital Key หน่วง -> แก้ไขแล้วด้วยซอฟต์แวร์ OTA เวอร์ชัน 1.4–1.6+ (ปี 2025–2026) ที่ปลดล็อก Wireless Apple CarPlay เต็มรูปแบบ แก้บั๊กปุ่มพวงมาลัย และทำให้ระบบเสถียรขึ้นมาก';
  } else if (/byd-seal$/.test(car.id)) {
    historicalBugsAndFixesDetail =
      'ปัญหาที่เคยพบในกลุ่มผู้ใช้ไทย: 1) แอร์มีกลิ่นเปรี้ยวอับชื้นในช่วงหน้าฝนและเสียงคอมเพรสเซอร์แอร์ดังตอนชาร์จ DC กลางแดดจัด 2) แบตเตอรี่ลูกเล็ก 12V (LFP) ไฟหมดหากเปิดประตูค้างตอนล้างรถ/ติดฟิล์มนานๆ 3) เสียงเตือนจำกัดความเร็วและระบบ ELKA ดึงพวงมาลัยแรง -> แก้ไขด้วยอัปเดต OTA DiLink เวอร์ชันใหม่ที่เพิ่มโหมดเป่าไล่ความชื้นตู้แอร์ ปรับปรุงการชาร์จเลี้ยงแบต 12V และเพิ่มปุ่มลัดปิดเสียงเตือนบนแถบเมนูด่วน';
  } else if (/byd-sealion-7/.test(car.id)) {
    historicalBugsAndFixesDetail =
      'จุดที่เคยพบในล็อตแรก: 1) สลักพลาสติกด้านในของมือดึงเปิดประตูห้องโดยสารมีเคสหักหากผู้โดยสารดึงกระชากแรงผิดจังหวะ (ศูนย์ BYD เคลมเปลี่ยนชุดมือจับพาร์ทปรับปรุงให้ฟรี) 2) การใช้ไฟในโหมดขับในเมืองช่วงแรกค่อนข้างสูง -> อัปเดต OTA ปรับกราฟการจ่ายไฟมอเตอร์และระบบแอร์ให้ประหยัดไฟขึ้นและเพิ่มความเสถียรของ Wireless CarPlay';
  } else if (/byd-atto-3/.test(car.id)) {
    historicalBugsAndFixesDetail =
      'ประวัติปัญหาในรุ่นปี 2022–2023 และสิ่งที่แก้แล้วใน MY2025–2026: 1) รุ่นแรกใช้แบตเตอรี่ 12V แบบตะกั่วกรดที่หมดไวมากจนรถสตาร์ทไม่ติด -> โฉมใหม่เปลี่ยนเป็นแบต 12V แบบ LFP อายุยาวนานและระบบชาร์จไฟเลี้ยงอัตโนมัติแล้ว 2) ยางติดรถเดิม (Atlas Batman) เกาะถนนเปียกไม่ดี -> โฉมใหม่เปลี่ยนเป็นยาง Continental ตั้งแต่โรงงาน 3) เสา C ด้านนอกสีเงินเป็นคราบด่าง -> เปลี่ยนเป็นเสา C สีดำ 4) หัวเกียร์ลอกและแร็คพวงมาลัยดังในรถวิ่งเยอะ -> เคลมเปลี่ยนพาร์ทในระยะประกันได้';
  } else if (/byd-dolphin/.test(car.id)) {
    historicalBugsAndFixesDetail =
      'ประวัติปัญหาล็อตแรก CBU และสิ่งที่แก้แล้วในโฉมประกอบไทย (CKD): 1) รุ่น Standard ล็อตแรกใช้ช่วงล่างหลังคานบิดที่เด้งโยนเมื่อลงคอสะพาน -> โฉมประกอบไทยอัปเกรดช่วงล่างหลังเป็นอิสระ Multi-link แล้ว 2) เคยมีเคสตู้แอร์มีกลิ่นอับหรือชิ้นส่วนพลาสติกตู้แอร์เสื่อมสภาพในบางล็อต -> ศูนย์บริการมีแคมเปญตรวจสอบเคลมตู้แอร์และอัปเดต OTA ระบบไล่ความชื้นแอร์ให้แล้ว';
  } else if (/mg4-electric/.test(car.id)) {
    historicalBugsAndFixesDetail =
      'ปัญหาที่เคยพบในกลุ่มผู้ใช้ไทยและวิธีแก้: 1) แผ่นปิดใต้ท้องรถ (Undertray) ในล็อตแรกมีอาการแอ่นหรือโก่งตัว -> ศูนย์ MG มีชุดคานเสริมและพาร์ทแก้ไขติดตั้งให้ฟรี 2) มุมแคมเบอร์/โทล้อหลังตั้งมาจากโรงงานทำให้กินหน้ายางหลังด้านในสึกไวที่ ~25,000–30,000 กม. -> แก้ได้ด้วยการตั้งศูนย์ล้อ 4 ล้อให้ตรงสเปกและสลับยางทุก 10,000 กม. 3) รุ่นแรกไม่มีใบปัดน้ำฝนหลัง -> โฉม MY2025–2026 เพิ่มใบปัดน้ำฝนกระจกหลังมาให้ครบแล้ว';
  } else if (/deepal-s07|deepal-l07/.test(car.id)) {
    historicalBugsAndFixesDetail =
      'ประวัติบั๊กที่เคยพบและได้รับการแก้ไข: 1) เฟิร์มแวร์ล็อตแรกกระจกมองข้างพับกางองศาเพี้ยนบางจังหวะ และระบบ LKA ดึงพวงมาลัยแรงมาก -> แก้ด้วยอัปเดต OTA ปรับการทำงานของเมมโมรี่กระจกและให้ตั้งค่า LKA เบาลงได้ 2) ช่วงล่างหลังของ S07 ล็อตแรกนิ่มและเด้งย้วยเมื่อวิ่งเร็ว -> รุ่นปรับปรุง MY2025–2026 ปรับเซ็ตค่าความหนืดโช้คใหม่ให้นิ่งขึ้นแล้ว';
  } else if (/xpeng-g6/.test(car.id)) {
    historicalBugsAndFixesDetail =
      'บั๊กซอฟต์แวร์ช่วงเปิดตัวแรกๆ: ระบบอ่านป้ายจำกัดความเร็วส่งเสียงเตือนบ่อย และระบบปัดน้ำฝนอัตโนมัติบางจังหวะไวเกินไป -> XPENG ปล่อยอัปเดต OTA (Xmart OS 5.x) แก้ไขให้สร้างปุ่มลัดปิดเสียงเตือนได้ในคลิกเดียว ปรับความแม่นยำของ XPILOT บนถนนไทย และเพิ่มความเข้ากันได้กับหัวชาร์จ DC 800V ทุกเครือข่ายในไทย';
  } else if (/gwm-ora-good-cat|gwm-ora-07/.test(car.id)) {
    historicalBugsAndFixesDetail =
      'ประวัติปัญหาที่เคยพบในรุ่นนำเข้ายุคแรกและสิ่งที่แก้แล้วในรุ่นปัจจุบัน: 1) รุ่นแรกเคยมีปัญหาจับคู่กับตู้ชาร์จเร็ว DC บางค่ายไม่ได้ -> อัปเดตเฟิร์มแวร์ OBC/BMS แก้ไขจนชาร์จได้ทุกตู้แล้ว 2) Good Cat รุ่นแรกไม่มี V2L, เกียร์เป็นปุ่มหมุนกินพื้นที่ และพวงมาลัยปรับได้แค่ 2 ทิศทาง -> รุ่นประกอบไทย CKD แก้ครบทั้งหมด (ได้พวงมาลัย 4 ทิศทาง, ย้ายเกียร์ไปก้านคอพวงมาลัย, เพิ่ม V2L, ชาร์จไร้สาย 50W และแบต LFP ทนความร้อน)';
  } else if (/gac-aion-y-plus|gac-aion-v|gac-aion-ut|gac-hyptec-ht/.test(car.id)) {
    historicalBugsAndFixesDetail =
      'สิ่งที่เคยพบและอัปเดตแก้ไขแล้ว: ล็อตแรกของ AION Y Plus ไม่รองรับ Apple CarPlay แบบไร้สาย, ไม่มีใบปัดน้ำฝนหลังในบางรุ่น และคำแปลเมนูภาษาไทยในหน้าจอบางจุดอ่านเข้าใจยาก -> รุ่น MY2025–2026 และเฟิร์มแวร์ใหม่ปรับปรุงภาษาไทย เชื่อมต่อ CarPlay เสถียรขึ้น และในรุ่นใหม่ (AION V / UT / Hyptec HT) ใช้ชิปประมวลผลที่เร็วขึ้นพร้อมชาร์จ DC เร็วกว่าเดิมมาก';
  } else if (/geely-ex5/.test(car.id)) {
    historicalBugsAndFixesDetail =
      'จุดที่พบในล็อตแรกและได้รับการอัปเดต: ระบบ Flyme Auto ล็อตแรกมีคำแปลเมนูภาษาไทยบางจุดยังไม่สมบูรณ์ และเสียงเตือนคนเดินถนนความเร็วต่ำ (AVAS) ค่อนข้างดัง -> ได้รับการอัปเดตซอฟต์แวร์ OTA ปรับปรุงเมนูภาษาไทย การเชื่อมต่อ Apple CarPlay และปรับการตั้งค่าเสียงเตือนให้ใช้งานสะดวกขึ้นแล้ว';
  } else if (/neta-v-ii|neta-x/.test(car.id)) {
    historicalBugsAndFixesDetail =
      'ปัญหาสำคัญที่ผู้ใช้ไทยพบจริง: 1) ชุดควบคุมการชาร์จไฟ (CDU - Charging Distribution Unit) เสียในรถบางคันทำให้ชาร์จไฟ AC ไม่เข้า ต้องรอเคลมอะไหล่นาน 2) มอเตอร์พวงมาลัยหรือลูกปืนล้อมีเสียงดังเมื่อใช้งานหนัก 3) ความเสี่ยงหลักในปี 2025–2026 คือเรื่องการสต็อกอะไหล่และจำนวนศูนย์บริการที่ลดลงมากกว่าตัวซอฟต์แวร์รถ';
  } else {
    historicalBugsAndFixesDetail =
      'เป็นแพลตฟอร์ม EV เจเนอเรชันปี 2025–2026 ที่ได้รับการปรับปรุงชุดควบคุมการชาร์จ (BMS/OBC) ให้รองรับตู้ชาร์จ DC ทุกเครือข่ายในไทย (PTT EV Station, EA Anywhere, PEA Volta, Elex by EGAT) และใช้แบตเตอรี่ 12V ที่ระบบรถคอยชาร์จไฟเลี้ยงอัตโนมัติเพื่อป้องกันปัญหาแบตลูกเล็กหมด พร้อมรองรับการอัปเดตซอฟต์แวร์แก้ไขบั๊กผ่านศูนย์บริการและ OTA';
  }

  return {
    frunkDetail,
    hoodAndTailgatePowerDetail,
    startSystem,
    gloveboxDetail,
    mapDisplayDetail,
    rearComfortAndAc,
    rearAcControlDetail,
    lowSlungAndClearanceDetail,
    pedalAndDriverErgonomics,
    adasAndDrivingAidsDetail,
    softwareAndAppDetail,
    suspensionAndRideQuirks,
    homeChargerCost,
    sunroofAndShadeDetail,
    doorHandleAndEntryDetail,
    drivingModesAndAutopilotDetail,
    dashcamUsbAndSentryDetail,
    historicalBugsAndFixesDetail,
  };
}
