import type { EnrichedEVModel } from '../data/evEnrichment';
import type { EVModel } from '../data/evData';
import { getEVComputedMeta } from '../data/evData';
import { parseEVMetrics } from '../data/evMetrics';
import { getBinaryFeatureMatrix, getCabinSpaceMetrics } from '../utils/evSummary';

export type SchematicAngleKey = 'hoodOpen' | 'centerConsole' | 'rearToFront';

interface EVAngleSchematicProps {
  car: EVModel | EnrichedEVModel;
  angle: SchematicAngleKey;
  compact?: boolean;
}

function isEnriched(car: EVModel | EnrichedEVModel): car is EnrichedEVModel {
  return 'practicalAudit' in car && 'deep30Audit' in car;
}

export function EVAngleSchematic({ car, angle, compact = false }: EVAngleSchematicProps) {
  const meta = getEVComputedMeta(car);
  const metrics = parseEVMetrics(car);
  const enriched = isEnriched(car) ? car : null;
  const features = enriched ? getBinaryFeatureMatrix(enriched) : [];
  const cabin = enriched ? getCabinSpaceMetrics(enriched) : null;

  const findFeat = (id: string) => features.find((f) => f.id === id);

  // Screen size extract
  const screenMatch = car.cabinAndTech.screens.match(/(\d+(?:\.\d+)?)\s*(?:นิ้ว|")/);
  const screenInch = screenMatch ? `${screenMatch[1]}"` : 'จอกลาง';
  const hasDriverCluster = !/ไม่มีจอเรือนไมล์|ตัดจอเรือนไมล์/i.test(car.cabinAndTech.screens);
  const wirelessMatch = car.cabinAndTech.chargingPorts.match(/(\d+)\s*W/i);
  const hasWirelessPad = /ไร้สาย|Wireless/i.test(car.cabinAndTech.chargingPorts) && !/ไม่มีชาร์จไร้สาย/.test(car.cabinAndTech.chargingPorts);

  const frunkFeat = findFeat('frunk');
  const hasFrunk = frunkFeat ? frunkFeat.has : meta.hasFrunk;
  const frunkNote = frunkFeat?.shortNote;
  const hasHoodStrut = /โช้ค|ไฮดรอลิก|ค้ำโช้ค/.test(
    `${car.rearAndCargo.tailgateAndHood} ${enriched?.practicalAudit.hoodAndTailgatePowerDetail ?? ''}`
  );

  const rearAcFeat = findFeat('rear-ac');
  const hasRearAc = rearAcFeat ? rearAcFeat.has : !/ไม่มีช่องแอร์หลัง/.test(car.rearAndCargo.rearSeats);
  const glassRoofFeat = findFeat('glass-roof');
  const shadeFeat = findFeat('roof-shade');
  const hasGlassRoof = glassRoofFeat ? glassRoofFeat.has : /กระจก|ซันรูฟ|Panoramic/i.test(car.cabinAndTech.roofAndMirrors);
  const hasShade = shadeFeat ? shadeFeat.has : /ม่าน/.test(car.cabinAndTech.roofAndMirrors);
  const gloveboxFeat = findFeat('glovebox');
  const manualVentsFeat = findFeat('manual-vents');
  const carplayFeat = findFeat('carplay');

  // Compact thumbnail version (used in small thumbnail strip)
  if (compact) {
    return (
      <div className="w-full h-full bg-[#F8FAFC] flex flex-col items-center justify-center p-1.5 text-center select-none border-b border-slate-100">
        {angle === 'hoodOpen' && (
          <svg viewBox="0 0 120 72" className="w-full h-full max-h-12" aria-hidden="true">
            <rect x="14" y="10" width="92" height="52" rx="14" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" />
            <rect
              x="28"
              y="18"
              width="64"
              height="34"
              rx="6"
              fill={hasFrunk ? '#DBEAFE' : '#F1F5F9'}
              stroke={hasFrunk ? '#1E3A8A' : '#94A3B8'}
              strokeWidth="2"
              strokeDasharray={hasFrunk ? undefined : '4 3'}
            />
            <text x="60" y="39" textAnchor="middle" fontSize="10" fontWeight="700" fill={hasFrunk ? '#1E3A8A' : '#64748B'}>
              {hasFrunk ? (frunkNote || 'FRUNK') : 'MOTOR'}
            </text>
          </svg>
        )}
        {angle === 'centerConsole' && (
          <svg viewBox="0 0 120 72" className="w-full h-full max-h-12" aria-hidden="true">
            <rect x="34" y="6" width="52" height="60" rx="8" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
            <rect x="42" y="10" width="36" height="14" rx="2" fill="#1E3A8A" />
            <rect x="44" y="28" width="32" height="10" rx="2" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
            <circle cx="51" cy="48" r="6" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
            <circle cx="69" cy="48" r="6" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
          </svg>
        )}
        {angle === 'rearToFront' && (
          <svg viewBox="0 0 120 72" className="w-full h-full max-h-12" aria-hidden="true">
            <path d="M16 64 L26 16 Q60 6 94 16 L104 64 Z" fill="#F1F5F9" stroke="#475569" strokeWidth="2" />
            <path d="M30 22 Q60 15 90 22 L86 38 L34 38 Z" fill="#DBEAFE" stroke="#1E3A8A" strokeWidth="1.5" />
            <rect x="52" y="28" width="16" height="10" rx="1.5" fill="#1E3A8A" />
            <rect x="20" y="42" width="24" height="20" rx="4" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
            <rect x="76" y="42" width="24" height="20" rx="4" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
          </svg>
        )}
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-full bg-[#F8FAFC] text-[#0F172A] flex flex-col justify-between p-4 sm:p-5 select-none overflow-hidden"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(148,163,184,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.14) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      {/* Top Header Strip */}
      <div className="flex items-start justify-between gap-2 z-10">
        <div>
          <p className="text-[11px] font-bold text-[#1E3A8A]">
            ผังจำลองตามสเปคจริง · {car.brand} {car.name}
          </p>
          <p className="text-xs sm:text-sm font-extrabold text-[#0F172A]">
            {angle === 'hoodOpen'
              ? 'มุมเปิดฝากระโปรงหน้า (ห้องหน้า / Frunk)'
              : angle === 'centerConsole'
                ? 'มุมคอนโซลตรงกลาง (จอ / แท่นชาร์จ / ช่องวางแก้ว)'
                : 'มุมมองจากเบาะหลังสวนไปด้านหน้าห้องโดยสาร'}
          </p>
        </div>
        <span className="text-[11px] font-bold text-slate-500 tabular-nums shrink-0">
          กว้าง {(metrics.widthMm / 10).toFixed(0)} ซม.
        </span>
      </div>

      {/* Main Architectural Diagram */}
      <div className="flex-1 flex items-center justify-center my-2 min-h-0">
        {angle === 'hoodOpen' && (
          <svg viewBox="0 0 520 230" className="w-full h-full max-h-[240px]" role="img" aria-label={`ผังเปิดกระโปรงหน้า ${car.name}`}>
            {/* Front Body Contour */}
            <path
              d="M70 205 L70 86 Q70 30 140 24 L380 24 Q450 30 450 86 L450 205 Z"
              fill="#FFFFFF"
              stroke="#334155"
              strokeWidth="2.5"
            />
            {/* Headlights */}
            <path d="M84 52 Q112 34 150 36 L142 54 Q108 56 88 68 Z" fill="#DBEAFE" stroke="#1E3A8A" strokeWidth="1.5" />
            <path d="M436 52 Q408 34 370 36 L378 54 Q412 56 432 68 Z" fill="#DBEAFE" stroke="#1E3A8A" strokeWidth="1.5" />
            {/* Open Hood Outline (Lifted Up) */}
            <path d="M126 198 L142 74 L378 74 L394 198" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
            {/* Hood Struts */}
            <line x1="126" y1="165" x2="146" y2="105" stroke={hasHoodStrut ? '#1E3A8A' : '#94A3B8'} strokeWidth={hasHoodStrut ? '3' : '2'} />
            <line x1="394" y1="165" x2="374" y2="105" stroke={hasHoodStrut ? '#1E3A8A' : '#94A3B8'} strokeWidth={hasHoodStrut ? '3' : '2'} />

            {hasFrunk ? (
              <>
                {/* Recessed Frunk Storage Tub */}
                <rect x="160" y="76" width="200" height="106" rx="14" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="2.5" />
                <rect x="174" y="88" width="172" height="82" rx="9" fill="#DBEAFE" stroke="#1E3A8A" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="260" y="122" textAnchor="middle" fontSize="16" fontWeight="800" fill="#1E3A8A">
                  มี Frunk เก็บของหน้า
                </text>
                <text x="260" y="146" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
                  {frunkNote ? `ความจุประมาณ ${frunkNote}` : 'ใส่สายชาร์จฉุกเฉิน / กระเป๋าเล็กได้'}
                </text>
              </>
            ) : (
              <>
                {/* Sealed Motor / Inverter Bay */}
                <rect x="160" y="76" width="200" height="106" rx="12" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
                <rect x="182" y="92" width="102" height="58" rx="6" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
                <rect x="296" y="92" width="46" height="32" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
                <text x="319" y="112" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400E">12V</text>
                <circle cx="319" cy="144" r="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
                <text x="233" y="125" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">อินเวอร์เตอร์ / มอเตอร์</text>
                <text x="260" y="172" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#B45309">
                  ไม่มี Frunk (ห้องอุปกรณ์ไฟฟ้าเต็มพื้นที่)
                </text>
              </>
            )}

            {/* Side Callouts */}
            <text x="260" y="216" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475569">
              ฝาหน้า: {hasHoodStrut ? 'มีโช้คค้ำฝากระโปรงหน้า' : 'ก้านเหล็กค้ำมือเปิด'} · ขับเคลื่อน: {meta.isAWD ? 'AWD 2 มอเตอร์' : meta.isRWD ? 'RWD มอเตอร์หลัง' : 'FWD มอเตอร์หน้า'}
            </text>
          </svg>
        )}

        {angle === 'centerConsole' && (
          <svg viewBox="0 0 520 230" className="w-full h-full max-h-[240px]" role="img" aria-label={`ผังคอนโซลตรงกลาง ${car.name}`}>
            {/* Dashboard Top Strip */}
            <rect x="44" y="14" width="432" height="46" rx="10" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
            {/* Steering Wheel (Right-Hand Drive Thailand!) */}
            <ellipse cx="386" cy="48" rx="46" ry="12" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2.5" />
            <text x="386" y="31" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">
              พวงมาลัยขวา {hasDriverCluster ? '+ จอเรือนไมล์' : '(ไม่มีจอเรือนไมล์)'}
            </text>

            {/* Glovebox (Passenger Left) */}
            <rect x="64" y="24" width="106" height="26" rx="5" fill={gloveboxFeat?.has ? '#EFF6FF' : '#FEF2F2'} stroke={gloveboxFeat?.has ? '#1E3A8A' : '#DC2626'} strokeWidth="1.5" />
            <text x="117" y="41" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={gloveboxFeat?.has ? '#1E3A8A' : '#B91C1C'}>
              เก๊ะหน้า: {gloveboxFeat?.has ? (gloveboxFeat.shortNote || 'มี') : 'ไม่มี'}
            </text>

            {/* Center Touchscreen */}
            <rect x="200" y="18" width="120" height="44" rx="6" fill="#0F172A" stroke="#1E3A8A" strokeWidth="2.5" />
            <text x="260" y="38" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">
              จอกลาง {screenInch}
            </text>
            <text x="260" y="53" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#93C5FD">
              CarPlay: {carplayFeat?.has ? 'มี' : 'ไม่มี'} · แอร์: {manualVentsFeat?.has ? 'ปัดมือ' : 'ในจอ'}
            </text>

            {/* Center Tunnel / Floating Console Body */}
            <rect x="192" y="68" width="136" height="148" rx="14" fill="#FFFFFF" stroke="#334155" strokeWidth="2.2" />

            {/* Wireless Charger + USB */}
            <rect x="208" y="80" width="104" height="36" rx="6" fill={hasWirelessPad ? '#ECFDF5' : '#F1F5F9'} stroke={hasWirelessPad ? '#047857' : '#94A3B8'} strokeWidth="1.5" />
            <text x="260" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={hasWirelessPad ? '#065F46' : '#64748B'}>
              {hasWirelessPad ? `ชาร์จไร้สาย${wirelessMatch ? ` ${wirelessMatch[1]}W` : ''}` : 'ช่องวางมือถือ + USB'}
            </text>
            <text x="260" y="109" textAnchor="middle" fontSize="9" fill="#475569">
              พอร์ต USB-C / 12V ด้านล่าง
            </text>

            {/* Twin Cupholders */}
            <circle cx="236" cy="142" r="16" fill="#F8FAFC" stroke="#475569" strokeWidth="1.8" />
            <circle cx="284" cy="142" r="16" fill="#F8FAFC" stroke="#475569" strokeWidth="1.8" />
            <text x="236" y="146" textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">แก้ว 1</text>
            <text x="284" y="146" textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">แก้ว 2</text>

            {/* Center Armrest Box */}
            <rect x="208" y="168" width="104" height="38" rx="8" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
            <text x="260" y="191" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E293B">
              ที่วางแขน &amp; กล่องเก็บของกลาง
            </text>

            {/* Driver & Passenger Seat Edges */}
            <rect x="64" y="96" width="108" height="106" rx="14" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="118" y="153" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">เบาะคนนั่งหน้า</text>

            <rect x="348" y="96" width="108" height="106" rx="14" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="402" y="153" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">เบาะคนขับ</text>
          </svg>
        )}

        {angle === 'rearToFront' && (
          <svg viewBox="0 0 520 230" className="w-full h-full max-h-[240px]" role="img" aria-label={`มุมมองจากเบาะหลังไปด้านหน้า ${car.name}`}>
            {/* Outer Cabin Frame Perspective */}
            <path d="M36 214 L78 34 Q260 10 442 34 L484 214 Z" fill="#FFFFFF" stroke="#334155" strokeWidth="2.5" />

            {/* Roof / Sunroof Panel */}
            <path
              d="M114 34 Q260 16 406 34 L388 66 Q260 54 132 66 Z"
              fill={hasGlassRoof ? '#DBEAFE' : '#E2E8F0'}
              stroke={hasGlassRoof ? '#1E3A8A' : '#64748B'}
              strokeWidth="1.8"
            />
            <text x="260" y="49" textAnchor="middle" fontSize="11" fontWeight="800" fill={hasGlassRoof ? '#1E3A8A' : '#334155'}>
              {hasGlassRoof
                ? hasShade
                  ? 'หลังคากระจก + ม่านบังแดดไฟฟ้า'
                  : 'หลังคากระจก (ไม่มีม่านบังแดด)'
                : 'หลังคาทึบ (กันร้อนดี ไม่ร้อนหัว)'}
            </text>

            {/* Front Windshield */}
            <path d="M132 72 Q260 62 388 72 L374 118 L146 118 Z" fill="#EFF6FF" stroke="#64748B" strokeWidth="1.5" />
            {/* Rearview Mirror */}
            <rect x="242" y="74" width="36" height="10" rx="3" fill="#0F172A" />

            {/* Dashboard & Central Screen visible between front seats */}
            <rect x="142" y="118" width="236" height="24" rx="4" fill="#334155" />
            <rect x="234" y="102" width="52" height="30" rx="4" fill="#1E3A8A" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x="260" y="121" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">
              {screenInch}
            </text>

            {/* Front Seatbacks (Left Passenger + Right Driver) */}
            <path d="M68 206 L82 114 Q118 106 160 114 L172 206 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
            <rect x="100" y="92" width="36" height="18" rx="6" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
            <text x="120" y="164" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">หลังเบาะซ้าย</text>

            <path d="M348 206 L360 114 Q402 106 438 114 L452 206 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
            <rect x="384" y="92" width="36" height="18" rx="6" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
            <text x="400" y="164" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">หลังเบาะคนขับ</text>

            {/* Center Console Rear Face (Rear AC Vents + USB) */}
            <rect x="206" y="144" width="108" height="48" rx="8" fill="#F8FAFC" stroke="#334155" strokeWidth="2" />
            <rect
              x="220"
              y="153"
              width="80"
              height="18"
              rx="3"
              fill={hasRearAc ? '#ECFDF5' : '#FEF2F2'}
              stroke={hasRearAc ? '#047857' : '#DC2626'}
              strokeWidth="1.5"
            />
            <text x="260" y="166" textAnchor="middle" fontSize="10" fontWeight="800" fill={hasRearAc ? '#065F46' : '#B91C1C'}>
              {hasRearAc ? 'มีช่องแอร์หลัง' : 'ไม่มีแอร์หลัง'}
            </text>
            <text x="260" y="185" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#475569">
              {cabin ? cabin.floorLabel : 'พื้นห้องโดยสารเรียบ'}
            </text>

            {/* Rear Footwell Width Dimension Bar */}
            <line x1="78" y1="208" x2="442" y2="208" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="78" y1="202" x2="78" y2="214" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="442" y1="202" x2="442" y2="214" stroke="#1E3A8A" strokeWidth="2" />
            <rect x="164" y="196" width="192" height="22" rx="4" fill="#1E3A8A" />
            <text x="260" y="211" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">
              ที่วางเท้าหลังกว้าง ~{cabin ? cabin.footwellWidthCm : Math.round((metrics.widthMm - 360) / 10)} ซม. · {cabin?.canTuckFeetUnderFrontSeat ? 'สอดเท้าได้' : 'ช่องเท้าตื้น'}
            </text>
          </svg>
        )}
      </div>

      {/* Bottom Caption Bar (stays above carousel overlay scrim cleanly) */}
      <div className="h-5" />
    </div>
  );
}
