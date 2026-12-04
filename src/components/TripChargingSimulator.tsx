import { useState } from 'react';
import { AlertTriangle, Clock, MapPin, Zap } from 'lucide-react';
import type { EVModel } from '../data/evData';
import {
  formatMinutesThai,
  parseEVMetrics,
  simulateHighwayTrip,
  THAI_TRIP_ROUTES,
  type TripSimParams,
} from '../data/evMetrics';

interface TripChargingSimulatorProps {
  cars: EVModel[];
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

export function TripChargingSimulator({
  cars,
  title = 'จำลองเวลาชาร์จจริง & ทริปเดินทางต่างจังหวัด',
  subtitle = 'คำนวณจากระยะทางวิ่งจริง ความเร็วทางไกล และกำลังชาร์จ DC 30–80% ของแต่ละรุ่น',
  compact = false,
}: TripChargingSimulatorProps) {
  const [selectedRouteId, setSelectedRouteId] = useState<string>('bkk-chiangmai');
  const [distanceKm, setDistanceKm] = useState<number>(700);
  const [cruiseSpeedKmh, setCruiseSpeedKmh] = useState<TripSimParams['cruiseSpeedKmh']>(110);
  const [startSocPct, setStartSocPct] = useState<number>(95);
  const [reserveSocPct, setReserveSocPct] = useState<number>(20);
  const [dcRateThbPerKwh, setDcRateThbPerKwh] = useState<number>(7.5);

  if (cars.length === 0) return null;

  const activeRoute = THAI_TRIP_ROUTES.find((r) => r.id === selectedRouteId);

  const params: TripSimParams = {
    distanceKm,
    cruiseSpeedKmh,
    startSocPct,
    reserveSocPct,
    dcRateThbPerKwh,
  };

  const results = cars.map((car) => ({
    car,
    metrics: parseEVMetrics(car),
    sim: simulateHighwayTrip(car, params),
  }));

  const eligibleResults = results.filter((r) => !r.sim.notSuitableForHighway);
  const fastestTripMin =
    eligibleResults.length > 1
      ? Math.min(...eligibleResults.map((r) => r.sim.totalTripMinutes))
      : null;

  const handleSelectRoute = (routeId: string, km: number) => {
    setSelectedRouteId(routeId);
    setDistanceKm(km);
  };

  return (
    <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-5 py-4 bg-[#F8FAFC] border-b border-slate-200">
        <h2 className={`${compact ? 'text-base' : 'text-base sm:text-lg'} font-bold text-[#0F172A]`}>
          {title}
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
      </div>

      <div className="p-5 space-y-5">
        {/* Route Presets */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">เลือกเส้นทางยอดนิยมในไทย:</span>
            {activeRoute && (
              <span className="text-[11px] text-slate-500">{activeRoute.note}</span>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {THAI_TRIP_ROUTES.map((route) => (
              <button
                key={route.id}
                type="button"
                onClick={() => handleSelectRoute(route.id, route.distanceKm)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  selectedRouteId === route.id && distanceKm === route.distanceKm
                    ? 'bg-[#1E3A8A] text-white'
                    : 'bg-[#F8FAFC] text-slate-700 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {route.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Controls */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-[#F8FAFC] border border-slate-200 rounded-xl">
          {/* Distance slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="trip-distance-slider" className="font-semibold text-slate-600">
                ระยะทางเที่ยวเดียว
              </label>
              <span className="font-bold text-[#1E3A8A] tabular-nums">{distanceKm} กม.</span>
            </div>
            <input
              id="trip-distance-slider"
              type="range"
              min={100}
              max={1000}
              step={10}
              value={distanceKm}
              onChange={(e) => {
                setSelectedRouteId('custom');
                setDistanceKm(Number(e.target.value));
              }}
              className="w-full accent-[#1E3A8A] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 tabular-nums">
              <span>100 กม.</span>
              <span>500 กม.</span>
              <span>1,000 กม.</span>
            </div>
          </div>

          {/* Highway Speed */}
          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-slate-600">ความเร็วเดินทาง (กม./ชม.)</span>
            <div className="grid grid-cols-4 gap-1 p-1 bg-white border border-slate-200 rounded-lg">
              {([90, 100, 110, 120] as const).map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setCruiseSpeedKmh(spd)}
                  className={`py-1 text-xs font-semibold rounded-md transition-colors tabular-nums cursor-pointer ${
                    cruiseSpeedKmh === spd
                      ? 'bg-[#1E3A8A] text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {spd}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-500">
              {cruiseSpeedKmh >= 120
                ? 'ขับเร็ว 120 กม./ชม. กินไฟเพิ่ม ~26%'
                : cruiseSpeedKmh === 110
                  ? 'ความเร็วทางไกลมาตรฐานในไทย'
                  : 'ประหยัดไฟสุด เหมาะยืดระยะวิ่ง'}
            </p>
          </div>

          {/* Start & Reserve SoC */}
          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-slate-600">แบตออกตัว / กันเหนียว</span>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={startSocPct}
                onChange={(e) => setStartSocPct(Number(e.target.value))}
                aria-label="ระดับแบตเตอรี่ตอนออกเดินทาง"
                className="h-8 px-2 text-xs font-semibold bg-white border border-slate-200 rounded-md text-[#0F172A] tabular-nums cursor-pointer"
              >
                <option value={100}>ออก 100%</option>
                <option value={95}>ออก 95%</option>
                <option value={90}>ออก 90%</option>
                <option value={80}>ออก 80%</option>
              </select>
              <select
                value={reserveSocPct}
                onChange={(e) => setReserveSocPct(Number(e.target.value))}
                aria-label="ระดับแบตขั้นต่ำก่อนแวะชาร์จ"
                className="h-8 px-2 text-xs font-semibold bg-white border border-slate-200 rounded-md text-[#0F172A] tabular-nums cursor-pointer"
              >
                <option value={15}>เหลือ 15%</option>
                <option value={20}>เหลือ 20%</option>
                <option value={25}>เหลือ 25%</option>
              </select>
            </div>
            <p className="text-[11px] text-slate-500">แวะชาร์จ DC ช่วงไวสุดถึง 80%</p>
          </div>

          {/* DC Price */}
          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-slate-600">อัตราค่าไฟตู้ DC</span>
            <div className="grid grid-cols-3 gap-1 p-1 bg-white border border-slate-200 rounded-lg">
              {[
                { rate: 6.5, label: '6.5 บ.' },
                { rate: 7.5, label: '7.5 บ.' },
                { rate: 8.5, label: '8.5 บ.' },
              ].map((opt) => (
                <button
                  key={opt.rate}
                  type="button"
                  onClick={() => setDcRateThbPerKwh(opt.rate)}
                  className={`py-1 text-xs font-semibold rounded-md transition-colors tabular-nums cursor-pointer ${
                    dcRateThbPerKwh === opt.rate
                      ? 'bg-[#1E3A8A] text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-500">เฉลี่ย PTT EV / PEA VOLTA / EA</p>
          </div>
        </div>

        {/* Simulation Cards */}
        <div
          className={`grid gap-4 ${
            results.length === 1
              ? 'grid-cols-1'
              : results.length === 2
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {results.map(({ car, metrics, sim }) => {
            const isFastest =
              fastestTripMin !== null &&
              !sim.notSuitableForHighway &&
              sim.totalTripMinutes === fastestTripMin;

            return (
              <div
                key={car.id}
                className={`rounded-xl border p-4 space-y-3.5 ${
                  sim.notSuitableForHighway
                    ? 'bg-red-50/40 border-red-200'
                    : isFastest
                      ? 'bg-emerald-50/30 border-emerald-300'
                      : 'bg-white border-slate-200'
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-[#0F172A]">{car.name}</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                      แบต {metrics.batteryKwh} kWh · DC{' '}
                      {metrics.supportsDcFastCharge ? `${metrics.maxDcKw} kW` : 'ไม่รองรับ'} · วิ่งจริงที่{' '}
                      {cruiseSpeedKmh} กม./ชม. ~{sim.effectiveRangeFullKm} กม./ชาร์จ
                    </p>
                  </div>

                  {isFastest && (
                    <span className="text-[11px] font-bold text-emerald-700 whitespace-nowrap shrink-0">
                      ★ ถึงไวสุดในกลุ่ม
                    </span>
                  )}
                </div>

                {sim.notSuitableForHighway ? (
                  <div className="p-3 bg-white border border-red-200 rounded-lg flex items-start gap-2 text-xs text-red-800">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                    <div>
                      <p className="font-bold">ไม่เหมาะสำหรับทริป {distanceKm} กม.</p>
                      <p className="mt-0.5 text-red-700">{sim.warningText}</p>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* 4 Key Trip Metrics */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs tabular-nums">
                      <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-lg p-2.5">
                        <span className="text-[11px] text-slate-500 block">แวะชาร์จ DC</span>
                        <span
                          className={`text-sm font-extrabold mt-0.5 block ${
                            sim.dcStopsCount === 0 ? 'text-emerald-700' : 'text-[#0F172A]'
                          }`}
                        >
                          {sim.dcStopsCount === 0 ? 'ไม่ต้องแวะ' : `${sim.dcStopsCount} รอบ`}
                        </span>
                      </div>

                      <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-lg p-2.5">
                        <span className="text-[11px] text-slate-500 block">เวลารอชาร์จรวม</span>
                        <span className="text-sm font-extrabold text-[#1E3A8A] mt-0.5 block">
                          {sim.totalChargeMinutes === 0 ? '0 นาที' : formatMinutesThai(sim.totalChargeMinutes)}
                        </span>
                      </div>

                      <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-lg p-2.5">
                        <span className="text-[11px] text-slate-500 block">เวลารวมทั้งทริป</span>
                        <span className="text-sm font-extrabold text-[#0F172A] mt-0.5 block">
                          {formatMinutesThai(sim.totalTripMinutes)}
                        </span>
                      </div>

                      <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-lg p-2.5">
                        <span className="text-[11px] text-slate-500 block">ค่าไฟ DC ระหว่างทาง</span>
                        <span className="text-sm font-extrabold text-[#D97706] mt-0.5 block">
                          {sim.estimatedDcCostThb === 0
                            ? '0 บ.'
                            : `~${sim.estimatedDcCostThb.toLocaleString('th-TH')} บ.`}
                        </span>
                      </div>
                    </div>

                    {/* Visual Route Timeline */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#1E3A8A]" />
                          ออกตัว {startSocPct}% (0 กม.)
                        </span>
                        <span>
                          ถึงปลายทาง {distanceKm} กม. (เหลือแบต ~{sim.arrivalSocPct}%)
                        </span>
                      </div>

                      <div className="relative h-3 bg-slate-100 rounded-full overflow-visible border border-slate-200">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: '100%',
                            background:
                              sim.dcStopsCount === 0
                                ? '#059669'
                                : 'linear-gradient(90deg, #1E3A8A 0%, #3B82F6 100%)',
                          }}
                        />
                        {sim.stops.map((stop) => {
                          const posPct = Math.min(94, Math.max(6, Math.round((stop.atKm / distanceKm) * 100)));
                          return (
                            <div
                              key={stop.stopNumber}
                              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#D97706] border-2 border-white shadow-xs flex items-center justify-center"
                              style={{ left: `${posPct}%` }}
                              title={`จุดชาร์จ #${stop.stopNumber} ที่ กม.${stop.atKm} (~${stop.chargeMinutes} นาที)`}
                            >
                              <Zap className="w-2.5 h-2.5 text-white" />
                            </div>
                          );
                        })}
                      </div>

                      {sim.stops.length > 0 ? (
                        <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-[11px] text-slate-600 tabular-nums">
                          {sim.stops.map((stop) => (
                            <span key={stop.stopNumber} className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3 text-[#D97706]" />
                              จุดที่ {stop.stopNumber}: กม. {stop.atKm} (ชาร์จ ~{stop.chargeMinutes} นาที / +{stop.addedKwh} kWh)
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[11px] font-semibold text-emerald-700">
                          วิ่งรวดเดียวถึงปลายทางได้โดยไม่ต้องแวะตู้ชาร์จ (เหลือแบต ~{sim.arrivalSocPct}%)
                        </p>
                      )}
                    </div>

                    {sim.warningText && (
                      <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                        {sim.warningText}
                      </p>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>

        <p className="text-[11px] text-slate-400">
          * หมายเหตุ: เวลาชาร์จประเมินจากสเปค DC 30–80% ของผู้ผลิตและค่าเฉลี่ยการขับทางไกลในไทย (เปิดแอร์ปกติ 23–25°C) ยังไม่รวมเวลารอคิวตู้ชาร์จช่วงเทศกาลหรือทางขึ้นเขาชัน
        </p>
      </div>
    </section>
  );
}
