import { ALL_EV_DATA, getEVComputedMeta, type EVModel } from './evData';

export interface EnrichedEVModel extends EVModel {
  highlights: string[];
  riskWarning?: string;
  isNewAddition?: boolean;
}

const ADDITIONAL_VERIFIED_EV_MODELS: EVModel[] = [
  {
    id: 'gwm-ora-good-cat-ckd',
    name: 'GWM ORA Good Cat (รุ่นประกอบไทย CKD)',
    brand: 'GWM (ORA)',
    bodyType: 'Compact Hatchback',
    origin: 'ประกอบไทย CKD (โรงงานระยอง)',
    tier: 'Tier 1 (มีโรงงานประกอบในไทย ศูนย์บริการครอบคลุม)',
    trims: [
      {
        name: 'Good Cat PRO (ประกอบไทย)',
        listPrice: 799000,
        promoPrice: 599000,
        note: 'แคมเปญส่วนลดรุ่นประกอบไทย / แบต LFP 57.7 kWh / 143 hp / ก้านเกียร์คอพวงมาลัยใหม่ / เบาะผ้า-หนัง',
      },
      {
        name: 'Good Cat ULTRA (ประกอบไทย)',
        listPrice: 899000,
        promoPrice: 699000,
        note: 'เพิ่มชาร์จไร้สาย 50W / เบาะนวดไฟฟ้าคนขับ / ระบบช่วยจอดอัตโนมัติ (IIP) / V2L / ADAS ครบ',
      },
      {
        name: 'Good Cat GT (ประกอบไทย)',
        listPrice: 1099000,
        promoPrice: 829000,
        note: 'มอเตอร์แรงขึ้น 171 hp / 250 Nm / ชุดแต่งสปอร์ต GT / เบาะเป่าลม+นวด / ฝาท้ายไฟฟ้าพร้อมเตะเปิด',
      },
    ],
    dimensions: {
      w_l_h: '1,825 x 4,235 x 1,596 มม. (รุ่น GT กว้าง 1,848 มม.)',
      wheelbase: '2,650 มม.',
      groundClearance: '135 มม. (ค่อนข้างเตี้ย ควรชะลอเมื่อผ่านลูกระนาดสูง)',
      turningRadius: '5.6 ม.',
      seating: '5 ที่นั่ง (เบาะหลังวางขาโปร่ง แต่พนักพิงชันเล็กน้อย)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 60:40 (พับแล้วเป็นขั้นบันไดไม่เรียบเสมอกับพื้นท้าย) / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง (รุ่น Ultra/GT) / ไม่มีช่องแอร์หลัง (มี USB หลัง)',
      trunkCapacity: '228 ลิตร (ค่อนข้างเล็กเมื่อเทียบกับคู่แข่งระดับ 4.2 ม.) / พับเบาะได้ 858 ลิตร',
      tailgateAndHood: 'ฝาท้ายเปิดมือ (PRO/ULTRA) หรือฝาท้ายไฟฟ้าพร้อมเตะเปิด (GT) / ฝากระโปรงหน้าไม้ค้ำ / ไม่มี Frunk',
    },
    powerAndBattery: {
      drivetrain: 'ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด (Torsion Beam) / ดิสก์เบรก 4 ล้อ',
      powerTorque: '143 แรงม้า / 210 Nm (PRO/ULTRA) | 171 แรงม้า / 250 Nm (GT)',
      accelTopSpeed: '0–100 กม./ชม. ~9.2 วิ (PRO/ULTRA) / ~7.9 วิ (GT) | Top Speed 152–160 กม./ชม.',
      battery: '57.7 kWh (SVOLT LFP ประกอบในไทย)',
      realRange: 'วิ่งจริงในเมือง ~370–400 กม. / ทางไกล ~330–360 กม.',
      charging: 'DC สูงสุด 66–70 kW (30–80% ~38–40 นาที) / AC 6.6 kW / รองรับ V2L 3.3 kW (Ultra/GT)',
    },
    cabinAndTech: {
      screens: 'จอคู่ 10.25 นิ้ว + เรือนไมล์ 7 นิ้ว / รองรับ Apple CarPlay & Android Auto แบบไร้สาย',
      roofAndMirrors: 'หลังคากระจก Panoramic Sunroof + ม่านบังแดดไฟฟ้า (Ultra/GT) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ',
      seatsAndSteering:
        'พวงมาลัยปรับ 4 ทิศทาง (รุ่นประกอบไทยย้ายเกียร์มาที่ก้านคอพวงมาลัย) / รุ่น Ultra ได้เบาะนวดคนขับ / รุ่น GT ได้เบาะเป่าลม+นวดคู่หน้า',
      chargingPorts: 'แท่นชาร์จไร้สายอัปเกรดเป็น 50W (Ultra/GT) + USB-A / USB-C หน้า-หลัง + ช่อง 12V',
      cameraAndApp:
        'กล้อง 360° + ระบบช่วยจอดอัตโนมัติ 3 รูปแบบ IIP (Ultra/GT) / สั่งเปิดแอร์-ล็อกรถผ่าน GWM App',
    },
    reviewsAndAudit: {
      pros: [
        'ดีไซน์ Retro-Modern เป็นเอกลักษณ์ ภายในบุนุ่มหรูหราและเก็บเสียงในเมืองได้ดีเกินราคาหลังลดแคมเปญประกอบไทย',
        'รุ่น ULTRA และ GT ได้ระบบช่วยจอดอัตโนมัติ (IIP), เบาะนวดไฟฟ้า และ Wireless Charger 50W พร้อมศูนย์ GWM ทั่วประเทศ',
      ],
      consThai: [
        'ผู้ใช้ไทยใน Pantip บ่นตรงกันว่าความเร็วชาร์จ DC (~66–70 kW) ช้ากว่ารถรุ่นใหม่ปี 2025–2026 ชัดเจน ใช้เวลารอตู้ชาร์จนานกว่า',
        'พื้นที่เก็บสัมภาระท้ายรถเพียง 228 ลิตร เล็กกว่าคู่แข่งหลายรุ่น ใส่กระเป๋าเดินทางใบใหญ่หลายใบพร้อมกันลำบาก',
        'หน้าจอกลางมีอาการหน่วง (Lag) บางจังหวะ ช่วงล่างหลังคานบิดติดแข็งตึงตังบนทางขรุขระ และเสา A ค่อนข้างหนามีมุมอับสายตา',
      ],
      consGlobalAndFixes: [
        'อัปเดตปี 2024–2026 (รุ่นประกอบไทย CKD): เปลี่ยนแบตเตอรี่ทุกรุ่นย่อยเป็น LFP 57.7 kWh, ย้ายคันเกียร์ไปไว้ที่ก้านคอพวงมาลัยเพื่อเพิ่มพื้นที่วางของ, อัปเกรดชาร์จไร้สายเป็น 50W และเพิ่ม V2L มาให้แล้ว',
      ],
    },
    images: {
      front: 'https://imgcdn.zigwheels.my/large/gallery/exterior/121/1873/gwm-ora-good-cat-front-angle-low-view-767896.jpg',
      rear: 'https://imgcdn.zigwheels.my/large/gallery/exterior/121/1873/gwm-ora-good-cat-rear-angle-view-293947.jpg',
      dashboard: 'https://imgcdn.zigwheels.my/large/gallery/interior/121/1873/gwm-ora-good-cat-dashboard-view-470952.jpg',
      rearSeats: 'https://imgcdn.zigwheels.my/large/gallery/interior/121/1873/gwm-ora-good-cat-front-seats-403665.jpg',
      trunkOpen: '',
    },
  },
  {
    id: 'mg-zs-ev',
    name: 'MG ZS EV (รุ่น D / X)',
    brand: 'MG',
    bodyType: 'B-SUV',
    origin: 'นำเข้า / ประกอบไทย (ทำตลาดโดย MG ประเทศไทย)',
    tier: 'Tier 1 (ศูนย์ MG ทั่วไทย อะไหล่หาง่าย)',
    trims: [
      {
        name: 'MG ZS EV รุ่น D',
        listPrice: 949000,
        promoPrice: 829000,
        note: 'แคมเปญส่วนลด / แบต 50.3 kWh / 177 hp / ไม่มีซันรูฟและกล้อง 360°',
      },
      {
        name: 'MG ZS EV รุ่น X',
        listPrice: 1023000,
        promoPrice: 899000,
        note: 'ได้หลังคา Panoramic Sunroof / กล้อง 360° / เบาะคนขับไฟฟ้า / ระบบ ADAS ครบ + V2L',
      },
    ],
    dimensions: {
      w_l_h: '1,809 x 4,323 x 1,649 มม.',
      wheelbase: '2,585 มม.',
      groundClearance: '161 มม. (ทรง SUV ยกสูง ทัศนวิสัยดี ลุยน้ำรอระบายมั่นใจ)',
      turningRadius: '5.6 ม.',
      seating: '5 ที่นั่ง (เข้า-ออกง่าย เหมาะผู้สูงอายุและครอบครัว)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีช่องแอร์หลัง + ช่อง USB หลัง / ไม่มีที่วางแขนกลางหลัง',
      trunkCapacity: '448 ลิตร (พื้นท้ายรถปรับระดับได้ 2 ชั้น) / พับเบาะได้ 1,166 ลิตร',
      tailgateAndHood: 'ฝาท้ายเปิดมือ / ฝากระโปรงหน้าไม้ค้ำ / ไม่มี Frunk',
    },
    powerAndBattery: {
      drivetrain: 'ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด (Torsion Beam) / ดิสก์เบรก 4 ล้อ',
      powerTorque: '177 แรงม้า / แรงบิด 280 Nm',
      accelTopSpeed: '0–100 กม./ชม. ใน 8.6 วิ / ความเร็วสูงสุด 175 กม./ชม.',
      battery: '50.3 kWh (LFP ระบายความร้อนด้วยน้ำ)',
      realRange: 'วิ่งจริงในเมือง ~310–340 กม. / ทางไกล 110–120 กม./ชม. ~270–300 กม.',
      charging: 'DC สูงสุด 82–88 kW (30–80% ~30 นาที) / AC 11 kW / รองรับ V2L 2.2 kW',
    },
    cabinAndTech: {
      screens: 'จอกลาง 10 นิ้ว + เรือนไมล์ดิจิทัล 7 นิ้ว / รองรับ Apple CarPlay & Android Auto (แบบสาย)',
      roofAndMirrors: 'หลังคากระจก Panoramic Sunroof + ม่านบังแดดไฟฟ้า (รุ่น X) / กระจกมองข้างพับไฟฟ้า',
      seatsAndSteering: 'พวงมาลัยปรับ 2 ทิศทาง (ขึ้น-ลง) / เบาะคนขับปรับไฟฟ้า 6 ทิศ (รุ่น X) / ไม่มีเบาะเป่าลม',
      chargingPorts: 'แท่นชาร์จไร้สาย (รุ่น X) + USB-A / USB-C หน้า-หลัง + ช่อง 12V',
      cameraAndApp: 'กล้อง 360° (รุ่น X, ไม่มีถอยจอดอัตโนมัติ) / สั่งเปิดแอร์-เช็กสถานะผ่าน MG i-SMART',
    },
    reviewsAndAudit: {
      pros: [
        'B-SUV ไฟฟ้ารุ่นบุกเบิกที่พิสูจน์การใช้งานจริงในไทยมานาน อะไหล่และศูนย์บริการ MG หาง่ายทั่วประเทศ',
        'อัตราเร่งออกตัวทันใจ (280 Nm), ช่วงล่างนุ่มสบาย และระบบ ACC หยุดนิ่งตามคันหน้าใช้งานดี',
      ],
      consThai: [
        'ผู้ใช้ไทยบ่นเรื่องหน้าจอ i-SMART หน่วงหรือค้างบางจังหวะ และภาพกล้องรอบคันตัดช้า',
        'หลังคากระจก Panoramic Sunroof ในรุ่น X สะสมความร้อนมากเวลาจอดตากแดดเมืองไทย ต้องติดฟิล์มกันร้อนเกรดสูง',
        'เมื่อขับทางไกลความเร็ว 110–120 กม./ชม. แบต 50.3 kWh ลดเร็ว และในงบเดียวกัน MG S5 EV ตัวใหม่ได้ขับหลัง+ช่วงล่าง 5-Link ที่เหนือกว่า',
      ],
      consGlobalAndFixes: [
        'เป็นรุ่นที่กำลังทยอยถ่ายโอนตลาดไปยัง MG S5 EV จึงควรเช็กส่วนลดเงินสดและของแถมเคลียร์สต็อกให้คุ้มก่อนตัดสินใจ',
      ],
    },
    images: {
      front: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3403/mg-zs-ev-front-angle-low-view-950582.jpg',
      rear: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3403/mg-zs-ev-rear-medium-view-619311.jpg',
      dashboard: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/19/3403/mg-zs-ev-dashboard-view-664873.jpg',
      rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/19/3403/mg-zs-ev-armrest-rear-725516.jpg',
      trunkOpen: '',
    },
  },
  {
    id: 'mg-es',
    name: 'MG ES (Station Wagon)',
    brand: 'MG',
    bodyType: 'Station Wagon / Estate',
    origin: 'นำเข้า (ทำตลาดโดย MG ประเทศไทย)',
    tier: 'Tier 1 (ศูนย์ MG ทั่วไทย ขึ้นชื่อว่าอึด จุกจิกน้อย)',
    trims: [
      {
        name: 'MG ES (รุ่นเดียวในไทย)',
        listPrice: 959000,
        promoPrice: 799000,
        note: 'ราคาโปรดีลเลอร์/แคมเปญลดจากป้าย 959,000 บ. / แบต 51 kWh LFP / ท้ายแวกอนจุของใหญ่ / หลังคาทึบ',
      },
    ],
    dimensions: {
      w_l_h: '1,818 x 4,600 x 1,543 มม. (ทรงแวกอนตัวยาว 4.60 เมตร)',
      wheelbase: '2,665 มม.',
      groundClearance: '115–135 มม. (เตี้ยกว่า SUV ต้องระวังลูกระนาดและทางลาดชัน)',
      turningRadius: '5.6 ม.',
      seating: '5 ที่นั่ง (เบาะนั่งสบายสไตล์รถทัวริ่ง)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง / มีช่อง USB หลัง (ไม่มีช่องแอร์หลัง)',
      trunkCapacity: '479 ลิตร (ยาวและลึกมาก ขนกระเป๋าเดินทางใบใหญ่หรือของค้าขายได้สบาย) / พับเบาะได้ 1,367 ลิตร',
      tailgateAndHood: 'ฝาท้ายเปิดมือ / ฝากระโปรงหน้าไม้ค้ำ / ไม่มี Frunk',
    },
    powerAndBattery: {
      drivetrain: 'ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด (Torsion Beam) / ดิสก์เบรก 4 ล้อ',
      powerTorque: '177 แรงม้า / แรงบิด 280 Nm',
      accelTopSpeed: '0–100 กม./ชม. ใน 8.3 วิ / ความเร็วสูงสุด 185 กม./ชม.',
      battery: '51.0 kWh (LFP)',
      realRange: 'วิ่งจริงในเมือง ~330–360 กม. / ทางไกล ~300–320 กม.',
      charging: 'DC สูงสุด 87 kW (0–80% ~40 นาที) / AC 11 kW / รองรับ V2L 2.2 kW',
    },
    cabinAndTech: {
      screens: 'จอกลาง 10.25 นิ้ว + เรือนไมล์ดิจิทัล 7 นิ้ว / รองรับ Apple CarPlay & Android Auto (แบบสาย)',
      roofAndMirrors: 'หลังคาทึบ (ไม่ร้อนหัว หมดปัญหาม่านบังแดดและน้ำรั่วซันรูฟ) / กระจกมองข้างพับไฟฟ้า',
      seatsAndSteering: 'พวงมาลัยปรับ 4 ทิศทาง / เบาะคนขับปรับไฟฟ้า 6 ทิศ / ไม่มีเบาะเป่าลม',
      chargingPorts: 'ไม่มีแท่นชาร์จไร้สาย / มีช่อง USB-A & USB-C หน้า-หลัง + ช่อง 12V',
      cameraAndApp: 'กล้องรอบคัน 360° (ไม่มีถอยจอดอัตโนมัติ) / สั่งเปิดแอร์-ล็อกรถผ่าน MG i-SMART',
    },
    reviewsAndAudit: {
      pros: [
        'พื้นที่เก็บสัมภาระท้ายแบบ Station Wagon (479–1,367 ลิตร) ยาวและใช้งานจริงได้ดีที่สุดรุ่นหนึ่งในกลุ่มรถบ้าน/ค้าขาย',
        'พื้นฐานต่อยอดจาก MG EP ที่ขึ้นชื่อในกลุ่มผู้ใช้ไทยว่า "อึด ทน จุกจิกน้อย" ระบบไม่ซับซ้อน และหลังคาทึบไม่ร้อนแดด',
      ],
      consThai: [
        'ความสูงใต้ท้องรถเตี้ยกว่ากลุ่ม SUV ต้องคอยหยอดเมื่อเจอลูกระนาดใหญ่หรือน้ำท่วมขัง',
        'ดีไซน์ภายนอกและภายในเรียบง่ายอนุรักษ์นิยม วัสดุหลายจุดเป็นพลาสติกแข็ง และไม่มีช่องแอร์แถวหลัง',
      ],
      consGlobalAndFixes: [
        'เป็นที่นิยมมากในกลุ่มรถครอบครัวและรถใช้งานระยะทางเยอะเพราะประหยัดไฟและทนทาน (ในงบใกล้กันควรเทียบกับ GWM ORA 5 PLUS ที่เป็นแวกอนรุ่นใหม่กว่า)',
      ],
    },
    images: {
      front: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3456/mg-es-front-angle-low-view-736613.jpg',
      rear: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/MG_5_EV_%28EP_22%29_%28rear%29.jpg',
      dashboard: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/19/3456/mg-es-touch-screen-230238.jpg',
      rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/19/3456/mg-es-folding-seats-923256.jpg',
      trunkOpen: '',
    },
  },
  {
    id: 'neta-v-ii',
    name: 'NETA V-II (Lite / Smart)',
    brand: 'NETA',
    bodyType: 'City Car / Hatchback',
    origin: 'ประกอบไทย CKD (โรงงานบางชัน — เช็กสถานะศูนย์ก่อนจอง)',
    tier: 'High Risk (ศูนย์บริการลดลงมาก รออะไหล่นาน มีเรื่องร้องเรียน สคบ.)',
    trims: [
      {
        name: 'NETA V-II Lite',
        listPrice: 549000,
        promoPrice: 389000,
        note: 'ราคาโปรเคลียร์สต็อกดีลเลอร์ (เช็กเงื่อนไข Warranty ศูนย์ทางการให้ชัดเจนก่อนจ่ายเงิน) / ไม่มี ADAS',
      },
      {
        name: 'NETA V-II Smart',
        listPrice: 569000,
        promoPrice: 429000,
        note: 'เพิ่มระบบ ADAS, เบรกฉุกเฉิน AEB, แท่นชาร์จไร้สาย และใบปัดน้ำฝนหลัง',
      },
    ],
    dimensions: {
      w_l_h: '1,690 x 4,070 x 1,540 มม.',
      wheelbase: '2,420 มม.',
      groundClearance: '130 มม.',
      turningRadius: '4.85 ม. (คล่องตัวในซอยแคบ)',
      seating: '5 ที่นั่ง (ตัวรถแคบ 1.69 ม. แถวหลังนั่ง 2 คนสบายกว่า)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแบบชิ้นเดียว (ไม่แยก 60:40 และไม่ราบเรียบ) / สอดเท้าใต้เบาะหน้าได้ / ไม่มีที่วางแขนกลางและไม่มีช่องแอร์หลัง',
      trunkCapacity: '335 ลิตร / พับเบาะได้ 552 ลิตร',
      tailgateAndHood: 'ฝาท้ายเปิดมือ / ฝากระโปรงหน้าไม้ค้ำ / ไม่มี Frunk',
    },
    powerAndBattery: {
      drivetrain: 'ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด (Torsion Beam) / ดิสก์เบรก 4 ล้อ',
      powerTorque: '95 แรงม้า / แรงบิด 150 Nm',
      accelTopSpeed: '0–50 กม./ชม. ใน 3.9 วิ / ความเร็วสูงสุด 121 กม./ชม.',
      battery: '36.1 kWh (SVOLT LFP)',
      realRange: 'วิ่งจริงในเมือง ~280–310 กม. / ทางไกล ~240–260 กม.',
      charging: 'DC สูงสุด 45 kW (30–80% ~30 นาที) / AC 6.6 kW / รองรับ V2L 3.3 kW',
    },
    cabinAndTech: {
      screens: 'จอกลางแนวตั้ง 14.6 นิ้ว + เรือนไมล์ดิจิทัล 12 นิ้ว / รองรับ Apple CarPlay (รุ่น Smart)',
      roofAndMirrors: 'หลังคาทึบ / กระจกมองข้างปรับไฟฟ้า (พับมือ)',
      seatsAndSteering: 'พวงมาลัยปรับระดับไม่ได้ (Fixed) / เบาะปรับมือทั้งหมด / ไม่มีเบาะเป่าลม',
      chargingPorts: 'แท่นชาร์จไร้สาย (รุ่น Smart) + USB-A หน้า 2 + หลัง 1',
      cameraAndApp: 'กล้องถอยหลัง (ไม่มีกล้อง 360° และไม่มีถอยจอดอัตโนมัติ) / แอปควบคุมพื้นฐาน',
    },
    reviewsAndAudit: {
      pros: [
        'ราคาเคลียร์สต็อกต่ำมาก (~3.89–4.29 แสน) ได้จอใหญ่ 14.6 นิ้ว V2L และพื้นที่ท้ายรถ 335 ลิตร',
        'ขนาดตัวรถเพรียวคล่องตัว วงเลี้ยวแคบ 4.85 ม. ประหยัดไฟมากเมื่อขับใช้งานในเมือง',
      ],
      consThai: [
        'ความเสี่ยงสูงมาก (High Risk): ดีลเลอร์และศูนย์บริการ NETA ในไทยทยอยปิดตัวลดลงจากกว่า 60 สาขาเหลือราว 40 สาขา บางแห่งปฏิเสธรับรถต่างสาขา',
        'ผู้ใช้ร้องเรียนผ่าน สคบ. และสภาผู้บริโภคเรื่องรออะไหล่นานหลายเดือน โดยเฉพาะชุดชาร์จ (CDU), ระบบขับเคลื่อน และกระจกบังลมหน้า รวมถึงบางล็อตเคยจดทะเบียนป้ายขาวล่าช้า',
        'Top Speed ราว 121 กม./ชม. ช่วงล่างโคลงเมื่อวิ่งเร็วเกิน 100 กม./ชม. พวงมาลัยปรับระดับไม่ได้ และถุงลมนิรภัยมีแค่ 2 ใบ',
      ],
      consGlobalAndFixes: [
        'คำเตือนสำคัญปี 2026: หากสนใจรถราคาโปรหลุดสต็อก ต้องเช็กให้ชัวร์ว่าเป็นรถที่ได้รับการรับประกันจากศูนย์ทางการหรือไม่ มิฉะนั้นแนะนำขยับไป BYD Atto 1 หรือ Geely EX2 ที่งบใกล้กันแต่ศูนย์มั่นคงกว่ามาก',
      ],
    },
    images: {
      front: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/111/3684/neta-v-ii-front-angle-low-view-979584.jpg',
      rear: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/111/3684/neta-v-ii-rear-angle-view-222402.jpg',
      dashboard: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/111/3684/neta-v-ii-touch-screen-845110.jpg',
      rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/111/3684/neta-v-ii-rear-seats-618478.jpg',
      trunkOpen: '',
    },
  },
  {
    id: 'neta-x',
    name: 'NETA X (Comfort / Smart)',
    brand: 'NETA',
    bodyType: 'C-SUV',
    origin: 'นำเข้า (ทำตลาดโดย NETA Thailand — เช็กศูนย์และ Warranty ก่อนจอง)',
    tier: 'High Risk (ศูนย์บริการลดลง รออะไหล่นาน ต้องเช็กศูนย์ใกล้บ้านก่อนจอง)',
    trims: [
      {
        name: 'NETA X Comfort (401 กม.)',
        listPrice: 739000,
        promoPrice: 739000,
        note: 'แบต 51.8 kWh / จอ 15.6 นิ้ว / ไม่มีฝาท้ายไฟฟ้าและระบบ ADAS เต็มชุด (เช็กโปรส่วนลดดีลเลอร์)',
      },
      {
        name: 'NETA X Smart (480 กม.)',
        listPrice: 799000,
        promoPrice: 799000,
        note: 'แบตใหญ่ 62.0 kWh / ฝาท้ายไฟฟ้า / หลังคากระจก Panoramic / ระบบ ADAS ครบ + กล้อง 360°',
      },
    ],
    dimensions: {
      w_l_h: '1,860 x 4,619 x 1,628 มม. (ตัวถังใหญ่ระดับ C-SUV กว้างขวาง)',
      wheelbase: '2,770 มม. (พื้นที่วางขาเบาะหลังกว้างมาก)',
      groundClearance: '165 มม.',
      turningRadius: '5.5 ม.',
      seating: '5 ที่นั่ง (เบาะหลังกว้าง พื้นเรียบ)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB หลัง',
      trunkCapacity: '508 ลิตร (ใหญ่จุใจมาก) / พับเบาะได้ 1,388 ลิตร',
      tailgateAndHood: 'ฝาท้ายไฟฟ้า (เฉพาะรุ่น Smart) / ฝากระโปรงหน้าโช้คไฮดรอลิก / ไม่มี Frunk',
    },
    powerAndBattery: {
      drivetrain: 'ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังอิสระ Multi-link / ดิสก์เบรก 4 ล้อ',
      powerTorque: '163 แรงม้า / แรงบิด 210 Nm',
      accelTopSpeed: '0–100 กม./ชม. ใน 9.5 วิ / ความเร็วสูงสุด 150 กม./ชม.',
      battery: '51.8 / 62.0 kWh (LFP)',
      realRange: 'วิ่งจริง ~330–350 กม. (Comfort) / ~390–420 กม. (Smart)',
      charging: 'DC สูงสุด 65 kW (30–80% ~30 นาที) / AC 6.6 kW / รองรับ V2L 3.3 kW',
    },
    cabinAndTech: {
      screens: 'จอกลาง 15.6 นิ้ว (ชิป Snapdragon 8155) + เรือนไมล์ 8.9 นิ้ว / Apple CarPlay (รุ่นอัปเดต)',
      roofAndMirrors: 'หลังคากระจก Panoramic + ม่านบังแดดไฟฟ้า (รุ่น Smart) / กระจกมองข้างพับไฟฟ้า',
      seatsAndSteering: 'พวงมาลัยปรับ 4 ทิศทาง / เบาะคู่หน้าไฟฟ้าพร้อม Memory (Smart) / ไม่มีเบาะเป่าลม',
      chargingPorts: 'แท่นชาร์จไร้สาย (Smart) + USB-A / USB-C หน้า-หลัง + ช่อง 12V',
      cameraAndApp: 'กล้อง 360° (Smart, ไม่มีถอยจอดอัตโนมัติ) / สั่งงานผ่าน NETA App',
    },
    reviewsAndAudit: {
      pros: [
        'ได้ตัวถัง C-SUV ขนาดใหญ่ ฐานล้อยาว 2,770 มม. ท้ายรถจุถึง 508 ลิตร และช่วงล่างหลัง Multi-link ในราคา 7.39–7.99 แสน',
        'จอ 15.6 นิ้ว ชิป 8155 ลื่นไหลและวัสดุภายในบุนุ่มดูดีเกินราคา',
      ],
      consThai: [
        'ความเสี่ยงสูง (High Risk): ใช้เครือข่ายศูนย์บริการและระบบสต็อกอะไหล่ร่วมกับ NETA Thailand ที่จำนวนศูนย์ลดลงและมีประเด็นรออะไหล่นานในหลายพื้นที่',
        'กำลังมอเตอร์ 163 แรงม้า (แรงบิด 210 Nm) และชาร์จ DC สูงสุดราว 65 kW ถือว่าช้ากว่าคู่แข่งปี 2026 ในงบ 7–8 แสนอย่าง BYD Atto 3, AION V หรือ Deepal S05',
      ],
      consGlobalAndFixes: [
        'คำเตือนสำคัญปี 2026: ก่อนวางเงินจองต้องตรวจสอบศูนย์บริการที่เปิดทำการจริงใกล้บ้านและเอกสารยืนยันการรับประกันแบตเตอรี่จากบริษัทแม่ให้ครบถ้วน',
      ],
    },
    images: {
      front: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/111/3682/neta-x-front-angle-low-view-791131.jpg',
      rear: 'https://upload.wikimedia.org/wikipedia/commons/8/81/Neta_X_002.jpg',
      dashboard: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/111/3682/neta-x-dashboard-view-733589.jpg',
      rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/111/3682/neta-x-folding-seats-302117.jpg',
      trunkOpen: '',
    },
  },
  {
    id: 'wuling-air-ev',
    name: 'Wuling Air EV (Standard / Long Range)',
    brand: 'Wuling',
    bodyType: 'Micro EV (3 ประตู)',
    origin: 'นำเข้าจากอินโดนีเซีย (ทำตลาดโดย EV Primus)',
    tier: 'Tier 3 (ศูนย์บริการน้อย เหมาะใช้ในซอยแคบ/เมืองใหญ่)',
    trims: [
      {
        name: 'Air EV Standard Range (200 กม.)',
        listPrice: 395000,
        promoPrice: 339000,
        note: 'โปรเคลียร์สต็อก / แบต 17.3 kWh / ชาร์จ AC 2.0 kW เท่านั้น (ไม่รองรับชาร์จเร็ว DC)',
      },
      {
        name: 'Air EV Long Range (300 กม.)',
        listPrice: 465000,
        promoPrice: 369000,
        note: 'โปรเคลียร์สต็อก / แบต 26.7 kWh / ชาร์จ AC 6.6 kW / จอคู่ 10.25 นิ้ว / ไม่รองรับชาร์จเร็ว DC',
      },
    ],
    dimensions: {
      w_l_h: '1,505 x 2,974 x 1,631 มม. (สั้นและแคบที่สุดในตลาด จอดขนานได้แทบทุกซอก)',
      wheelbase: '2,010 มม.',
      groundClearance: '125 มม.',
      turningRadius: '4.3 ม. (กลับรถในซอยแคบมากได้ในวงเดียว)',
      seating: '4 ที่นั่ง (ตัวถัง 3 ประตู เบาะหลังเหมาะกับเด็กหรือระยะทางสั้น)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 50:50 / ต้องพับเบาะหน้าเพื่อก้าวเข้าแถวหลัง / ไม่มีที่วางแขนกลางและไม่มีช่องแอร์หลัง',
      trunkCapacity: 'พื้นที่ท้ายเหลือน้อยมากเมื่อกางครบ 4 ที่นั่ง (วางได้เฉพาะถุงช้อปปิ้ง) / พับเบาะหลังได้ ~704 ลิตร',
      tailgateAndHood: 'ฝาท้ายเปิดมือ / ฝาหน้าเล็กสำหรับเช็กน้ำฉีดกระจกและแบต 12V / ไม่มี Frunk',
    },
    powerAndBattery: {
      drivetrain: 'ขับเคลื่อนล้อหลัง (RWD) / ช่วงล่างหลังคานแข็ง (3-Link) / ดิสก์เบรก 4 ล้อ (รุ่น Long Range)',
      powerTorque: '41 แรงม้า / แรงบิด 110 Nm',
      accelTopSpeed: 'ความเร็วสูงสุดล็อกไว้ที่ 100 กม./ชม.',
      battery: '17.3 / 26.7 kWh (LFP มาตรฐานกันน้ำ IP67)',
      realRange: 'วิ่งจริงในเมือง ~150–170 กม. (Std) / ~220–250 กม. (Long Range)',
      charging: 'ไม่รองรับ DC Fast Charge (ชาร์จไฟบ้าน AC 2.0 kW ~8.5 ชม. หรือ AC 6.6 kW ~4 ชม.) / ไม่มี V2L',
    },
    cabinAndTech: {
      screens: 'เรือนไมล์ 7 นิ้ว (Std) หรือ จอคู่ 10.25 นิ้ว + 10.25 นิ้ว (Long Range) / เชื่อมต่อพื้นฐาน',
      roofAndMirrors: 'หลังคาทึบ / กระจกมองข้างปรับไฟฟ้า (พับมือ)',
      seatsAndSteering: 'พวงมาลัยปรับระดับไม่ได้ / เบาะปรับมือทั้งหมด / ไม่มีเบาะเป่าลม',
      chargingPorts: 'ไม่มีแท่นชาร์จไร้สาย / มีช่อง USB ด้านหน้า + ช่อง 12V',
      cameraAndApp: 'กล้องถอยหลัง + เซนเซอร์กะระยะ / แอปควบคุมพื้นฐาน (ไม่มีกล้อง 360° และไม่มีถอยจอดอัตโนมัติ)',
    },
    reviewsAndAudit: {
      pros: [
        'ตัวรถยาวไม่ถึง 3 เมตร (2.974 ม.) กว้าง 1.50 ม. หาที่จอดและมุดซอยแคบในกรุงเทพฯ ง่ายที่สุดในไทย',
        'ราคาเคลียร์สต็อก 3.39–3.69 แสนบาท ประหยัดไฟขั้นสุดสำหรับรถคันที่สองของบ้านที่ใช้วิ่งใกล้ๆ (ซื้อของ/รับ-ส่งลูก)',
      ],
      consThai: [
        'ไม่รองรับการชาร์จเร็ว DC (ชาร์จได้เฉพาะไฟบ้าน AC เท่านั้น) ห้ามนำไปใช้วิ่งข้ามจังหวัดหรือเดินทางไกลเด็ดขาด',
        'กำลัง 41 แรงม้า Top Speed 100 กม./ชม. ช่วงล่างดีดกระด้างเมื่อเจอคอสะพานหรือหลุมบ่อ และไม่มีระบบช่วยเบรกฉุกเฉิน AEB',
        'กางเบาะครบ 4 ที่นั่งแล้วแทบไม่มีที่วางของด้านหลัง ศูนย์บริการมีจำกัดและอะไหล่ตัวถังรอนาน',
      ],
      consGlobalAndFixes: [
        'เหมาะเป็นรถคันที่ 2–3 สำหรับขับในระยะ 20–50 กม./วัน และมีปลั๊กชาร์จที่บ้านเท่านั้น หากเป็นรถคันหลักควรเพิ่มงบไป BYD Atto 1 หรือ Geely EX2',
      ],
    },
    images: {
      front: 'https://imgcdn.oto.com/large/gallery/exterior/110/2615/wuling-ev-front-angle-low-view-266132.jpg',
      rear: 'https://upload.wikimedia.org/wikipedia/commons/d/d3/Wuling_Air_EV_IMG003.jpg',
      dashboard: 'https://imgcdn.oto.com/large/gallery/interior/110/2615/wuling-ev-dashboard-view-827542.jpg',
      rearSeats: '',
      trunkOpen: '',
    },
  },
  {
    id: 'vinfast-vf5',
    name: 'VinFast VF 5',
    brand: 'VinFast',
    bodyType: 'B-SUV',
    origin: 'นำเข้าจากเวียดนาม (ทำตลาดโดย VinFast ประเทศไทย)',
    tier: 'Tier 3 (แบรนด์ใหม่เพิ่งเริ่มทำตลาดในไทย ศูนย์บริการยังมีจำกัด)',
    trims: [
      {
        name: 'VinFast VF 5 Plus (ซื้อรวมแบตเตอรี่)',
        listPrice: 634000,
        promoPrice: 634000,
        note: 'ราคาเปิดตัวทางการ ~634,000 บ. (บางแคมเปญมีทางเลือกเช่าแบตเตอรี่เพื่อลดราคาตัวรถเริ่มต้น)',
      },
    ],
    dimensions: {
      w_l_h: '1,723 x 3,967 x 1,578 มม. (ทรงครอสโอเวอร์กะทัดรัด)',
      wheelbase: '2,513 มม.',
      groundClearance: '168 มม. (ใต้ท้องสูงกว่ารถเก๋งเล็กทั่วไป ลุยน้ำรอระบายได้ดี)',
      turningRadius: '5.1 ม.',
      seating: '5 ที่นั่ง (ห้องโดยสารโปร่ง ลุก-นั่งสะดวก)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 60:40 / สอดเท้าใต้เบาะหน้าได้ / มีช่อง USB หลัง / ไม่มีช่องแอร์หลังและไม่มีที่วางแขนกลาง',
      trunkCapacity: '260 ลิตร / พับเบาะได้ ~900 ลิตร',
      tailgateAndHood: 'ฝาท้ายเปิดมือ / ฝากระโปรงหน้าไม้ค้ำ / ไม่มี Frunk',
    },
    powerAndBattery: {
      drivetrain: 'ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังคานบิด (Torsion Beam) / ดิสก์เบรก 4 ล้อ',
      powerTorque: '134–136 แรงม้า / แรงบิด 135 Nm',
      accelTopSpeed: '0–100 กม./ชม. ~10.9 วิ / ความเร็วสูงสุด 130 กม./ชม.',
      battery: '37.23 kWh (LFP)',
      realRange: 'วิ่งจริงในเมือง ~210–240 กม. / ทางไกล ~190–210 กม. (NEDC ~260–268 กม.)',
      charging: 'DC Fast Charge 10–70% ราว 30 นาที / AC 6.6 kW',
    },
    cabinAndTech: {
      screens: 'จอกลาง 8 นิ้ว + เรือนไมล์ดิจิทัล 7 นิ้ว / รองรับ Apple CarPlay & Android Auto',
      roofAndMirrors: 'หลังคาทึบ / กระจกมองข้างปรับไฟฟ้า',
      seatsAndSteering: 'พวงมาลัยปรับระดับได้ / เบาะปรับมือ / ไม่มีเบาะเป่าลม',
      chargingPorts: 'ไม่มีแท่นชาร์จไร้สาย / มีช่อง USB ด้านหน้าและด้านหลัง + ช่อง 12V',
      cameraAndApp: 'กล้องมองหลัง + เซนเซอร์ถอยหลัง + เตือนจุดอับสายตา (ไม่มีกล้อง 360° และไม่มีถอยจอดอัตโนมัติ)',
    },
    reviewsAndAudit: {
      pros: [
        'ได้ตัวถังทรงครอสโอเวอร์ใต้ท้องสูง 168 มม. ทัศนวิสัยดี ช่วงล่างแน่นและพวงมาลัยคุมแม่นกว่ารถเล็กหลายรุ่น',
        'มีถุงลมนิรภัย 6 ใบ และระบบเตือนจุดอับสายตา/เตือนรถตัดหลังมาให้ครบ',
      ],
      consThai: [
        'ระยะทางวิ่งต่อการชาร์จค่อนข้างสั้น (NEDC ~260–268 กม. วิ่งจริง ~210–230 กม.) หากขับออกต่างจังหวัดต้องวางแผนแวะชาร์จบ่อย',
        'วัสดุภายในส่วนใหญ่เป็นพลาสติกแข็ง จอกลางขนาด 8 นิ้วเล็กกว่าคู่แข่งจีนในงบ 5–6 แสนบาท',
        'เครือข่ายศูนย์บริการ อะไหล่ และราคาขายต่อมือสองในไทยยังต้องรอการพิสูจน์ระยะยาว',
      ],
      consGlobalAndFixes: [
        'ในงบ ~6.3 แสนบาท ผู้ซื้อควรเปรียบเทียบกับ BYD Atto 2, JAECOO 5 EV และ Changan NEVO Q05 ที่ได้ขนาดรถ แบตเตอรี่ และหน้าจอใหญ่กว่าชัดเจน',
      ],
    },
    images: {
      front: 'https://imgcdn.oto.com/large/gallery/exterior/180/2888/vinfast-vf-5-front-angle-low-view-464813.jpg',
      rear: 'https://imgcdn.oto.com/large/gallery/exterior/180/2888/vinfast-vf-5-rear-cross-side-view-113183.jpg',
      dashboard: 'https://imgcdn.oto.com/large/gallery/interior/180/2888/vinfast-vf-5-dashboard-view-346820.jpg',
      rearSeats: 'https://imgcdn.oto.com/large/gallery/interior/180/2888/vinfast-vf-5-rear-seats-583866.jpg',
      trunkOpen: '',
    },
  },
  {
    id: 'deepal-l07',
    name: 'Deepal L07 (โปรเคลียร์สต็อกต่ำล้าน)',
    brand: 'Changan (Deepal)',
    bodyType: 'Mid-Size Fastback Sedan',
    origin: 'นำเข้า (เครือ Changan / Deepal ประเทศไทย)',
    tier: 'Tier 1 (เครือข่ายศูนย์ Deepal / Changan ครอบคลุมทั่วไทย)',
    trims: [
      {
        name: 'Deepal L07 S / Standard (แคมเปญส่วนลดพิเศษ)',
        listPrice: 1329000,
        promoPrice: 899000,
        note: 'ราคาป้ายเดิม 1.329 ล้าน แต่ช่วงโปรเคลียร์สต็อก 2025–2026 ลดลงมาต่ำล้าน (~879,000–999,000 บ. เช็กสต็อกดีลเลอร์)',
      },
    ],
    dimensions: {
      w_l_h: '1,890 x 4,820 x 1,480 มม. (ซีดาน Fastback ใหญ่ระดับ D-Segment ยาวกว่า Camry/Accord)',
      wheelbase: '2,900 มม. (ฐานล้อยาวมาก พื้นที่วางขาหลังกว้างระดับผู้บริหาร)',
      groundClearance: '150 มม.',
      turningRadius: '5.6 ม.',
      seating: '5 ที่นั่ง (ประตูกระจกไร้กรอบ Frameless สปอร์ตหรู)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 60:40 (ฝาท้ายเปิดแบบ Liftback ยกทั้งบาน ขนของชิ้นยาวง่ายมาก) / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + USB หลัง',
      trunkCapacity: '473 ลิตร / พับเบาะได้ 1,180 ลิตร + มี Frunk หน้า 71 ลิตร',
      tailgateAndHood: 'ฝาท้ายไฟฟ้า (Power Liftback) / ฝากระโปรงหน้าโช้คไฮดรอลิก + Frunk หน้า 71 ลิตร',
    },
    powerAndBattery: {
      drivetrain: 'ขับเคลื่อนล้อหลัง (RWD) / ช่วงล่างหลังอิสระ Multi-link (H-Arm) / ดิสก์เบรก 4 ล้อ',
      powerTorque: '258 แรงม้า / แรงบิด 320 Nm',
      accelTopSpeed: '0–100 กม./ชม. ใน 5.9 วิ / ความเร็วสูงสุด 170 กม./ชม.',
      battery: '66.8 kWh (CATL NMC)',
      realRange: 'วิ่งจริงในเมือง ~430–460 กม. / ทางไกล ~390–420 กม. (NEDC 540 กม.)',
      charging: 'DC สูงสุด 87 kW (30–80% ~35 นาที) / AC 7 kW / รองรับ V2L',
    },
    cabinAndTech: {
      screens: 'จอกลาง 14.6 นิ้ว หมุนหันองศาหาคนขับได้ (Sunflower Screen) + จอ AR-HUD (ไม่มีเรือนไมล์หลังพวงมาลัย) / Wireless Apple CarPlay',
      roofAndMirrors: 'หลังคากระจก Panoramic กันร้อน (ไม่มีม่านบังแดดไฟฟ้ามาให้จากโรงงาน) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ',
      seatsAndSteering: 'พวงมาลัยปรับ 4 ทิศทาง / เบาะคู่หน้าปรับไฟฟ้า + Memory + เบาะเป่าลมคู่หน้า',
      chargingPorts: 'แท่นชาร์จไร้สาย 40W + USB-A / USB-C หน้า-หลัง + ช่อง 12V',
      cameraAndApp: 'กล้อง 360° โปร่งแสงใต้ท้อง + กล้องบันทึกภาพหน้าโรงงาน / สั่งงานผ่าน Deepal App',
    },
    reviewsAndAudit: {
      pros: [
        'เมื่อได้ราคาโปรเคลียร์สต็อกต่ำล้าน (~8.79–9.99 แสน) คุ้มค่ามหาศาล ได้ซีดาน D-Segment ขับหลัง 258 แรงม้า 0–100 ใน 5.9 วินาที',
        'ดีไซน์ Fastback ประตูไร้กรอบ จอหมุนได้ AR-HUD เบาะเป่าลม ฝาท้าย Liftback และ Frunk 71 ลิตร ออปชันเทียบบรถยุโรป 2 ล้าน',
      ],
      consThai: [
        'ตัวรถยาว 4.82 ม. กว้าง 1.89 ม. ขับมุดในซอยหรือจอดตึกเก่าในกรุงเทพฯ ลำบากกว่ารถ C-Segment ชัดเจน',
        'ช่วงล่างเซ็ตมาแนวสปอร์ตติดแข็งตึงตังที่ความเร็วต่ำ และชาร์จ DC สูงสุดแค่ 87 kW (ช้ากว่าน้อง Deepal S05 ที่ได้ 151.5 kW)',
        'ไม่มีเรือนไมล์หลังพวงมาลัย ไม่มีม่านบังแดดหลังคาไฟฟ้า และตัดปุ่มกดจริงเกือบหมด ต้องสั่งงานผ่านจอกลางทั้งหมด',
      ],
      consGlobalAndFixes: [
        'เป็นแบตเตอรี่แบบ NMC (ควรชาร์จใช้งานประจำวันไว้ที่ 80–90% เพื่อถนอมอายุแบต) และต้องเช็กจำนวนรถล็อตโปรโมชันกับดีลเลอร์ก่อนจอง',
      ],
    },
    images: {
      front: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/112/3689/changan-deepal-l07-front-angle-low-view-236320.jpg',
      rear: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/112/3689/changan-deepal-l07-rear-cross-side-view-648708.jpg',
      dashboard: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/112/3689/changan-deepal-l07-dashboard-view-821622.jpg',
      rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/112/3689/changan-deepal-l07-rear-ac-controls-910186.jpg',
      trunkOpen: '',
    },
  },
];

// Verified extra real-world Thai owner feedback (2025-2026) merged into existing models
const EXTRA_VERIFIED_REVIEWS: Record<
  string,
  { pros?: string[]; consThai?: string[]; riskWarning?: string }
> = {
  'byd-atto-3-my2026': {
    consThai: [
      'ผู้ใช้ระยะยาว (หลักแสน กม.) รายงานพบอาการแร็คพวงมาลัยหลวม/มีเสียง, หัวเกียร์ทรงคันโยกลอกบาดมือ และเบาะหน้าดันศีรษะในบางสรีระ',
      'ผลจากการปรับราคาลงหลายรอบทำให้ราคาขายต่อมือสองและทุนประกันภัยชั้น 1 ลดลงค่อนข้างเร็ว',
    ],
  },
  'byd-dolphin': {
    consThai: [
      'การเก็บเสียงลมและเสียงยาง (NVH) ที่ความเร็วทางด่วนยังไม่เงียบเท่ากลุ่ม C-Segment และรุ่น Standard ช่วงล่างหลังคานบิดติดกระด้างเจอคอสะพาน',
    ],
  },
  'mg4-electric-my2026': {
    consThai: [
      'ปัญหาประจำตัวผู้ใช้ไทย: ล้อหลังฝั่งด้านในสึกไว (กินยางหลังราว 30,000 กม.) จากแรงบิด RWD และมุมตั้งล้อโรงงาน แนะนำตั้งศูนย์ร้านนอกและสลับยางสม่ำเสมอ',
      'ไม่มีไฟส่องสว่างเบาะหลังตอนกลางคืน และแท่นชาร์จไร้สายบางรุ่นย่อยทำให้มือถือไหลหลุดตำแหน่งง่ายเมื่อเลี้ยว',
    ],
  },
  'deepal-s05-bev': {
    consThai: [
      'เมื่อวิ่งทางไกลความเร็วสูง (110–120+ กม./ชม.) อัตราสิ้นเปลืองไฟขึ้นค่อนข้างไวตามทรงตัวถัง SUV และต้องปรับกระจกมองข้าง/แอร์ผ่านหน้าจอกล้วนๆ ทำให้เสียสมาธิขณะขับ',
    ],
  },
  'geely-ex5-my2026': {
    consThai: [
      'น้ำหนักส่วนหน้ามากตามสไตล์ขับหน้า (FWD) ทำให้เข้าโค้งเร็วมีอาการหน้าดื้อ (Understeer) และช่วงล่างนิ่มที่มีจังหวะเด้งซ้ำ (Bounce) บนถนนขรุขระอาจทำให้คนนั่งหลังเวียนหัวได้',
      'ซอฟต์แวร์บางจุดแปลภาษาไทยยังไม่สมบูรณ์เต็มที่ และสัญญาณอินเทอร์เน็ตในที่จอดรถใต้ดินเชื่อมต่อช้าในบางพื้นที่',
    ],
  },
  'changan-lumin': {
    riskWarning: 'ความเร็วสูงสุดล็อกไว้ที่ 101 กม./ชม. (48 แรงม้า) และรุ่นเริ่มต้นชาร์จได้เฉพาะ AC — เหมาะใช้ในซอย/ในเมืองเท่านั้น ไม่เหมาะวิ่งทางด่วนหรือข้ามจังหวัด',
  },
  'neta-v-ii': {
    riskWarning: 'เตือนความเสี่ยงสูง (High Risk): ศูนย์บริการ NETA ในไทยลดจำนวนลงและมีปัญหาอะไหล่บางรายการ (เช่น CDU/กระจกหน้า) รอนานหลายเดือน ควรเช็กศูนย์ใกล้บ้านและเอกสาร Warranty ศูนย์ทางการก่อนตัดสินใจ',
  },
  'neta-x': {
    riskWarning: 'เตือนความเสี่ยงสูง (High Risk): ใช้เครือข่ายศูนย์และสต็อกอะไหล่ร่วมกับ NETA Thailand ที่จำนวนศูนย์ลดลงและรออะไหล่นาน ต้องตรวจสอบศูนย์ที่ยังเปิดให้บริการจริงใกล้บ้านก่อนจอง',
  },
  'wuling-air-ev': {
    riskWarning: 'ข้อจำกัดสำคัญ: ไม่รองรับการชาร์จเร็ว DC (ชาร์จไฟบ้าน AC เท่านั้น) และ Top Speed 100 กม./ชม. เหมาะเป็นรถคันที่ 2 สำหรับขับในเมืองใกล้บ้านที่มีที่ชาร์จส่วนตัว',
  },
};

function buildHighlights(car: EVModel): string[] {
  const meta = getEVComputedMeta(car);
  const items: string[] = [];

  if (meta.maxDcKw >= 150) {
    items.push(`ชาร์จเร็วมาก DC ${meta.maxDcKw} kW`);
  } else if (meta.maxDcKw >= 100) {
    items.push(`ชาร์จเร็ว DC ${meta.maxDcKw} kW`);
  } else if (meta.maxDcKw === 0) {
    items.push('ชาร์จไฟบ้าน AC เท่านั้น (ไม่มี DC)');
  }

  if (meta.isAWD) {
    items.push(`ขับเคลื่อน 4 ล้อ AWD (${meta.maxHorsepower} hp)`);
  } else if (meta.isRWD) {
    items.push(`ขับเคลื่อนล้อหลัง RWD (${meta.maxHorsepower} hp)`);
  } else if (meta.maxHorsepower >= 200) {
    items.push(`มอเตอร์แรง ${meta.maxHorsepower} แรงม้า`);
  }

  if (/Multi-link|5-Link|Double Wishbone/i.test(car.powerAndBattery.drivetrain)) {
    items.push('ช่วงล่างหลังอิสระ Multi-link / 5-Link');
  }

  if (meta.hasFrunk) {
    const frunkMatch = (car.rearAndCargo.tailgateAndHood + ' ' + car.rearAndCargo.trunkCapacity).match(
      /Frunk[^0-9]*(\d+)\s*ลิตร/i
    );
    items.push(frunkMatch ? `มี Frunk หน้า ${frunkMatch[1]} ลิตร` : 'มีช่องเก็บของหน้า (Frunk)');
  }

  if (meta.hasVentilatedSeats) {
    items.push('มีเบาะเป่าลมคู่หน้า');
  }

  if (meta.hasAutoPark) {
    items.push('มีระบบถอยจอดอัตโนมัติ');
  }

  if (/ตู้เย็น/i.test(car.rearAndCargo.tailgateAndHood)) {
    items.push('มีตู้เย็นคอมเพรสเซอร์ในรถ');
  }

  if (/6 kW/i.test(car.powerAndBattery.charging)) {
    items.push('จ่ายไฟ V2L แรงถึง 6 kW');
  }

  if (meta.isCKD && items.length < 4) {
    items.push('ประกอบไทย (CKD)');
  }

  if (meta.maxRealRangeKm >= 420 && items.length < 4) {
    items.push(`วิ่งจริงได้ถึง ~${meta.maxRealRangeKm} กม.`);
  }

  if (items.length < 3 && car.reviewsAndAudit.pros[0]) {
    items.push(car.reviewsAndAudit.pros[0].slice(0, 56) + (car.reviewsAndAudit.pros[0].length > 56 ? '…' : ''));
  }

  return items.slice(0, 4);
}

const NEW_ADDITION_IDS = new Set(ADDITIONAL_VERIFIED_EV_MODELS.map((m) => m.id));

const COMBINED_RAW: EVModel[] = [
  // Group 1: City Car & Hatchback (insert ORA Good Cat, NETA V-II, Wuling Air EV naturally)
  ...ALL_EV_DATA.slice(0, 4),
  ADDITIONAL_VERIFIED_EV_MODELS.find((m) => m.id === 'wuling-air-ev')!,
  ADDITIONAL_VERIFIED_EV_MODELS.find((m) => m.id === 'neta-v-ii')!,
  ...ALL_EV_DATA.slice(4, 10),
  ADDITIONAL_VERIFIED_EV_MODELS.find((m) => m.id === 'gwm-ora-good-cat-ckd')!,
  // Group 2: B-SUV / Compact SUV / Wagon
  ...ALL_EV_DATA.slice(10, 20),
  ADDITIONAL_VERIFIED_EV_MODELS.find((m) => m.id === 'vinfast-vf5')!,
  ADDITIONAL_VERIFIED_EV_MODELS.find((m) => m.id === 'mg-zs-ev')!,
  ADDITIONAL_VERIFIED_EV_MODELS.find((m) => m.id === 'mg-es')!,
  // Group 3: C-SUV / D-SUV / Sedan / Fastback / MPV / Pickup
  ...ALL_EV_DATA.slice(20, 27),
  ADDITIONAL_VERIFIED_EV_MODELS.find((m) => m.id === 'neta-x')!,
  ...ALL_EV_DATA.slice(27, 29),
  ADDITIONAL_VERIFIED_EV_MODELS.find((m) => m.id === 'deepal-l07')!,
  ...ALL_EV_DATA.slice(29),
];

// Verified real-photo overrides to fix wrong-model duplicates (OMODA 4 EV, Chery Q, Leapmotor B03X),
// replace dead/403/timeout links, and upgrade same-model duplicate angles with distinct verified photos.
const VERIFIED_IMAGE_OVERRIDES: Record<string, Partial<EVModel['images']>> = {
  'byd-atto-1': {
    rear: 'https://imgcdn.oto.com/large/gallery/exterior/177/3260/byd-atto-1-rear-cross-side-view-145439.jpg',
  },
  'wuling-binguo-ev': {
    trunkOpen: 'https://imgcdn.oto.com/large/gallery/interior/110/2845/wuling-binguo-ev-trunk-open-184413.jpg',
  },
  'chery-q': {
    front: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/118/3857/chery-q-front-angle-low-view-361930.jpg',
    rear: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/118/3857/chery-q-full-rear-view-323615.jpg',
    dashboard: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/118/3857/chery-q-dashboard-view-549754.jpg',
    rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/118/3857/chery-q-rear-seats-340899.jpg',
    trunkOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/118/3857/chery-q-trunk-open-522613.jpg',
  },
  'nio-firefly': {
    trunkOpen: '',
  },
  'changan-nevo-q05': {
    trunkOpen: '',
  },
  'leapmotor-b10': {
    rear: 'https://imgcdn.oto.com/large/gallery/exterior/199/3357/leapmotor-b10-rear-angle-view-852317.jpg',
    dashboard: 'https://imgcdn.oto.com/large/gallery/interior/199/3357/leapmotor-b10-dashboard-view-629770.jpg',
    rearSeats: 'https://imgcdn.oto.com/large/gallery/interior/199/3357/leapmotor-b10-rear-seats-283555.jpg',
  },
  'leapmotor-b03x': {
    front: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/Leapmotor_A10_001.jpg',
    rear: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Leapmotor_A10_002.jpg',
    dashboard: '',
    rearSeats: '',
    trunkOpen: '',
  },
  'omoda-4-ev': {
    front: 'https://imgcdn.oto.com/large/gallery/exterior/220/3387/omoda-o4-front-angle-low-view-519149.jpg',
    rear: 'https://imgcdn.oto.com/large/gallery/exterior/220/3387/omoda-o4-rear-cross-side-view-576185.jpg',
    dashboard: '',
    rearSeats: '',
    trunkOpen: '',
  },
  'mg-s5-ev': {
    trunkOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3697/mg-s5-ev-trunk-open-676347.jpg',
  },
  'byd-atto-3-my2026': {
    trunkOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/107/3581/byd-atto-3-trunk-open-709500.jpg',
  },
  'deepal-s05-bev': {
    rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/112/3693/changan-deepal-s05-rear-seats-474961.jpg',
    trunkOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/112/3693/changan-deepal-s05-trunk-open-481028.jpg',
  },
  'geely-ex5-my2026': {
    rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/110/3678/geely-ex5-rear-seats-198583.jpg',
    trunkOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/110/3678/geely-ex5-folding-seats-988748.jpg',
  },
  'gac-aion-v': {
    rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/113/3704/aion-v-rear-seats-265391.jpg',
    trunkOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/113/3704/aion-v-folding-seats-585906.jpg',
  },
  'gac-aion-y-plus': {
    rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/113/3705/aion-y-plus-rear-seats-497239.jpg',
    trunkOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/113/3705/aion-y-plus-folding-seats-399242.jpg',
  },
  'leapmotor-c10': {
    front: 'https://imgcdn.zigwheels.my/large/gallery/exterior/172/2404/leapmotor-c10-front-angle-low-view-550058.jpg',
    rear: 'https://imgcdn.zigwheels.my/large/gallery/exterior/172/2404/leapmotor-c10-full-rear-view-827005.jpg',
    dashboard: 'https://imgcdn.zigwheels.my/large/gallery/interior/172/2404/leapmotor-c10-dashboard-view-912124.jpg',
    rearSeats: 'https://imgcdn.zigwheels.my/large/gallery/interior/172/2404/leapmotor-c10-rear-seats-885226.jpg',
    trunkOpen: 'https://imgcdn.zigwheels.my/large/gallery/interior/172/2404/leapmotor-c10-trunk-open-108607.jpg',
  },
  'byd-m6': {
    rearSeats: 'https://imgcdn.oto.com/large/gallery/interior/177/3039/byd-m6-folding-seats-899373.jpg',
    trunkOpen: 'https://imgcdn.oto.com/large/gallery/roadtest/177/3039/byd-m6-trunk-open-651016.jpg',
  },
  'geely-riddara-rd6': {
    front: 'https://upload.wikimedia.org/wikipedia/commons/0/0a/2025_Riddara_RD6_Econ_63_kWh.jpg',
    dashboard: 'https://upload.wikimedia.org/wikipedia/commons/0/03/2022_Radar_RD6_interior.jpg',
  },
};

export const FULL_EV_CATALOG: EnrichedEVModel[] = COMBINED_RAW.map((car) => {
  const extra = EXTRA_VERIFIED_REVIEWS[car.id];
  const imgOverride = VERIFIED_IMAGE_OVERRIDES[car.id];
  const withImages: EVModel = imgOverride
    ? {
        ...car,
        images: {
          ...car.images,
          ...imgOverride,
        },
      }
    : car;

  const merged: EVModel = extra
    ? {
        ...withImages,
        reviewsAndAudit: {
          pros: [...withImages.reviewsAndAudit.pros, ...(extra.pros ?? [])],
          consThai: [...withImages.reviewsAndAudit.consThai, ...(extra.consThai ?? [])],
          consGlobalAndFixes: withImages.reviewsAndAudit.consGlobalAndFixes,
        },
      }
    : withImages;

  return {
    ...merged,
    highlights: buildHighlights(merged),
    riskWarning: extra?.riskWarning,
    isNewAddition: NEW_ADDITION_IDS.has(car.id),
  };
});

export function getShortGroundClearance(car: EVModel): string {
  const match = car.dimensions.groundClearance.match(/(\d+(?:–\d+)?)\s*มม\./);
  return match ? `${match[1]} มม.` : car.dimensions.groundClearance.split('(')[0].trim();
}

export function getShortRealRange(car: EVModel): string {
  const meta = getEVComputedMeta(car);
  if (meta.maxRealRangeKm > 0) return `~${meta.maxRealRangeKm} กม.`;
  return car.powerAndBattery.realRange.slice(0, 24);
}
