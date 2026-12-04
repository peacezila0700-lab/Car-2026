import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, GitCompareArrows, X } from 'lucide-react';
import { ALL_EV_DATA, getEVComputedMeta, type EVModel } from './data/evData';
import { Navbar, type ActiveTab } from './components/Navbar';
import {
  FilterPanel,
  INITIAL_FILTERS,
  type FilterState,
} from './components/FilterPanel';
import { EVBrochureCard } from './components/EVBrochureCard';
import { EVDetailModal } from './components/EVDetailModal';
import { CompareView } from './components/CompareView';
import { BuyersGuide } from './components/BuyersGuide';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('catalog');
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [filtersExpanded, setFiltersExpanded] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([
    'byd-atto-3-my2026',
    'deepal-s05-bev',
  ]);
  const [modalState, setModalState] = useState<{
    car: EVModel;
    initialAngle: number;
  } | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 320);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const bodyGroups = useMemo(() => {
    const set = new Set<string>();
    for (const car of ALL_EV_DATA) {
      set.add(getEVComputedMeta(car).bodyGroup);
    }
    return Array.from(set);
  }, []);

  const filteredCars = useMemo(() => {
    const q = filters.query.trim().toLowerCase();

    const matched = ALL_EV_DATA.filter((car) => {
      const meta = getEVComputedMeta(car);

      // Text search across name, brand, bodyType, trims, specs
      if (q) {
        const searchable = [
          car.name,
          car.brand,
          car.bodyType,
          car.origin,
          car.tier,
          ...car.trims.map((t) => `${t.name} ${t.note}`),
          car.dimensions.w_l_h,
          car.dimensions.seating,
          car.rearAndCargo.rearSeats,
          car.rearAndCargo.trunkCapacity,
          car.rearAndCargo.tailgateAndHood,
          car.powerAndBattery.drivetrain,
          car.powerAndBattery.battery,
          car.powerAndBattery.charging,
          car.cabinAndTech.screens,
          car.cabinAndTech.seatsAndSteering,
          car.cabinAndTech.cameraAndApp,
        ]
          .join(' ')
          .toLowerCase();
        if (!searchable.includes(q)) return false;
      }

      // Budget filter (based on lowest promo price)
      if (filters.budget === 'under500k' && meta.minPromoPrice > 500000) return false;
      if (
        filters.budget === '500k-700k' &&
        (meta.minPromoPrice <= 500000 || meta.minPromoPrice > 700000)
      ) {
        return false;
      }
      if (
        filters.budget === '700k-850k' &&
        (meta.minPromoPrice <= 700000 || meta.minPromoPrice > 850000)
      ) {
        return false;
      }
      if (filters.budget === '850k-1m' && meta.minPromoPrice <= 850000) return false;

      // Body type group
      if (filters.bodyGroup !== 'all' && meta.bodyGroup !== filters.bodyGroup) return false;

      // Origin
      if (filters.origin === 'ckd' && !meta.isCKD) return false;
      if (filters.origin === 'cbu' && !meta.isCBU) return false;

      // Service Tier
      if (filters.tier !== 'all' && meta.tierLevel !== filters.tier) return false;

      // Spec feature toggles
      if (filters.dc100Plus && meta.maxDcKw < 100) return false;
      if (filters.rwdOnly && !meta.isRWD) return false;
      if (filters.ventilatedSeats && !meta.hasVentilatedSeats) return false;
      if (filters.autoPark && !meta.hasAutoPark) return false;

      return true;
    });

    if (filters.sortBy === 'default') return matched;

    return [...matched].sort((a, b) => {
      const ma = getEVComputedMeta(a);
      const mb = getEVComputedMeta(b);
      switch (filters.sortBy) {
        case 'price-asc':
          return ma.minPromoPrice - mb.minPromoPrice;
        case 'price-desc':
          return mb.minPromoPrice - ma.minPromoPrice;
        case 'dc-desc':
          return mb.maxDcKw - ma.maxDcKw;
        case 'range-desc':
          return mb.maxRealRangeKm - ma.maxRealRangeKm;
        default:
          return 0;
      }
    });
  }, [filters]);

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 4) return prev;
      return [...prev, id];
    });
  };

  const handleQuickSearch = () => {
    setActiveTab('catalog');
    setFiltersExpanded(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 260);
  };

  const comparedCars = useMemo(
    () =>
      compareIds
        .map((id) => ALL_EV_DATA.find((c) => c.id === id))
        .filter((c): c is EVModel => Boolean(c)),
    [compareIds]
  );

  const priceStats = useMemo(() => {
    const mins = ALL_EV_DATA.map((c) => getEVComputedMeta(c).minPromoPrice);
    const ckdCount = ALL_EV_DATA.filter((c) => getEVComputedMeta(c).isCKD).length;
    const dc100Count = ALL_EV_DATA.filter((c) => getEVComputedMeta(c).maxDcKw >= 100).length;
    return {
      lowest: Math.min(...mins),
      ckdCount,
      dc100Count,
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Auto-hide 48px Top Navbar */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        compareCount={compareIds.length}
        onQuickSearch={handleQuickSearch}
      />

      {/* Main Content Container (offset 48px for fixed slim navbar) */}
      <main className="flex-1 pt-12 pb-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-6">
          {activeTab === 'catalog' && (
            <>
              {/* Clean Editorial Automotive Portal Masthead */}
              <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200">
                <div className="space-y-1.5 max-w-3xl">
                  <p className="text-xs font-semibold text-[#1E3A8A]">
                    แค็ตตาล็อกโบรชัวร์และฐานข้อมูลรถยนต์ไฟฟ้าในประเทศไทย · อัปเดต Motor Expo ธ.ค. 2569
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] text-balance">
                    EV CATALOG THAILAND 2026 (งบไม่เกิน 1 ล้านบาท)
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    รวมครบทุกกลุ่มตัวถังตั้งแต่ City Car, Hatchback, B-SUV, C-SUV, ซีดาน, MPV 7 ที่นั่ง ยันกระบะไฟฟ้า พร้อมราคาโปรทุกรุ่นย่อย สเปค 4 คอลัมน์ และรีวิวจุดอ่อนจริงในไทย
                  </p>
                </div>

                {/* Inline Quantitative Summary Strip (unboxed tabular figures) */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm tabular-nums shrink-0">
                  <div>
                    <span className="block text-[11px] text-slate-500">รวมทั้งหมด</span>
                    <span className="font-extrabold text-[#0F172A]">{ALL_EV_DATA.length} รุ่น</span>
                  </div>
                  <div className="h-7 w-px bg-slate-200 hidden sm:block" />
                  <div>
                    <span className="block text-[11px] text-slate-500">ราคาโปรเริ่มต้น</span>
                    <span className="font-extrabold text-[#D97706]">
                      {new Intl.NumberFormat('th-TH').format(priceStats.lowest)} บ.
                    </span>
                  </div>
                  <div className="h-7 w-px bg-slate-200 hidden sm:block" />
                  <div>
                    <span className="block text-[11px] text-slate-500">ประกอบไทย (CKD)</span>
                    <span className="font-extrabold text-[#1E3A8A]">{priceStats.ckdCount} รุ่น</span>
                  </div>
                  <div className="h-7 w-px bg-slate-200 hidden sm:block" />
                  <div>
                    <span className="block text-[11px] text-slate-500">ชาร์จ DC ≥ 100 kW</span>
                    <span className="font-extrabold text-[#0F172A]">{priceStats.dc100Count} รุ่น</span>
                  </div>
                </div>
              </header>

              {/* Collapsible Search & Filter Panel */}
              <FilterPanel
                filters={filters}
                onChange={setFilters}
                onReset={() => setFilters(INITIAL_FILTERS)}
                isExpanded={filtersExpanded}
                onToggleExpand={() => setFiltersExpanded((prev) => !prev)}
                totalCount={ALL_EV_DATA.length}
                filteredCount={filteredCars.length}
                bodyGroups={bodyGroups}
                searchInputRef={searchInputRef}
              />

              {/* Brochure Cards List */}
              {filteredCars.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
                  <p className="text-base font-bold text-[#0F172A]">
                    ไม่พบรุ่นรถยนต์ไฟฟ้าที่ตรงกับเงื่อนไขที่เลือก
                  </p>
                  <p className="text-sm text-slate-500">
                    ลองลดจำนวนตัวกรองหรือล้างคำค้นหาเพื่อดูรถยนต์ไฟฟ้าทั้งหมด {ALL_EV_DATA.length} รุ่น
                  </p>
                  <button
                    type="button"
                    onClick={() => setFilters(INITIAL_FILTERS)}
                    className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-lg transition-colors cursor-pointer"
                  >
                    แสดงรถทั้งหมด {ALL_EV_DATA.length} รุ่น
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {filteredCars.map((car, index) => (
                    <EVBrochureCard
                      key={car.id}
                      car={car}
                      isCompared={compareIds.includes(car.id)}
                      canAddCompare={compareIds.length < 4}
                      onToggleCompare={handleToggleCompare}
                      onOpenDetail={(selected, angleIdx = 0) =>
                        setModalState({ car: selected, initialAngle: angleIdx })
                      }
                      priority={index < 2}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === 'compare' && (
            <CompareView
              compareIds={compareIds}
              onSetCompareIds={setCompareIds}
              onOpenDetail={(selected, angleIdx = 0) =>
                setModalState({ car: selected, initialAngle: angleIdx })
              }
            />
          )}

          {activeTab === 'guide' && <BuyersGuide />}
        </div>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p className="font-semibold text-slate-700">
            EV CATALOG THAILAND 2026 — ฐานข้อมูลรถยนต์ไฟฟ้าในไทย งบไม่เกิน 1 ล้านบาท
          </p>
          <p>
            ราคาและเงื่อนไขแคมเปญอ้างอิงช่วงงาน Motor Expo ธ.ค. 2569 · โปรดตรวจสอบของแถมและดอกเบี้ยล่าสุดกับตัวแทนจำหน่ายก่อนจอง
          </p>
        </div>
      </footer>

      {/* Slim Bottom Compare Bar (Catalog tab only when >= 1 car selected) */}
      {activeTab === 'catalog' && comparedCars.length > 0 && (
        <div className="fixed bottom-4 left-4 z-30 max-w-[calc(100vw-160px)] sm:max-w-[680px] bg-white border border-slate-300 shadow-lg rounded-lg px-3 py-2 flex items-center gap-2.5">
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A] shrink-0">
            <GitCompareArrows className="w-4 h-4" />
            <span className="tabular-nums">เทียบ ({comparedCars.length}/4):</span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {comparedCars.map((car) => (
              <span
                key={car.id}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#0F172A] bg-slate-100 px-2 py-1 rounded whitespace-nowrap shrink-0"
              >
                <span className="max-w-[110px] truncate">{car.name}</span>
                <button
                  type="button"
                  onClick={() => handleToggleCompare(car.id)}
                  aria-label={`ลบ ${car.name} ออก`}
                  className="text-slate-400 hover:text-red-600 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveTab('compare');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="h-8 px-3 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-md whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            เปิดตารางเทียบ
          </button>
        </div>
      )}

      {/* Floating Bottom-Right Back-to-Top / Search Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={handleQuickSearch}
          className="fixed bottom-4 right-4 z-30 h-10 px-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E3A8A] shadow-lg rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          aria-label="กลับด้านบนและค้นหารถยนต์ไฟฟ้า"
        >
          <ArrowUp className="w-4 h-4" />
          <span>ด้านบน / ค้นหา</span>
        </button>
      )}

      {/* Fullscreen Deep-Dive Modal */}
      {modalState && (
        <EVDetailModal
          car={modalState.car}
          initialAngleIndex={modalState.initialAngle}
          isCompared={compareIds.includes(modalState.car.id)}
          canAddCompare={compareIds.length < 4}
          onToggleCompare={handleToggleCompare}
          onClose={() => setModalState(null)}
        />
      )}
    </div>
  );
}
