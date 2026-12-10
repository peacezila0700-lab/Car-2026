import { ALL_EV_DATA, getEVComputedMeta, type EVModel } from './evData';
import {
  getEV30PointDeepAudit,
  type EV30PointAudit,
  type EVHomeChargingBreakdown,
} from './ev30PointDeepAudit';
import {
  SUB_2M_VERIFIED_EV_MODELS,
  VERIFIED_SIDE_IMAGE_URLS,
  getEVPracticalAudit,
  type EVPracticalAudit,
} from './evSub2MCatalog';

export type { EVPracticalAudit, EV30PointAudit, EVHomeChargingBreakdown };

export interface EnrichedEVModel extends EVModel {
  highlights: string[];
  practicalAudit: EVPracticalAudit;
  deep30Audit: EV30PointAudit;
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
  {
    id: 'lepas-l6-ev',
    name: 'LEPAS L6 EV',
    brand: 'LEPAS (Chery)',
    bodyType: 'C-SUV',
    origin: 'ประกอบไทย CKD / นำเข้า CBU (โรงงาน Chery Group จ.ระยอง)',
    tier: 'Tier 2 (เครือ Chery Group / OMODA & JAECOO ประเทศไทย — ศูนย์กำลังขยายสู่ 50 แห่ง)',
    trims: [
      {
        name: 'L6 Dynamic (ประกอบไทย CKD)',
        listPrice: 769900,
        promoPrice: 729900,
        note: 'ราคาพิเศษ Early Bird 729,900 บ. (1,000 คันแรก Motor Expo ธ.ค. 2026) / แบต LFP 65.05 kWh / ล้อ 18 นิ้ว / เบาะคนขับไฟฟ้า 6 ทิศ / ลำโพง 6 ตัว / ถุงลม 6 ใบ / ADAS 15 ระบบ (ไม่มีเบาะเป่าลม, ซันรูฟ และฝาท้ายไฟฟ้า)',
      },
      {
        name: 'L6 Premium (นำเข้า CBU)',
        listPrice: 829000,
        promoPrice: 799900,
        note: 'ราคาโปร 799,900 บ. (ก่อนปรับเป็น 829,000 บ. ปี 2570) / ล้อ 19 นิ้ว / เบาะเป่าลมคู่หน้า / คนขับไฟฟ้า 10 ทิศ+Memory / หลังคา Panoramic + ม่านไฟฟ้า / ฝาท้ายไฟฟ้า / ลำโพง SONY 8 ตัว / ถุงลม 7 ใบ / ADAS 17 ระบบ + ถอยจอดอัตโนมัติ APA',
      },
    ],
    dimensions: {
      w_l_h: '1,852 x 4,570 x 1,683 มม. (ขนาดใกล้เคียง BYD Atto 3 / MG S5 EV / GAC AION V)',
      wheelbase: '2,700 มม.',
      groundClearance: '180 มม. (ยกสูงโปร่งและลุยน้ำลึกได้ถึง 500 มม.)',
      turningRadius: '5.6 ม. (วงเลี้ยวแคบระดับเดียวกับ C-SUV ทั่วไป)',
      seating: '5 ที่นั่ง (ภายในโทนสีดำในรุ่น Dynamic / เลือกได้ดำหรือน้ำตาล-เบจในรุ่น Premium)',
    },
    rearAndCargo: {
      rearSeats:
        'พับพนักพิงหลังแยก 60:40 (พับเกือบราบ) / สอดเท้าใต้เบาะหน้าได้ / มีที่วางแขนกลางหลัง + ช่องแอร์หลัง + ช่อง USB-C หลัง',
      trunkCapacity: '435 ลิตร (+ ช่องเก็บของใต้พื้นท้าย 99 ลิตร) / พับเบาะได้ 1,255 ลิตร + มี Frunk หน้า 38 ลิตร',
      tailgateAndHood:
        'ฝาท้ายไฟฟ้าอัตโนมัติ (เฉพาะรุ่น Premium, รุ่น Dynamic ปลดล็อกไฟฟ้าเปิดมือ) / ฝากระโปรงหน้าโช้คแก๊สคู่ + มี Frunk หน้า 38 ลิตร',
    },
    powerAndBattery: {
      drivetrain: 'ขับเคลื่อนล้อหน้า (FWD) / ช่วงล่างหลังอิสระ Multi-link / ดิสก์เบรก 4 ล้อ พร้อมคาลิปเปอร์แดง',
      powerTorque: '218 แรงม้า (160 kW) / แรงบิด 275 Nm',
      accelTopSpeed: '0–100 กม./ชม. ใน 7.9 วิ / ความเร็วสูงสุด 160 กม./ชม.',
      battery: '65.05 kWh (LFP / รับประกันแบตเตอรี่ตลอดอายุการใช้งาน Lifetime Warranty)',
      realRange: 'วิ่งจริงในเมือง ~400–430 กม. / ทางไกล ~350–380 กม. (NEDC 500–540 กม.)',
      charging: 'DC สูงสุด 120 kW (30–80% ใน 20 นาที) / AC 6.6 kW / รองรับ V2L 3.3 kW',
    },
    cabinAndTech: {
      screens:
        'จอกลางแนวตั้ง 13.2 นิ้ว 2K (ชิป Snapdragon 8155) + เรือนไมล์ดิจิทัล 8.8 นิ้ว / Apple CarPlay & Android Auto ไร้สาย',
      roofAndMirrors:
        'หลังคากระจก Panoramic Sunroof + ม่านบังแดดไฟฟ้า (เฉพาะรุ่น Premium, รุ่น Dynamic หลังคาทึบ) / กระจกมองข้างพับไฟฟ้าอัตโนมัติ',
      seatsAndSteering:
        'พวงมาลัยปรับ 4 ทิศทาง / รุ่น Dynamic คนขับไฟฟ้า 6 ทิศ / รุ่น Premium คนขับไฟฟ้า 10 ทิศ + Memory + Welcome Seat + เบาะเป่าลม/อุ่นคู่หน้า',
      chargingPorts: 'แท่นชาร์จไร้สาย 50W (รุ่น Premium) + USB-A 1 + USB-C 3 หน้า-หลัง + ช่อง 12V',
      cameraAndApp:
        'กล้อง 360° โปร่งแสงใต้ท้อง (540°) + Sentry Mode บันทึกรอบคัน + ช่วยถอยจอดอัตโนมัติ APA & ถอยหลังอัตโนมัติ 50 ม. TRA (รุ่น Premium) / สั่งงานผ่าน LEPAS App',
    },
    reviewsAndAudit: {
      pros: [
        'ได้แพ็กเกจประกันเด่นมาก: รับประกันแบตเตอรี่ตลอดอายุการใช้งาน (Lifetime Warranty) + ประกันตัวรถ 8 ปี / 200,000 กม. + ฟรี Home Charger และประกันชั้น 1',
        'รุ่นประกอบไทย Dynamic โปร 729,900 บ. ได้แบตใหญ่ 65.05 kWh ชาร์จ DC 120 kW (30–80% 20 นาที), ช่วงล่างหลัง Multi-link, ใต้ท้องสูง 180 มม. ลุยน้ำ 500 มม. และมี Frunk 38 ลิตร + หลุมท้าย 99 ลิตร',
      ],
      consThai: [
        'รุ่นเริ่มต้น Dynamic 729,900 บ. ถูกตัดออปชันหลักออกหลายรายการ เช่น ไม่มีซันรูฟ, ไม่มีฝาท้ายไฟฟ้า, ไม่มีเบาะเป่าลม, ไม่มี Wireless Charger 50W และไม่ได้ระบบช่วยจอด APA (ต้องขยับไปรุ่น Premium 799,900 บ.)',
        'ชาร์จไฟบ้าน AC รองรับสูงสุด 6.6 kW (ไม่รองรับ 3 เฟส 11 kW) ชาร์จเต็มจาก 0–100% ที่บ้านใช้เวลาราว 9.5–10 ชม. และเป็นขับเคลื่อนล้อหน้า (FWD)',
        'แบรนด์ LEPAS เป็นแบรนด์ใหม่ลำดับที่ 4 ในเครือ Chery Group เพิ่งเริ่มขยายโชว์รูมและศูนย์บริการแยกจาก OMODA & JAECOO ต้องเช็กศูนย์ใกล้บ้านก่อนจอง',
      ],
      consGlobalAndFixes: [
        'เปิดตัวเวอร์ชันพวงมาลัยขวาแห่งแรกของโลกที่ประเทศไทย ก.ค. 2026 และเริ่มขึ้นไลน์ประกอบไทย (CKD) ที่ จ.ระยอง ปลายปี 2026 พร้อมรุ่นย่อย Dynamic ทำราคา Early Bird แข่งกับ Atto 3 / EX5 / S05 โดยตรง',
      ],
    },
    images: {
      front: 'https://autolifethailand.tv/wp-content/uploads/2026/07/LEPAS_L6_EV_TH_001.jpg',
      side: 'https://autolifethailand.tv/wp-content/uploads/2026/07/LEPAS_L6_EV_TH_012.jpg',
      rear: 'https://autolifethailand.tv/wp-content/uploads/2026/07/LEPAS_L6_EV_TH_011.jpg',
      hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/07/LEPAS_L6_EV_TH_035.jpg',
      dashboard: 'https://autolifethailand.tv/wp-content/uploads/2026/07/LEPAS_L6_EV_TH_003.jpg',
      centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2026/07/LEPAS_L6_EV_TH_060.jpg',
      rearSeats: 'https://autolifethailand.tv/wp-content/uploads/2026/07/LEPAS_L6_EV_TH_069.jpg',
      rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2026/07/LEPAS_L6_EV_TH_074.jpg',
      trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/07/LEPAS_L6_EV_TH_073.jpg',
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

const NEW_ADDITION_IDS = new Set([
  ...ADDITIONAL_VERIFIED_EV_MODELS.map((m) => m.id),
  ...SUB_2M_VERIFIED_EV_MODELS.map((m) => m.id),
]);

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
  // Group 3: C-SUV / D-SUV / Sedan / Fastback / MPV / Pickup (Under 1M)
  ...ALL_EV_DATA.slice(20, 23),
  ADDITIONAL_VERIFIED_EV_MODELS.find((m) => m.id === 'lepas-l6-ev')!,
  ...ALL_EV_DATA.slice(23, 27),
  ADDITIONAL_VERIFIED_EV_MODELS.find((m) => m.id === 'neta-x')!,
  ...ALL_EV_DATA.slice(27, 29),
  ADDITIONAL_VERIFIED_EV_MODELS.find((m) => m.id === 'deepal-l07')!,
  ...ALL_EV_DATA.slice(29),
  // Group 4: Popular 1M – 2M THB Thailand EVs (Seal, Sealion 7, S07, G6, Model 3, Model Y, Zeekr X, EX30, Hyptec HT, ORA 07, Maxus 7, E07, IONIQ 5)
  ...SUB_2M_VERIFIED_EV_MODELS,
];

// Verified real-photo overrides to fix wrong-model duplicates (OMODA 4 EV, Chery Q, Leapmotor B03X),
// replace dead/403/timeout links, and upgrade same-model duplicate angles with distinct verified photos.
const VERIFIED_IMAGE_OVERRIDES: Record<string, Partial<EVModel['images']>> = {
  'byd-atto-1': {
    rear: 'https://imgcdn.oto.com/large/gallery/exterior/177/3260/byd-atto-1-rear-cross-side-view-145439.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_ATTO_1_TH_2026_022.jpg',
    dashboard: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_ATTO_1_TH_2026_003.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_ATTO_1_TH_2026_025.jpg',
    rearSeats: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_ATTO_1_TH_2026_004.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_ATTO_1_TH_2026_005.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_ATTO_1_TH_2026_066.jpg',
  },
  'geely-ex2': {
    front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Geely_Xingyuan_001.jpg/960px-Geely_Xingyuan_001.jpg',
    side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Geely_Xingyuan_003.jpg/960px-Geely_Xingyuan_003.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2025/11/GEELY_EX2_014.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2025/11/GEELY_EX2_063_1.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2025/11/GEELY_EX2_005.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2025/11/GEELY_EX2_078.jpg',
  },
  'wuling-binguo-ev': {
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/07/Wuling_Binguo_022.jpg',
    centerConsole: 'https://imgcdn.oto.com/large/gallery/interior/110/2845/wuling-binguo-ev-center-console-807928.jpg',
    rearSeats: 'https://autolifethailand.tv/wp-content/uploads/2024/07/Wuling_Binguo_064.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2024/07/Wuling_Binguo_071.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/07/Wuling_Binguo_068.jpg',
  },
  'changan-lumin': {
    side: 'https://autolifethailand.tv/wp-content/uploads/2024/03/ChangAn_Lumin_ex_011.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/03/ChangAn_Lumin_ex_014.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2024/03/ChangAn_Lumin_ex_032.jpg',
    rearSeats: 'https://autolifethailand.tv/wp-content/uploads/2024/03/ChangAn_Lumin_ex_072.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2024/03/ChangAn_Lumin_ex_077.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/03/ChangAn_Lumin_ex_074.jpg',
  },
  'wuling-air-ev': {
    side: 'https://imgcdn.oto.com/large/gallery/exterior/110/2615/wuling-ev-front-side-view-934978.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2023/06/Wuling_Air_EV_exterior_010.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2023/06/Wuling_Air_EV_interior_011.jpg',
    rearSeats: 'https://autolifethailand.tv/wp-content/uploads/2023/06/Wuling_Air_EV_interior_012.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2023/06/Wuling_Air_EV_interior_001.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2023/06/Wuling_Air_EV_interior_016.jpg',
  },
  'neta-v-ii': {
    side: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/111/3684/neta-v-ii-side-view-812449.jpg',
    hoodOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/111/3684/neta-v-ii-front-medium-view-989031.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2024/03/NETA_V2_in_073.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2024/03/NETA_V2_in_063.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/03/NETA_V2_in_060.jpg',
  },
  'chery-q': {
    front: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/118/3857/chery-q-front-angle-low-view-361930.jpg',
    side: 'https://motoristprod.s3.amazonaws.com/editors/images/1789445893411-mReview+Chery+Q+a+compact+city+hatchback+yet+surprisingly+practical12.jpg',
    rear: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/118/3857/chery-q-full-rear-view-323615.jpg',
    hoodOpen: 'https://motoristprod.s3.amazonaws.com/editors/images/1789445830282-mReview+Chery+Q+a+compact+city+hatchback+yet+surprisingly+practical3.jpg',
    dashboard: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/118/3857/chery-q-dashboard-view-549754.jpg',
    centerConsole: 'https://motoristprod.s3.amazonaws.com/editors/images/1789445909393-mReview+Chery+Q+a+compact+city+hatchback+yet+surprisingly+practical14.jpg',
    rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/118/3857/chery-q-rear-seats-340899.jpg',
    rearToFront: 'https://motoristprod.s3.amazonaws.com/editors/images/1789445944754-mReview+Chery+Q+a+compact+city+hatchback+yet+surprisingly+practical5.jpg',
    trunkOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/118/3857/chery-q-trunk-open-522613.jpg',
  },
  'gac-aion-ut': {
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/11/GAC_AION_UT_029.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2026/11/GAC_AION_UT_106.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2026/10/GAC_AION_UT_CROSS_TH_012.jpg',
  },
  'mg-urban': {
    front: 'https://motoristprod.s3.amazonaws.com/editors/images/1795428297419-mreview-mg-mg4-urban-the-grown-up-hatchback-featured.webp',
    side: 'https://motoristprod.s3.amazonaws.com/editors/images/1795433800693-1795433800693.png',
    rear: 'https://motoristprod.s3.amazonaws.com/editors/images/1795433554233-071A0719.webp',
    hoodOpen: 'https://motoristprod.s3.amazonaws.com/editors/images/1795433620539-071A0805.webp',
    dashboard: 'https://motoristprod.s3.amazonaws.com/editors/images/1795433578784-071A0829.webp',
    centerConsole: 'https://motoristprod.s3.amazonaws.com/editors/images/1795433682021-071A0835.webp',
    rearSeats: 'https://motoristprod.s3.amazonaws.com/editors/images/1795433676188-071A0860.webp',
    rearToFront: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/2024_Wuling_Cloud_EV_Interior.jpg/960px-2024_Wuling_Cloud_EV_Interior.jpg',
    trunkOpen: 'https://motoristprod.s3.amazonaws.com/editors/images/1795433631072-071A0858.webp',
  },
  'byd-dolphin': {
    hoodOpen: 'https://imgcdn.oto.com/large/gallery/exterior/177/2883/byd-dolphin-grille-view-896835.jpg',
    centerConsole: 'https://babydrive.com.au/wp-content/uploads/2024/04/BYD_DOLPHIN_EV_2024_52.jpg',
    rearToFront: 'https://imgcdn.oto.com/large/gallery/interior/177/2883/byd-dolphin-passengers-view-968369.jpg',
    trunkOpen: 'https://babydrive.com.au/wp-content/uploads/2024/04/BYD_DOLPHIN_EV_2024_32.jpg',
  },
  'mg4-electric-my2026': {
    hoodOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3458/mg-4-electric-grille-view-982501.jpg',
    centerConsole: 'https://babydrive.com.au/wp-content/uploads/2023/10/2023_MG4_EV_SUV_22.jpg',
    rearToFront: 'https://babydrive.com.au/wp-content/uploads/2023/10/2023_MG4_EV_SUV_13-1024x683.jpg',
    rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/19/3458/mg-4-electric-passengers-view-679067.jpg',
    trunkOpen: 'https://babydrive.com.au/wp-content/uploads/2023/10/2023_MG4_EV_SUV_1-1024x683.jpg',
  },
  'nio-firefly': {
    hoodOpen: 'https://s3-ap-southeast-1.amazonaws.com/motoristprod/editors%2Fimages%2F1783419518480-2026+Nio+Firefly+Motorist+Review+4.jpg',
    dashboard: 'https://autolifethailand.tv/wp-content/uploads/2026/03/NIO_FireFly_TH_043.jpg',
    centerConsole: 'https://motoristprod.s3.amazonaws.com/editors/images/1783415105848-2026+Nio+Firefly+Motorist+Review+1.jpg',
    rearSeats: 'https://autolifethailand.tv/wp-content/uploads/2026/03/NIO_FireFly_TH_042.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2026/03/NIO_FireFly_TH_039.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/03/NIO_FireFly_TH_057.jpg',
  },
  'gwm-ora-good-cat-ckd': {
    side: 'https://imgcdn.zigwheels.my/large/gallery/exterior/121/1873/gwm-ora-good-cat-rear-cross-view-545658.jpg',
    hoodOpen: 'https://imgcdn.oto.com/large/gallery/exterior/169/2819/gwm-ora-03-headlight-676573.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2024/01/ORA_Goodcat_GT_in_060.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2024/01/ORA_Goodcat_GT_in_082.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/01/ORA_Goodcat_GT_in_078.jpg',
  },
  'jaecoo-5-ev': {
    hoodOpen: 'https://motoristprod.s3.amazonaws.com/editors/images/1791256415341-JAECOO+5+EV+%E2%80%93+The+ever-popular+value+EV+has+evolved+for+20263.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2026/08/JAECOO_5_EV_ULTRA_003.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2026/01/Jaecoo_5_ev_interior_001.jpg',
    trunkOpen: 'https://motoristprod.s3.amazonaws.com/editors/images/1791256475248-JAECOO+5+EV+%E2%80%93+The+ever-popular+value+EV+has+evolved+for+20269.jpg',
  },
  'changan-nevo-q05': {
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/12/Changan_NEVO_Q05_040.jpg',
    dashboard: 'https://autolifethailand.tv/wp-content/uploads/2026/12/Changan_NEVO_Q05_003.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2026/06/Changan_NEVO_Q05_140.jpg',
    rearSeats: 'https://autolifethailand.tv/wp-content/uploads/2026/06/Changan_NEVO_Q05_144.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2026/06/Changan_NEVO_Q05_158.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/06/Changan_NEVO_Q05_156.jpg',
  },
  'byd-atto-2': {
    front: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_ATTO_2_TH_2026_014.jpg',
    side: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_ATTO_2_TH_2026_008.jpg',
    rear: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_ATTO_2_TH_2026_018.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_ATTO_2_TH_2026_021.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_ATTO_2_TH_2026_023.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_ATTO_2_TH_2026_005.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_ATTO_2_TH_2026_065.jpg',
  },
  'chery-v23': {
    front: 'https://autolifethailand.tv/wp-content/uploads/2025/09/CHERY_V23_TH_034.jpg',
    side: 'https://autolifethailand.tv/wp-content/uploads/2025/09/CHERY_V23_TH_033.jpg',
    rear: 'https://autolifethailand.tv/wp-content/uploads/2025/09/CHERY_V23_TH_036.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2025/09/CHERY_V23_TH_035.jpg',
    dashboard: 'https://autolifethailand.tv/wp-content/uploads/2025/09/CHERY_V23_TH_003.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2026/11/CHERY_V23_TH_057.jpg',
    rearSeats: 'https://autolifethailand.tv/wp-content/uploads/2025/09/CHERY_V23_TH_004.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2025/09/CHERY_V23_TH_153.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2025/09/CHERY_V23_TH_148.jpg',
  },
  'leapmotor-b10': {
    rear: 'https://imgcdn.oto.com/large/gallery/exterior/199/3357/leapmotor-b10-rear-angle-view-852317.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2025/10/LeapMotor_B10_TH_035.jpg',
    dashboard: 'https://imgcdn.oto.com/large/gallery/interior/199/3357/leapmotor-b10-dashboard-view-629770.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2025/10/LeapMotor_B10_TH_058.jpg',
    rearSeats: 'https://imgcdn.oto.com/large/gallery/interior/199/3357/leapmotor-b10-rear-seats-283555.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2025/10/LeapMotor_B10_TH_103_1.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2025/10/LeapMotor_B10_TH_098.jpg',
  },
  'leapmotor-b03x': {
    front: 'https://autolifethailand.tv/wp-content/uploads/2026/10/batch_batch_Leapmotor_B03X_TH_001.jpg',
    side: 'https://autolifethailand.tv/wp-content/uploads/2026/10/batch_batch_Leapmotor_B03X_TH_018.jpg',
    rear: 'https://autolifethailand.tv/wp-content/uploads/2026/10/batch_batch_Leapmotor_B03X_TH_002.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/10/batch_batch_Leapmotor_B03X_TH_032.jpg',
    dashboard: 'https://autolifethailand.tv/wp-content/uploads/2026/10/batch_batch_Leapmotor_B03X_TH_003.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2026/10/batch_batch_Leapmotor_B03X_TH_034.jpg',
    rearSeats: 'https://autolifethailand.tv/wp-content/uploads/2026/10/batch_batch_Leapmotor_B03X_TH_004.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2026/10/batch_batch_Leapmotor_B03X_TH_081.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/10/batch_batch_Leapmotor_B03X_TH_079.jpg',
  },
  'omoda-c5-ev': {
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/11/Omoda_C5_Minorchange_TH_019.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2026/03/Omoda_C5_Minorchange_TH_069.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2026/03/Omoda_C5_Minorchange_TH_098.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/03/Omoda_C5_Minorchange_TH_096.jpg',
  },
  'omoda-4-ev': {
    front: 'https://autolifethailand.tv/wp-content/uploads/2026/11/omoda4-1479-scaled.jpg',
    side: 'https://autolifethailand.tv/wp-content/uploads/2026/11/omoda4-1483-scaled.jpg',
    rear: 'https://autolifethailand.tv/wp-content/uploads/2026/11/omoda4-1489-scaled.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/11/omoda4-1075-scaled.jpg',
    dashboard: 'https://autolifethailand.tv/wp-content/uploads/2026/11/omoda4-1014-scaled.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2026/11/omoda4-1004-scaled.jpg',
    rearSeats: 'https://autolifethailand.tv/wp-content/uploads/2026/11/omoda4-1053-scaled.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2026/11/omoda4-1056-scaled.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/11/omoda4-1058-scaled.jpg',
  },
  'gwm-ora-5-plus-ev': {
    front: 'https://autolifethailand.tv/wp-content/uploads/2026/11/batch_batch_GWM_ORA_5_PLUS_Green_007.jpg',
    side: 'https://autolifethailand.tv/wp-content/uploads/2026/11/batch_batch_GWM_ORA_5_PLUS_Green_012_1.jpg',
    rear: 'https://autolifethailand.tv/wp-content/uploads/2026/11/batch_batch_GWM_ORA_5_PLUS_Green_008.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/11/batch_batch_GWM_ORA_5_PLUS_Green_016.jpg',
    dashboard: 'https://autolifethailand.tv/wp-content/uploads/2026/11/batch_batch_GWM_ORA_5_PLUS_Green_017.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2026/11/batch_batch_GWM_ORA_5_PLUS_Green_027.jpg',
    rearSeats: 'https://autolifethailand.tv/wp-content/uploads/2026/11/batch_batch_GWM_ORA_5_PLUS_White_015.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2026/11/batch_batch_GWM_ORA_5_PLUS_Green_073.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/11/batch_batch_GWM_ORA_5_PLUS_Green_011.jpg',
  },
  'mg-s5-ev': {
    hoodOpen: 'https://motoristprod.s3.amazonaws.com/editors/images/1784010988853-mReview+MG+S5+EV+V%2B+5.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2025/03/MG_S5_EV_TH_057.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2025/03/MG_S5_EV_TH_077.jpg',
    trunkOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3697/mg-s5-ev-trunk-open-676347.jpg',
  },
  'vinfast-vf5': {
    side: 'https://imgcdn.oto.com/large/gallery/exterior/180/2888/vinfast-vf-5-front-cross-side-view-701724.jpg',
    rear: 'https://imgcdn.oto.com/large/gallery/exterior/180/2888/vinfast-vf-5-full-rear-view-167558.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/05/VinFast_VF5_003-copy.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2024/06/Vinfast_VF5_003_1-copy.jpg',
    rearToFront: 'https://imgcdn.oto.com/large/gallery/interior/180/2888/vinfast-vf-5-passengers-view-442914.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/06/Vinfast_VF5_006-copy.jpg',
  },
  'mg-zs-ev': {
    side: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3403/mg-zs-ev-side-view-912052.jpg',
    hoodOpen: 'https://www.electrifying.com/files/NNsO4B5SNqAM-aJS/mattphoto_zs_015.jpeg',
    centerConsole: 'https://babydrive.com.au/wp-content/uploads/2022/12/2023_MG_ZS_EV_12.jpg',
    rearToFront: 'https://www.electrifying.com/files/NNsO7B5SNqAM-aJU/mattphoto_zs_186.jpeg',
    trunkOpen: 'https://babydrive.com.au/wp-content/uploads/2022/12/2023_MG_ZS_EV_1.jpg',
  },
  'mg-es': {
    side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/MG_5_EV_%28EP22%29_%28side%29.jpg/960px-MG_5_EV_%28EP22%29_%28side%29.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2023/02/MG_EP_Minorchange_015.jpg',
    centerConsole: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/19/3456/mg-es-cup-holders-246017.jpg',
    rearSeats: 'https://autolifethailand.tv/wp-content/uploads/2023/02/MG_EP_Minorchange_interior_006.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2023/02/MG_EP_Minorchange_interior_013.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2023/02/MG_EP_Minorchange_interior_010.jpg',
  },
  'byd-atto-3-my2026': {
    side: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/107/3581/byd-atto-3-front-angle-low-view-937084.jpg',
    hoodOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/107/3581/byd-atto-3-grille-view-167811.jpg',
    centerConsole: 'https://babydrive.com.au/wp-content/uploads/2024/06/2024_BYD_ATTO_3_EV_59.jpg',
    rearSeats: 'https://imgcdn.zigwheels.my/large/gallery/interior/124/1910/byd-atto-3-rear-seats-364223.jpg',
    rearToFront: 'https://babydrive.com.au/wp-content/uploads/2024/06/2024_BYD_ATTO_3_EV_53.jpg',
    trunkOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/107/3581/byd-atto-3-trunk-open-709500.jpg',
  },
  'deepal-s05-bev': {
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2025/02/Deepal_S05_034.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2025/02/Deepal_S05_047.jpg',
    rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/112/3693/changan-deepal-s05-rear-seats-474961.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2025/02/Deepal_S05_053.jpg',
    trunkOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/112/3693/changan-deepal-s05-trunk-open-481028.jpg',
  },
  'geely-ex5-my2026': {
    hoodOpen: 'https://babydrive.com.au/wp-content/uploads/2026/02/2025_2026_GEELY_EX5_EV_SUV_22.jpg',
    centerConsole: 'https://babydrive.com.au/wp-content/uploads/2026/02/2025_2026_GEELY_EX5_EV_SUV_18.jpg',
    rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/110/3678/geely-ex5-rear-seats-198583.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2024/12/GEELY_EX5_TH_home_005.jpg',
    trunkOpen: 'https://babydrive.com.au/wp-content/uploads/2026/02/2025_2026_GEELY_EX5_EV_SUV_10.jpg',
  },
  'gac-aion-v': {
    hoodOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/113/3704/aion-v-grille-view-207189.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2024/11/AION_V_081.jpg',
    rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/113/3704/aion-v-rear-seats-265391.jpg',
    rearToFront: 'https://motoristprod.s3.amazonaws.com/editors/images/1766562087013-EOS_2845-fotor.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/11/AION_V_104.jpg',
  },
  'gac-aion-y-plus': {
    side: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/113/3705/aion-y-plus-front-angle-low-view-884606.jpg',
    hoodOpen: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/113/3705/aion-y-plus-front-medium-view-359860.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2024/01/GAC_Aion_Y_Plus_interior_094_1.jpg',
    rearSeats: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/113/3705/aion-y-plus-rear-seats-497239.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2024/01/GAC_Aion_Y_Plus_interior_125.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/01/GAC_Aion_Y_Plus_interior_115.jpg',
  },
  'leapmotor-c10': {
    front: 'https://imgcdn.zigwheels.my/large/gallery/exterior/172/2404/leapmotor-c10-front-angle-low-view-550058.jpg',
    rear: 'https://imgcdn.zigwheels.my/large/gallery/exterior/172/2404/leapmotor-c10-full-rear-view-827005.jpg',
    hoodOpen: 'https://imgcdn.zigwheels.my/large/gallery/exterior/172/2404/leapmotor-c10-grille-view-824471.jpg',
    dashboard: 'https://imgcdn.zigwheels.my/large/gallery/interior/172/2404/leapmotor-c10-dashboard-view-912124.jpg',
    centerConsole: 'https://imgcdn.zigwheels.my/large/gallery/interior/172/2404/leapmotor-c10-center-console-941466.jpg',
    rearSeats: 'https://imgcdn.zigwheels.my/large/gallery/interior/172/2404/leapmotor-c10-rear-seats-885226.jpg',
    rearToFront: 'https://babydrive.com.au/wp-content/uploads/2025/07/2025_LEAP_MOTOR_C10_EV_SUV_72.jpg',
    trunkOpen: 'https://imgcdn.zigwheels.my/large/gallery/interior/172/2404/leapmotor-c10-trunk-open-108607.jpg',
  },
  'jaecoo-6-ev': {
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/03/JAECOO_6_EV_007.jpg',
    centerConsole: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/116/3843/jaecoo-6-ev-center-console-881730.jpg',
    rearSeats: 'https://autolifethailand.tv/wp-content/uploads/2024/03/JAECOO_6_EV_025.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2024/03/JAECOO_6_EV_035.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/03/JAECOO_6_EV_034.jpg',
  },
  'neta-x': {
    front: 'https://autolifethailand.tv/wp-content/uploads/2024/06/NETA_X_ex_005.jpg',
    side: 'https://autolifethailand.tv/wp-content/uploads/2024/06/NETA_X_ex_022.jpg',
    rear: 'https://autolifethailand.tv/wp-content/uploads/2024/06/NETA_X_ex_008.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/06/NETA_X_ex_013.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2024/06/NETA_X_in_034.jpg',
    rearSeats: 'https://autolifethailand.tv/wp-content/uploads/2024/06/NETA_X_in_043.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2024/06/NETA_X_in_054.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/06/NETA_X_in_053.jpg',
  },
  'byd-seal-6-ev': {
    front: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_Seal_6_EV_TH_2026_001.jpg',
    side: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_Seal_6_EV_TH_2026_005.jpg',
    rear: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_Seal_6_EV_TH_2026_002.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_Seal_6_EV_TH_2026_019.jpg',
    dashboard: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_Seal_6_EV_TH_2026_003.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_Seal_6_EV_TH_2026_052.jpg',
    rearSeats: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_Seal_6_EV_TH_2026_004.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_Seal_6_EV_TH_2026_067.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/03/BYD_Seal_6_EV_TH_2026_065.jpg',
  },
  'xpeng-l03': {
    front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/XPeng_Mona_M03_003.jpg/960px-XPeng_Mona_M03_003.jpg',
    side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/XPeng_Mona_M03_002.jpg/960px-XPeng_Mona_M03_002.jpg',
    rear: 'https://motoristprod.s3.amazonaws.com/editors/images/1794217654164-2026+Xpeng+L03+m+Review3.webp',
    hoodOpen: 'https://motoristprod.s3.amazonaws.com/editors/images/1794217797503-2026+Xpeng+L03+m+Review5.webp',
    dashboard: 'https://motoristprod.s3.amazonaws.com/editors/images/1794217843985-2026+Xpeng+L03+m+Review9.webp',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2026/08/XPENG_L03_TH_Spec_092.jpg',
    rearSeats: 'https://autolifethailand.tv/wp-content/uploads/2026/08/XPENG_L03_TH_Spec_096.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2026/08/XPENG_L03_TH_Spec_117.jpg',
    trunkOpen: 'https://motoristprod.s3.amazonaws.com/editors/images/1794217911320-2026+Xpeng+L03+m+Review7.webp',
  },
  'deepal-l07': {
    side: 'https://autolifethailand.tv/wp-content/uploads/2023/11/ChangAn_Deepal_L07_ex_025.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2023/11/ChangAn_Deepal_L07_ex_030_2.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2023/11/ChangAn_Deepal_L07_in_069.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2023/11/ChangAn_Deepal_L07_in_092.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2023/11/ChangAn_Deepal_L07_in_091.jpg',
  },
  'byd-m6': {
    hoodOpen: 'https://imgcdn.oto.com/large/gallery/exterior/177/3039/byd-m6-grille-view-432809.jpg',
    dashboard: 'https://imgcdn.oto.com/large/gallery/interior/177/3039/byd-m6-dashboard-view-493233.jpg',
    centerConsole: 'https://imgcdn.oto.com/large/gallery/interior/177/3039/byd-m6-center-console-403501.jpg',
    rearSeats: 'https://imgcdn.oto.com/large/gallery/interior/177/3039/byd-m6-folding-seats-899373.jpg',
    rearToFront: 'https://imgcdn.oto.com/large/gallery/roadtest/177/3039/byd-m6-sunroof-moonroof-266167.jpg',
    trunkOpen: 'https://imgcdn.oto.com/large/gallery/roadtest/177/3039/byd-m6-trunk-open-651016.jpg',
  },
  'geely-riddara-rd6': {
    front: 'https://upload.wikimedia.org/wikipedia/commons/0/0a/2025_Riddara_RD6_Econ_63_kWh.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/10/Riddara_RD6_ex_043.jpg',
    dashboard: 'https://upload.wikimedia.org/wikipedia/commons/0/03/2022_Radar_RD6_interior.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2024/10/Riddara_RD6_ex_083.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2024/10/Riddara_RD6_ex_086.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/10/Riddara_RD6_ex_032.jpg',
  },
  'byd-seal': {
    hoodOpen: 'https://babydrive.com.au/wp-content/uploads/2024/06/2024_BYD_SEAL_EV_31.jpg',
    centerConsole: 'https://babydrive.com.au/wp-content/uploads/2024/06/2024_BYD_SEAL_EV_50.jpg',
    rearToFront: 'https://babydrive.com.au/wp-content/uploads/2024/06/2024_BYD_SEAL_EV_44.jpg',
  },
  'byd-sealion-7': {
    hoodOpen: 'https://babydrive.com.au/wp-content/uploads/2026/05/2026_BYD_SEALION7_EV_SUV_1-1.jpg',
    centerConsole: 'https://babydrive.com.au/wp-content/uploads/2026/05/2026_BYD_SEALION_7_EV_SUV_25.jpg',
    rearToFront: 'https://babydrive.com.au/wp-content/uploads/2026/05/2026_BYD_SEALION_7_EV_SUV_74.jpg',
    trunkOpen: 'https://imgcdn.oto.com/large/gallery/interior/177/3185/byd-sealion-7-trunk-open-750552.jpg',
  },
  'deepal-s07': {
    side: 'https://autolifethailand.tv/wp-content/uploads/2025/10/Deepal_S07_MY2025_014_1.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2023/12/ChangAn_Deepal_S07_ex_038.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2023/12/ChangAn_Deepal_S07_in_056.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2023/12/ChangAn_Deepal_S07_in_079.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2023/12/ChangAn_Deepal_S07_in_078.jpg',
  },
  'xpeng-g6': {
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2025/09/XPENG_G6_MC_2025_041.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2025/09/XPENG_G6_MC_2025_044.jpg',
    rearToFront: 'https://imgcdn.zigwheels.co.th/large/gallery/interior/106/3575/xpeng-g6-front-rear-seats-together-138948.jpg',
    trunkOpen: 'https://topelectricsuv.com/wp-content/uploads/2023/03/Xpeng-G6-cargo-area-live-image.jpg',
  },
  'tesla-model-3-highland': {
    hoodOpen: 'https://babydrive.com.au/wp-content/uploads/2025/11/2025_TESLA_MODEL_3_EV_10.jpg',
    centerConsole: 'https://babydrive.com.au/wp-content/uploads/2025/11/2025_TESLA_MODEL_3_EV_17.jpg',
    rearToFront: 'https://imgcdn.zigwheels.my/large/gallery/interior/133/2054/tesla-model-3-sunroof-moonroof-474341.jpg',
    trunkOpen: 'https://babydrive.com.au/wp-content/uploads/2025/11/2025_TESLA_MODEL_3_EV_2.jpg',
  },
  'tesla-model-y': {
    hoodOpen: 'https://babydrive.com.au/wp-content/uploads/2025/11/2025_TESLA_MODEL_Y_EV_17.jpg',
    centerConsole: 'https://babydrive.com.au/wp-content/uploads/2025/11/2025_TESLA_MODEL_Y_EV_45.jpg',
    rearToFront: 'https://babydrive.com.au/wp-content/uploads/2025/11/2025_TESLA_MODEL_Y_EV_31.jpg',
    trunkOpen: 'https://imgcdn.zigwheels.my/large/gallery/exterior/133/2022/tesla-model-y-trunk-open-closer-view-896534.jpg',
  },
  'zeekr-x': {
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/06/ZEEKR_X_Standard_2026_TH_033.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2026/06/ZEEKR_X_Standard_2026_TH_102_5.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2026/06/ZEEKR_X_Standard_2026_TH_123.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/06/ZEEKR_X_Standard_2026_TH_116.jpg',
  },
  'volvo-ex30': {
    hoodOpen: 'https://www.electrifying.com/files/OSx4X2F3n2-1-ZGd/324326_Volvo_EX30_Twin_Motor_Performance_Ultra.jpg',
    centerConsole: 'https://babydrive.com.au/wp-content/uploads/2024/11/2024_VOLVO_EX30_EV_SUV_23.jpg',
    rearToFront: 'https://www.electrifying.com/files/OSx4bIF3n2-1-ZGg/324401_Volvo_EX30_Twin_Motor_Performance_Ultra.jpg',
    trunkOpen: 'https://imgcdn.zigwheels.my/large/gallery/roadtest/12/2466/volvo-ex30-trunk-open-193395.jpg',
  },
  'gac-hyptec-ht': {
    side: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/113/3706/aion-hyptec-ht-side-view-597469.jpg',
    rear: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/113/3706/aion-hyptec-ht-front-side-view-108664.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/09/Aion_HYPTEC_HT_new_027_1.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2024/09/Aion_HYPTEC_HT_new_031.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2024/09/Aion_HYPTEC_HT_new_041.jpg',
    trunkOpen: 'https://motoristprod.s3.amazonaws.com/editors/images/1776233709279-EOS_2496-fotor.jpg',
  },
  'gwm-ora-07': {
    hoodOpen: 'https://imgcdn.zigwheels.my/large/gallery/exterior/121/2080/gwm-ora-07-grille-view-377390.jpg',
    centerConsole: 'https://imgcdn.zigwheels.my/large/gallery/roadtest/121/2080/gwm-ora-07-center-console-643326.jpg',
    rearSeats: 'https://imgcdn.zigwheels.my/large/gallery/roadtest/121/2080/gwm-ora-07-rear-seats-144666.jpg',
    rearToFront: 'https://imgcdn.zigwheels.my/large/gallery/roadtest/121/2080/gwm-ora-07-passengers-view-603014.jpg',
  },
  'mg-maxus-7': {
    side: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3604/mg-maxus-7-front-side-view-913562.jpg',
    rear: 'https://imgcdn.zigwheels.co.th/large/gallery/exterior/19/3604/mg-maxus-7-front-deep-low-angle-view-283763.jpg',
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2026/12/BR1_5902_0-scaled.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2026/12/BR1_5930_0-scaled.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2026/12/BR1_5912_0-scaled.jpg',
  },
  'deepal-e07': {
    hoodOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/11/ChangAn_Deepal_E07_013.jpg',
    centerConsole: 'https://autolifethailand.tv/wp-content/uploads/2024/11/ChangAn_Deepal_E07_026_1.jpg',
    rearToFront: 'https://autolifethailand.tv/wp-content/uploads/2024/11/ChangAn_Deepal_E07_035.jpg',
    trunkOpen: 'https://autolifethailand.tv/wp-content/uploads/2024/11/ChangAn_Deepal_E07_042.jpg',
  },
  'hyundai-ioniq-5': {
    hoodOpen: 'https://topelectricsuv.com/wp-content/uploads/2026/06/2027-Hyundai-Ioniq-5-Korea-frunk.jpg',
    centerConsole: 'https://babydrive.com.au/wp-content/uploads/2021/11/EV_2021_HYUNDAI_IONIQ_5_SUV_AWD_51.jpg',
    rearSeats: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Hyundai_IONIQ_5_Prestige_NE1_PE_Black_Onetone_%2815%29.jpg/960px-Hyundai_IONIQ_5_Prestige_NE1_PE_Black_Onetone_%2815%29.jpg',
    rearToFront: 'https://babydrive.com.au/wp-content/uploads/2021/11/EV_2021_HYUNDAI_IONIQ_5_SUV_AWD_70.jpg',
    trunkOpen: 'https://babydrive.com.au/wp-content/uploads/2021/11/EV_2021_HYUNDAI_IONIQ_5_SUV_AWD_31.jpg',
  },
};

function toFastThumbUrl(url: string | undefined): string {
  if (!url) return '';
  const m = url
    .trim()
    .match(
      /^https?:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/([0-9a-f]\/[0-9a-f]{2})\/([^/?#]+)$/i
    );
  if (m) {
    return `https://thumb.wikimedia.org/wikipedia/commons/thumb/${m[1]}/${m[2]}/960px-${m[2]}`;
  }
  return url.trim();
}

function cleanFirstClause(text: string): string {
  const parts = text.split(' · ');
  return parts[0].trim();
}

function buildTenProsAndTenCons(
  car: EVModel,
  audit: EVPracticalAudit
): { pros: string[]; consThai: string[] } {
  const meta = getEVComputedMeta(car);
  const pros: string[] = [...car.reviewsAndAudit.pros];
  const cons: string[] = [...car.reviewsAndAudit.consThai];

  const hasTopic = (list: string[], pattern?: RegExp): boolean => {
    if (!pattern) return false;
    return list.some((item) => pattern.test(item));
  };

  const addPro = (text: string, topicPattern?: RegExp) => {
    if (pros.length >= 10) return;
    const clean = text.trim();
    if (!clean) return;
    if (hasTopic(pros, topicPattern)) return;
    if (!pros.some((p) => p.slice(0, 22) === clean.slice(0, 22))) {
      pros.push(clean);
    }
  };

  const addCon = (text: string, topicPattern?: RegExp) => {
    if (cons.length >= 10) return;
    const clean = text.trim();
    if (!clean) return;
    if (hasTopic(cons, topicPattern)) return;
    if (!cons.some((c) => c.slice(0, 22) === clean.slice(0, 22))) {
      cons.push(clean);
    }
  };

  // --- Detailed Model-Accurate PROS Candidates (Topic-Deduplicated) ---
  // 1. Price & Promo Value
  if (meta.maxDiscount >= 100000) {
    addPro(
      `ความคุ้มค่าด้านราคา: ราคาโปรโมชันเริ่มต้น ${meta.minPromoPrice.toLocaleString('th-TH')} บาท (ลดจากราคาป้ายสูงสุด ${meta.maxDiscount.toLocaleString('th-TH')} บาท)`,
      /ราคาโปร|ราคาถูก|คุ้มค่า|ลดราคา|แสน/
    );
  } else {
    addPro(
      `ต้นทุนพลังงานประหยัดมาก: ชาร์จไฟบ้านมิเตอร์ TOU ตกเพียง ~0.55–0.75 บาท/กม. ประหยัดค่าน้ำมันได้เดือนละหลายพันบาท`,
      /ราคา|ต้นทุน|ประหยัดค่าไฟ|บาท\/กม\./
    );
  }

  // 2. Drivetrain & Power
  if (meta.isAWD) {
    addPro(
      `ระบบขับเคลื่อน 4 ล้อ AWD มอเตอร์คู่ พละกำลัง ${meta.maxHorsepower} แรงม้า (${car.powerAndBattery.accelTopSpeed}) ออกตัวและยึดเกาะถนนเปียกมั่นใจกว่าขับ 2 ล้อ`,
      /AWD|ขับเคลื่อน\s*4|มอเตอร์คู่|แรงม้า|อัตราเร่ง/
    );
  } else if (meta.isRWD) {
    addPro(
      `ระบบขับเคลื่อนล้อหลัง (RWD) กำลัง ${meta.maxHorsepower} แรงม้า กระจายน้ำหนักสมดุล อาการหน้าดื้อโค้งน้อยและไม่มีอาการพวงมาลัยดึงมือเวลาออกตัวแรง`,
      /RWD|ขับเคลื่อนล้อหลัง|ขับหลัง|แรงม้า/
    );
  } else {
    addPro(
      `มอเตอร์ไฟฟ้าให้แรงบิดมาเต็มตั้งแต่ออกตัว (${car.powerAndBattery.powerTorque}) ขับในเมืองและเร่งแซงคล่องตัวกว่ารถน้ำมันในงบเดียวกัน`,
      /แรงบิด|แรงม้า|มอเตอร์|คล่องตัว|ออกตัว/
    );
  }

  // 3. Suspension & Brakes
  if (/Multi-link|5-Link|Double Wishbone/i.test(car.powerAndBattery.drivetrain)) {
    addPro(
      `ช่วงล่างด้านหลังแบบอิสระ (${car.powerAndBattery.drivetrain}) ซับแรงกระแทกคอสะพานและรอยต่อถนนได้นุ่มนวลและเกาะโค้งดีกว่าช่วงล่างคานบิด`,
      /ช่วงล่าง|Multi-link|5-Link|อิสระ|ดิสก์เบรก/i
    );
  } else {
    addPro(
      `โครงสร้างช่วงล่างและระบบเบรกดูแลรักษาง่าย ค่าบำรุงรักษาตามระยะต่ำ (${car.powerAndBattery.drivetrain}) พร้อมระบบดึงพลังงานกลับช่วยถนอมผ้าเบรก`,
      /ช่วงล่าง|ดิสก์เบรก|บำรุงรักษา/
    );
  }

  // 4. Battery & Real-World Range
  addPro(
    `แบตเตอรี่ ${car.powerAndBattery.battery} ให้ระยะวิ่งจริง ${car.powerAndBattery.realRange} เพียงพอต่อการใช้งานหลายวันต่อการชาร์จ 1 ครั้ง`,
    /แบตเตอรี่|Blade|LFP|ระยะวิ่ง|วิ่งจริง/i
  );

  // 5. Charging & V2L
  if (meta.maxDcKw >= 150) {
    addPro(
      `รองรับชาร์จเร็ว DC สูงสุด ${meta.maxDcKw} kW (${car.powerAndBattery.charging}) แวะชาร์จระหว่างเดินทางไกลใช้เวลาสั้น`,
      /ชาร์จเร็ว|ชาร์จ\s*DC|kW|V2L/i
    );
  } else if (meta.maxDcKw > 0) {
    addPro(
      `รองรับทั้งการชาร์จไฟบ้าน AC และชาร์จเร็ว DC หัวชาร์จ CCS2 มาตรฐานเดียวกับสถานีชาร์จทั่วไทย (${car.powerAndBattery.charging})`,
      /ชาร์จเร็ว|ชาร์จ\s*DC|CCS2|V2L/i
    );
  } else {
    addPro(
      `แบตเตอรี่ขนาดกะทัดรัด ชาร์จไฟบ้าน AC เต็มข้ามคืนได้ง่ายโดยไม่ต้องอัปเกรดระบบไฟ 3 เฟส`,
      /ชาร์จไฟบ้าน|ชาร์จ\s*AC/i
    );
  }

  // 6. Roof / Sunshade Advantage
  const shadePositiveText = audit.sunroofAndShadeDetail.replace(/(?:ไม่มี|ไม่ได้มี)ม่าน[^/.·)\n]*/gi, '');
  if (/มีม่านบังแดดไฟฟ้า|ม่านบังแดดไฟฟ้า|Electric Sunshade|Electric Rollblind/i.test(shadePositiveText)) {
    addPro(
      `หลังคากระจกมาพร้อมม่านบังแดดไฟฟ้าจากโรงงาน ปิดกันแดดเมืองไทยได้ทันทีโดยไม่ต้องซื้อม่านเสริม`,
      /ม่านบังแดด|หลังคากระจก|ซันรูฟ|Sunroof/i
    );
  } else if (/^เป็นหลังคาเหล็กทึบ/i.test(audit.sunroofAndShadeDetail.trim())) {
    addPro(
      `หลังคาเหล็กทึบบุฉนวนกันความร้อน ไม่สะสมความร้อนเหนือศีรษะตอนจอดตากแดด และลดโอกาสหินดีดใส่หลังคากระจก`,
      /หลังคาทึบ|หลังคาเหล็ก|ไม่ร้อนหัว/
    );
  } else {
    addPro(
      `หลังคากระจก Panoramic ขนาดใหญ่ช่วยให้ห้องโดยสารโปร่งโล่งและเพิ่มพื้นที่เหนือศีรษะให้ผู้โดยสาร`,
      /หลังคากระจก|Panoramic|ซันรูฟ/i
    );
  }

  // 7. Dashcam USB / Built-in DVR / Sentry Mode
  addPro(
    `ระบบกล้องและความปลอดภัยรอบคัน: ${cleanFirstClause(audit.dashcamUsbAndSentryDetail)}`,
    /กล้องหน้ารถ|กล้อง\s*360|Sentry|DVR|บันทึกรอบคัน/i
  );

  // 8. Cabin Tech, Screens & Map Display
  addPro(
    `หน้าจอและการเชื่อมต่อ: ${car.cabinAndTech.screens}`,
    /หน้าจอ|จอกลาง|CarPlay|Android Auto|แผนที่/i
  );

  // 9. Practical Cargo, Frunk & Rear Space
  addPro(
    `พื้นที่เก็บสัมภาระอเนกประสงค์: ท้ายรถจุ ${car.rearAndCargo.trunkCapacity} (${cleanFirstClause(audit.frunkDetail)})`,
    /ท้ายรถ|สัมภาระ|Frunk|เก็บของ|พับเบาะ/i
  );

  // 10. Driving Modes, Service Network & Cabin Comfort
  addPro(
    `โหมดการขับขี่และเครือข่ายศูนย์บริการ: ${cleanFirstClause(audit.drivingModesAndAutopilotDetail)} · ${car.tier}`,
    /ศูนย์บริการ|ศูนย์\s*|Tier|โหมดการขับขี่|ช่วยจอด/i
  );
  addPro(
    `อุปกรณ์ความสะดวกในห้องโดยสาร: ${car.cabinAndTech.seatsAndSteering} พร้อมพอร์ต ${car.cabinAndTech.chargingPorts}`,
    /เบาะเป่าลม|เบาะนวด|เบาะไฟฟ้า|พอร์ต\s*USB|ชาร์จไร้สาย/i
  );
  addPro(
    `ความคล่องตัวในเมือง: มิติตัวถัง ${car.dimensions.w_l_h} ฐานล้อ ${car.dimensions.wheelbase} รัศมีวงเลี้ยว ${car.dimensions.turningRadius}`,
    /วงเลี้ยว|ฐานล้อ|ซอยแคบ|กะทัดรัด/
  );

  // --- Detailed Model-Accurate THAI CONS Candidates (Topic-Deduplicated) ---
  // 1. Ground Clearance / Speed Bump or Body Height Quirk
  const gcMatch = car.dimensions.groundClearance.match(/(\d{3})/);
  const gcMm = gcMatch ? Number(gcMatch[1]) : 150;
  const thirdDimRaw = car.dimensions.w_l_h.split('x')[2]?.trim() || '';
  const heightNumMatch = thirdDimRaw.match(/(\d[\d,]*)\s*มม\.?/);
  const heightMm = heightNumMatch ? parseInt(heightNumMatch[1].replace(/,/g, ''), 10) : 1550;
  const isTallBodyType = /SUV|MPV|Boxy|Pickup|Wagon/i.test(car.bodyType);
  if (gcMm <= 145) {
    addCon(
      `ความสูงใต้ท้องรถค่อนข้างเตี้ย (${car.dimensions.groundClearance}) เมื่อนั่งเต็มคันข้ามลูกระนาดสูงหรือลงทางลาดห้างชันต้องชะลอหยอด`,
      /ใต้ท้อง|เตี้ย|ลูกระนาด|ครูด|ขูด/
    );
  } else if (isTallBodyType && heightMm >= 1600) {
    addCon(
      `ตัวรถทรงสูง (${heightMm.toLocaleString('en-US')} มม.) เวลามีลมปะทะด้านข้างบนทางด่วนหรือเข้าโค้งเร็วจะมีอาการโยนตัวมากกว่ารถเก๋ง`,
      /โยนตัว|โคลง|ทรงสูง|ลมปะทะ/
    );
  }

  // 2. Sunroof Heat or Lack of Sunroof
  if (/ไม่มีม่านบังแดดไฟฟ้ามาให้จากโรงงาน/.test(audit.sunroofAndShadeDetail)) {
    addCon(
      `หลังคากระจก Panoramic ไม่มีม่านบังแดดไฟฟ้าจากโรงงาน แดดเที่ยงในไทยจะมีไอร้อนแผ่ลงศีรษะ ต้องติดฟิล์มกันร้อนเกรดสูงหรือซื้อม่านเสริม`,
      /ม่านบังแดด|หลังคากระจก|หลังคาร้อน|ซันรูฟ/
    );
  } else if (/^เป็นหลังคาเหล็กทึบ/i.test(audit.sunroofAndShadeDetail.trim())) {
    addCon(
      `ไม่มีหลังคากระจก Panoramic หรือซันรูฟ ทำให้บรรยากาศห้องโดยสารโปร่งน้อยกว่ารุ่นคู่แข่งที่มีหลังคากระจก`,
      /ซันรูฟ|หลังคากระจก|หลังคาทึบ/
    );
  } else {
    addCon(
      `ชุดหลังคากระจกและกลไกม่านบังแดดไฟฟ้ามีค่าอะไหล่และเวลารอเคลมสูงกว่าหลังคาเหล็กปกติหากเกิดความเสียหาย`,
      /หลังคากระจก|ม่านบังแดด|ซันรูฟ/
    );
  }

  // 3. ADAS / Lane Keep Quirk or Missing ADAS
  if (/ไม่มีระบบช่วยขับขี่/.test(audit.adasAndDrivingAidsDetail)) {
    addCon(
      `ไม่มีระบบช่วยขับขี่อัจฉริยะ ADAS L2 (ไม่มี ACC ขับตามคันหน้าอัตโนมัติ และไม่มีช่วยประคองเลน/เบรกฉุกเฉิน AEB)`,
      /ADAS|ช่วยขับ|ประคองเลน|ACC|AEB/i
    );
  } else if (/ระวังรุ่นย่อยเริ่มต้น/.test(audit.adasAndDrivingAidsDetail)) {
    addCon(
      `รุ่นย่อยเริ่มต้นถูกตัดระบบช่วยขับขี่ ADAS L2 ออก หากต้องการ ACC Stop & Go และเตือนมุมอับสายตาต้องเลือกรุ่นท็อปเท่านั้น`,
      /ADAS|รุ่นย่อยเริ่มต้น|ประคองเลน|ACC/i
    );
  } else {
    addCon(
      `ระบบช่วยประคองเลน (LKA / ELKA) ตอบสนองค่อนข้างไว เวลาขับเบี่ยงหลบมอเตอร์ไซค์หรือเจอเส้นถนนเลือนมักดึงพวงมาลัยสู้มือ`,
      /ADAS|ประคองเลน|ดึงพวงมาลัย|LKA|ELKA/i
    );
  }

  // 4. Door Handle / Tailgate / Glovebox Quirk
  if (/ไม่มีเก๊ะ/.test(audit.gloveboxDetail) || /กด(?:ปุ่ม|สั่ง)?เปิด(?:เก๊ะ)?(?:ผ่าน|ใน)(?:หน้า)?จอ/.test(audit.gloveboxDetail)) {
    addCon(
      `เก๊ะเก็บของฝั่งคนนั่งหน้า: ${audit.gloveboxDetail} ไม่สะดวกเท่ามือเปิดกลไกปกติเวลาหยิบเอกสารด่วน`,
      /เก๊ะ|Glovebox/i
    );
  } else if (/กางออกด้วยมอเตอร์ไฟฟ้า|กดด้านป้าน|ปุ่มกดไฟฟ้า/.test(audit.doorHandleAndEntryDetail)) {
    addCon(
      `มือจับประตูสไตล์รถไฟฟ้า (${cleanFirstClause(audit.doorHandleAndEntryDetail)}) คนที่ไม่คุ้นเคยหรือผู้สูงอายุอาจเปิดยากในครั้งแรก`,
      /มือจับประตู|ประตูไฟฟ้า|เปิดประตู/
    );
  } else {
    addCon(
      `ฝาหน้าและฝาท้าย: ${audit.hoodAndTailgatePowerDetail}`,
      /ฝาท้าย|ฝากระโปรง|ไม้ค้ำ|Frunk/i
    );
  }

  // 5. Rear Seat / Rear AC Quirk
  if (/ไม่มีช่องแอร์หลัง/.test(audit.rearComfortAndAc)) {
    addCon(
      `ไม่มีช่องแอร์สำหรับผู้โดยสารแถวหลัง ช่วงแดดจัดตอนบ่ายเบาะหลังจะเย็นช้ากว่าแถวหน้า`,
      /ช่องแอร์หลัง|แอร์หลัง|แอร์แถวหลัง/
    );
  } else {
    addCon(
      `ข้อจำกัดเบาะหลัง: ${audit.rearAcControlDetail} และพื้นรถที่วางแบตเตอรี่ด้านล่างทำให้ตำแหน่งนั่งชันเข่ากว่ารถน้ำมันเล็กน้อย`,
      /แอร์หลัง|ชันเข่า|เบาะหลัง|สอดเท้า/
    );
  }

  // 6. Historical Bugs / Known Owner Issues
  addCon(
    `จุดที่ควรตรวจสอบจากฟีดแบ็กผู้ใช้จริง: ${audit.historicalBugsAndFixesDetail}`,
    /บั๊ก|OTA|อาการ|ปัญหา.*รุ่นแรก|Recall/i
  );

  // 7. Software / App / Touch-Screen Quirk
  addCon(
    `ซอฟต์แวร์และการสั่งงาน: ${audit.softwareAndAppDetail.includes('ข้อจำกัด') ? audit.softwareAndAppDetail.split('/ ข้อจำกัด')[1]?.replace(/^:\s*/, '') || audit.softwareAndAppDetail : audit.softwareAndAppDetail}`,
    /หน้าจอ|หน่วง|Lag|ซอฟต์แวร์|แอป|ปุ่มกด|สั่งผ่านจอ/i
  );

  // 8. Suspension Quirk (only add if it genuinely flags a ride caveat, not pure praise)
  const suspNegativeText = audit.suspensionAndRideQuirks
    .replace(/(?:ไม่|ลดอาการ)\s*(?:ดีดดิ้น|ดีด|เด้ง|ย้วย|ตึงตัง|โคลง|โยน|กระด้าง|สะเทือน)/g, '')
    .replace(/(?:นุ่มนวล|ดี|สบาย|ซับแรง[^/]*?)กว่าคานบิด/g, '');
  if (/คานบิด|Torsion Beam|ตึงตัง|ย้วย|ดีด|เด้ง|กระด้าง|โคลง|สะเทือน|โยน|ติดแข็ง|ไม่นุ่ม/i.test(suspNegativeText)) {
    addCon(
      `บุคลิกช่วงล่างบนถนนไทย: ${audit.suspensionAndRideQuirks}`,
      /ช่วงล่าง|คานบิด|ตึงตัง|ย้วย|ดีดเด้ง|กระด้าง/
    );
  }

  // 9. Charging / Highway Range Drop
  if (meta.maxDcKw === 0) {
    addCon(
      `ไม่รองรับชาร์จเร็ว DC (ชาร์จได้เฉพาะไฟบ้าน AC เท่านั้น) ไม่เหมาะใช้วิ่งออกทริปต่างจังหวัดไกลๆ`,
      /ชาร์จเร็ว|ชาร์จ\s*DC|ไม่รองรับ\s*DC/i
    );
  } else if (meta.maxDcKw <= 88) {
    addCon(
      `ความเร็วชาร์จเร็ว DC สูงสุด ${meta.maxDcKw} kW ช้ากว่ารถแพลตฟอร์มใหม่ (120–250+ kW) ทำให้รอตู้ชาร์จทางไกลนานกว่าราว 15–20 นาที`,
      /ชาร์จเร็ว|ชาร์จ\s*DC|DC.*ช้า|รอชาร์จ/i
    );
  } else {
    addCon(
      `เมื่อขับทางไกลยืนพื้น 115–120+ กม./ชม. ในอากาศร้อน ระยะวิ่งจริงจะลดลงจากตัวเลขเคลมราว 20–25%`,
      /ระยะวิ่งจริง|กินไฟ|ทางไกล.*ลดลง/
    );
  }

  // 10. Spare Tire & Insurance
  addCon(
    `ไม่มียางอะไหล่ติดรถ (ให้ชุดปะยางฉุกเฉิน หากแก้มยางฉีกต้องเรียกรถสไลด์) และเบี้ยประกันภัยชั้น 1 รถ EV สูงกว่ารถน้ำมันในงบใกล้กัน`,
    /ยางอะไหล่|ปะยาง|ประกันภัย|เบี้ยประกัน/
  );

  // 11. Backup unique cons (only used if < 10)
  addCon(
    `ค่าเตรียมตู้ไฟชาร์จบ้าน: ${audit.homeChargerCost}`,
    /Wallbox|ที่ชาร์จบ้าน|ตู้ไฟ|เดินสายไฟ/i
  );
  addCon(
    `การซ่อมสีและตัวถังกรณีชนหนักต้องเข้าอู่มาตรฐาน EV เฉพาะทาง และอะไหล่ตัวถังบางชิ้นอาจรอเบิกนานกว่ารถตลาดญี่ปุ่น`,
    /รออะไหล่|อะไหล่บอดี้|ซ่อมสี|ศูนย์บริการ/
  );

  return {
    pros: pros.slice(0, 10),
    consThai: cons.slice(0, 10),
  };
}

export const FULL_EV_CATALOG: EnrichedEVModel[] = COMBINED_RAW.map((car) => {
  const extra = EXTRA_VERIFIED_REVIEWS[car.id];
  const imgOverride = VERIFIED_IMAGE_OVERRIDES[car.id];
  const sideUrl = VERIFIED_SIDE_IMAGE_URLS[car.id] ?? car.images.side ?? '';
  const rawImages = {
    ...car.images,
    side: sideUrl,
    ...(imgOverride ?? {}),
  };
  const withImages: EVModel = {
    ...car,
    images: {
      front: toFastThumbUrl(rawImages.front),
      side: toFastThumbUrl(rawImages.side),
      rear: toFastThumbUrl(rawImages.rear),
      dashboard: toFastThumbUrl(rawImages.dashboard),
      rearSeats: toFastThumbUrl(rawImages.rearSeats),
      trunkOpen: toFastThumbUrl(rawImages.trunkOpen),
      hoodOpen: rawImages.hoodOpen ? toFastThumbUrl(rawImages.hoodOpen) : undefined,
      centerConsole: rawImages.centerConsole ? toFastThumbUrl(rawImages.centerConsole) : undefined,
      rearToFront: rawImages.rearToFront ? toFastThumbUrl(rawImages.rearToFront) : undefined,
    },
  };

  const mergedBase: EVModel = extra
    ? {
        ...withImages,
        reviewsAndAudit: {
          pros: [...withImages.reviewsAndAudit.pros, ...(extra.pros ?? [])],
          consThai: [...withImages.reviewsAndAudit.consThai, ...(extra.consThai ?? [])],
          consGlobalAndFixes: withImages.reviewsAndAudit.consGlobalAndFixes,
        },
      }
    : withImages;

  const practicalAudit = getEVPracticalAudit(mergedBase);
  const expandedReviews = buildTenProsAndTenCons(mergedBase, practicalAudit);

  const merged: EVModel = {
    ...mergedBase,
    reviewsAndAudit: {
      ...mergedBase.reviewsAndAudit,
      pros: expandedReviews.pros,
      consThai: expandedReviews.consThai,
    },
  };

  return {
    ...merged,
    highlights: buildHighlights(merged),
    practicalAudit,
    deep30Audit: getEV30PointDeepAudit(merged, practicalAudit),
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
