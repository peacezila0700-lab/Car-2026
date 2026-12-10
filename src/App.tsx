import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, GitCompareArrows, X } from 'lucide-react';
import { getEVComputedMeta } from './data/evData';
import { FULL_EV_CATALOG, type EnrichedEVModel } from './data/evEnrichment';
import { Navbar, type ActiveTab } from './components/Navbar';
import {
  FilterPanel,
  INITIAL_FILTERS,
  type FilterState,
} from './components/FilterPanel';
import { EVBrochureCard } from './components/EVBrochureCard';
import { EVDetailPage } from './components/EVDetailPage';
import { PhotoLightbox } from './components/PhotoLightbox';
import { CompareView } from './components/CompareView';
import { BuyersGuide } from './components/BuyersGuide';
import { EVMatchmakerQuiz } from './components/EVMatchmakerQuiz';

function readCarIdFromHash(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith('#car/')) {
    const id = decodeURIComponent(hash.slice(5));
    if (FULL_EV_CATALOG.some((c) => c.id === id)) return id;
  }
  return null;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('catalog');
  const [selectedCarId, setSelectedCarId] = useState<string | null>(() => readCarIdFromHash());
  const [initialDetailTrimIdx, setInitialDetailTrimIdx] = useState(0);
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [filtersExpanded, setFiltersExpanded] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([
    'byd-atto-3-my2026',
    'deepal-s05-bev',
  ]);
  const [lightboxState, setLightboxState] = useState<{
    car: EnrichedEVModel;
    angleIndex: number;
  } | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const catalogScrollYRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 320);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sync browser Back/Forward hash navigation (#car/<id>)
  useEffect(() => {
    const onHashChange = () => {
      const id = readCarIdFromHash();
      setSelectedCarId(id);
      if (id) {
        setActiveTab('catalog');
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const selectedCar = useMemo(
    () => (selectedCarId ? FULL_EV_CATALOG.find((c) => c.id === selectedCarId) ?? null : null),
    [selectedCarId]
  );

  const openCarDetail = (car: EnrichedEVModel, initialTrimIdx = 0) => {
    if (!selectedCarId && activeTab === 'catalog') {
      catalogScrollYRef.current = window.scrollY;
    }
    setInitialDetailTrimIdx(initialTrimIdx);
    setActiveTab('catalog');
    setSelectedCarId(car.id);
    if (window.location.hash !== `#car/${car.id}`) {
      window.history.pushState(null, '', `#car/${car.id}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeCarDetail = () => {
    setSelectedCarId(null);
    if (window.location.hash.startsWith('#car/')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    const targetY = catalogScrollYRef.current;
    requestAnimationFrame(() => {
      window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
    });
  };

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (selectedCarId) {
      setSelectedCarId(null);
      if (window.location.hash.startsWith('#car/')) {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
      }
    }
  };

  const bodyGroups = useMemo(() => {
    const set = new Set<string>();
    for (const car of FULL_EV_CATALOG) {
      set.add(getEVComputedMeta(car).bodyGroup);
    }
    return Array.from(set);
  }, []);

  const filteredCars = useMemo(() => {
    const q = filters.query.trim().toLowerCase();

    const matched = FULL_EV_CATALOG.filter((car) => {
      const meta = getEVComputedMeta(car);

      if (q) {
        const searchable = [
          car.name,
          car.brand,
          car.bodyType,
          car.origin,
          car.tier,
          ...car.highlights,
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
          car.practicalAudit.frunkDetail,
          car.practicalAudit.hoodAndTailgatePowerDetail,
          car.practicalAudit.startSystem,
          car.practicalAudit.gloveboxDetail,
          car.practicalAudit.mapDisplayDetail,
          car.practicalAudit.rearComfortAndAc,
          car.practicalAudit.rearAcControlDetail,
          car.practicalAudit.lowSlungAndClearanceDetail,
          car.practicalAudit.pedalAndDriverErgonomics,
          car.practicalAudit.adasAndDrivingAidsDetail,
          car.practicalAudit.softwareAndAppDetail,
          car.practicalAudit.suspensionAndRideQuirks,
          car.practicalAudit.homeChargerCost,
          car.practicalAudit.sunroofAndShadeDetail,
          car.practicalAudit.doorHandleAndEntryDetail,
          car.practicalAudit.drivingModesAndAutopilotDetail,
          car.practicalAudit.dashcamUsbAndSentryDetail,
          car.practicalAudit.historicalBugsAndFixesDetail,
          car.deep30Audit.homeCharging.conciseSummary,
          ...car.deep30Audit.items.map((it) => `${it.title} ${it.shortLabel} ${it.detail}`),
          ...car.reviewsAndAudit.pros,
          ...car.reviewsAndAudit.consThai,
        ]
          .join(' ')
          .toLowerCase();
        if (!searchable.includes(q)) return false;
      }

      const activePrice =
        filters.priceView === 'list' ? meta.minListPrice : meta.minPromoPrice;

      if (filters.promoOnly && meta.maxDiscount <= 0) return false;

      if (filters.budget === 'under500k' && activePrice > 500000) return false;
      if (
        filters.budget === '500k-750k' &&
        (activePrice <= 500000 || activePrice > 750000)
      ) {
        return false;
      }
      if (
        filters.budget === '750k-1m' &&
        (activePrice <= 750000 || activePrice > 1000000)
      ) {
        return false;
      }
      if (
        filters.budget === '1m-1.4m' &&
        (activePrice <= 1000000 || activePrice > 1400000)
      ) {
        return false;
      }
      if (filters.budget === '1.4m-2m' && activePrice <= 1400000) return false;

      if (filters.bodyGroup !== 'all' && meta.bodyGroup !== filters.bodyGroup) return false;

      if (filters.origin === 'ckd' && !meta.isCKD) return false;
      if (filters.origin === 'cbu' && !meta.isCBU) return false;

      if (filters.tier !== 'all' && meta.tierLevel !== filters.tier) return false;

      if (filters.dc100Plus && meta.maxDcKw < 100) return false;
      if (filters.rwdOnly && !meta.isRWD) return false;
      if (filters.ventilatedSeats && !meta.hasVentilatedSeats) return false;
      if (filters.autoPark && !meta.hasAutoPark) return false;

      if (filters.freeWallbox && !car.deep30Audit.homeCharging.isWallboxIncludedFree) {
        return false;
      }
      if (
        filters.roofShadeOrSolid &&
        /ไม่มีม่าน/.test(car.practicalAudit.sunroofAndShadeDetail)
      ) {
        return false;
      }
      if (
        filters.rearAcVent &&
        /ไม่มีช่องแอร์หลัง/.test(car.practicalAudit.rearAcControlDetail)
      ) {
        return false;
      }
      if (
        filters.easyDashcam &&
        !/มีพอร์ต USB|มีระบบบันทึก|Sentry|DVR/i.test(car.practicalAudit.dashcamUsbAndSentryDetail)
      ) {
        return false;
      }
      if (filters.hasV2L && !/V2L/i.test(car.powerAndBattery.charging)) {
        return false;
      }

      return true;
    });

    if (filters.sortBy === 'default') return matched;

    return [...matched].sort((a, b) => {
      const ma = getEVComputedMeta(a);
      const mb = getEVComputedMeta(b);
      const pa = filters.priceView === 'list' ? ma.minListPrice : ma.minPromoPrice;
      const pb = filters.priceView === 'list' ? mb.minListPrice : mb.minPromoPrice;
      switch (filters.sortBy) {
        case 'price-asc':
          return pa - pb;
        case 'price-desc':
          return pb - pa;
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
    handleSelectTab('catalog');
    setFiltersExpanded(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 260);
  };

  const comparedCars = useMemo(
    () =>
      compareIds
        .map((id) => FULL_EV_CATALOG.find((c) => c.id === id))
        .filter((c): c is EnrichedEVModel => Boolean(c)),
    [compareIds]
  );

  const catalogStats = useMemo(() => {
    const mins = FULL_EV_CATALOG.map((c) => getEVComputedMeta(c).minPromoPrice);
    const ckdCount = FULL_EV_CATALOG.filter((c) => getEVComputedMeta(c).isCKD).length;
    const highRiskCount = FULL_EV_CATALOG.filter(
      (c) => getEVComputedMeta(c).tierLevel === 'High Risk'
    ).length;
    return {
      lowest: Math.min(...mins),
      ckdCount,
      highRiskCount,
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F6F9] text-[#0F172A] flex flex-col">
      {/* Slim Auto-hide 48px Top Navbar */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        compareCount={compareIds.length}
        onQuickSearch={handleQuickSearch}
      />

      {/* Main Content Container */}
      <main className="flex-1 pt-12 pb-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-7 sm:pt-9 space-y-6">
          {/* Dedicated Tabbed Vehicle Detail Page */}
          {activeTab === 'catalog' && selectedCar ? (
            <EVDetailPage
              car={selectedCar}
              initialTrimIndex={initialDetailTrimIdx}
              initialPriceView={filters.priceView}
              isCompared={compareIds.includes(selectedCar.id)}
              canAddCompare={compareIds.length < 4}
              onBack={closeCarDetail}
              onSelectCar={(c) => openCarDetail(c, 0)}
              onToggleCompare={handleToggleCompare}
              onOpenLightbox={(car, angleIdx) =>
                setLightboxState({ car, angleIndex: angleIdx })
              }
            />
          ) : activeTab === 'catalog' ? (
            <>
              {/* Clean Editorial Automotive Portal Masthead */}
              <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200/80">
                <div className="space-y-1.5 max-w-2xl">
                  <p className="text-[13px] font-semibold text-[#1E3A8A]">
                    ฐานข้อมูลและเปรียบเทียบรถยนต์ไฟฟ้าในประเทศไทย · อัปเดต Motor Expo ธ.ค. 2569
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] text-balance">
                    EV CATALOG THAILAND 2026
                  </h1>
                  <p className="text-sm text-slate-600">
                    รวมครบ {FULL_EV_CATALOG.length} รุ่นในงบไม่เกิน 2 ล้านบาท · ครบ 9 มุมภาพ (รวมเปิดกระโปรงหน้า คอนโซลกลาง หลังไปหน้า) เทียบพื้นที่ห้องโดยสาร เวลาชาร์จบ้าน/นอกบ้าน และฟีเจอร์ มี/ไม่มี
                  </p>
                </div>

                {/* Unboxed Inline Quantitative Summary */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm tabular-nums shrink-0">
                  <div>
                    <span className="block text-xs text-slate-500">รวมทั้งหมด</span>
                    <span className="font-extrabold text-[#0F172A]">{FULL_EV_CATALOG.length} รุ่น</span>
                  </div>
                  <div className="h-7 w-px bg-slate-200 hidden sm:block" />
                  <div>
                    <span className="block text-xs text-slate-500">ราคาโปรเริ่มต้น</span>
                    <span className="font-extrabold text-[#D97706]">
                      {new Intl.NumberFormat('th-TH').format(catalogStats.lowest)} บ.
                    </span>
                  </div>
                  <div className="h-7 w-px bg-slate-200 hidden sm:block" />
                  <div>
                    <span className="block text-xs text-slate-500">ประกอบไทย (CKD)</span>
                    <span className="font-extrabold text-[#1E3A8A]">{catalogStats.ckdCount} รุ่น</span>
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
                totalCount={FULL_EV_CATALOG.length}
                filteredCount={filteredCars.length}
                bodyGroups={bodyGroups}
                searchInputRef={searchInputRef}
              />

              {/* Optional 5-Question EV Lifestyle Matchmaker */}
              <EVMatchmakerQuiz
                models={FULL_EV_CATALOG}
                onOpenDetail={openCarDetail}
                onCompareMatched={(ids) => {
                  setCompareIds(ids.slice(0, 4));
                  handleSelectTab('compare');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />

              {/* 2-Column Scannable Brochure Grid */}
              {filteredCars.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
                  <p className="text-base font-bold text-[#0F172A]">
                    ไม่พบรุ่นรถยนต์ไฟฟ้าที่ตรงกับเงื่อนไขที่เลือก
                  </p>
                  <p className="text-sm text-slate-500">
                    ลองลดจำนวนตัวกรองหรือล้างคำค้นหาเพื่อดูรถยนต์ไฟฟ้าทั้งหมด {FULL_EV_CATALOG.length} รุ่น
                  </p>
                  <button
                    type="button"
                    onClick={() => setFilters(INITIAL_FILTERS)}
                    className="px-4 py-2 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-xl transition-colors cursor-pointer"
                  >
                    แสดงรถทั้งหมด {FULL_EV_CATALOG.length} รุ่น
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
                  {filteredCars.map((car, index) => (
                    <EVBrochureCard
                      key={car.id}
                      car={car}
                      priceView={filters.priceView}
                      isCompared={compareIds.includes(car.id)}
                      canAddCompare={compareIds.length < 4}
                      onToggleCompare={handleToggleCompare}
                      onOpenDetail={openCarDetail}
                      onOpenLightbox={(targetCar, angleIdx) =>
                        setLightboxState({ car: targetCar, angleIndex: angleIdx })
                      }
                      priority={index < 6}
                    />
                  ))}
                </div>
              )}
            </>
          ) : null}

          {activeTab === 'compare' && (
            <CompareView
              compareIds={compareIds}
              onSetCompareIds={setCompareIds}
              onOpenDetail={openCarDetail}
              onOpenLightbox={(targetCar, angleIdx) =>
                setLightboxState({ car: targetCar, angleIndex: angleIdx })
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
            EV CATALOG THAILAND 2026 — ฐานข้อมูลรถยนต์ไฟฟ้าในไทย งบไม่เกิน 2 ล้านบาท ({FULL_EV_CATALOG.length} รุ่น)
          </p>
          <p>
            อ้างอิงราคาและข้อมูลจริงในตลาดไทยปี 2568–2569 · โปรดตรวจสอบของแถม ดอกเบี้ย และสถานะศูนย์บริการใกล้บ้านก่อนวางเงินจอง
          </p>
        </div>
      </footer>

      {/* Slim Bottom Compare Bar (Catalog view when >= 1 car selected) */}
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
              handleSelectTab('compare');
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

      {/* Shared Fullscreen 9-Angle Swipeable Lightbox */}
      {lightboxState && (
        <PhotoLightbox
          car={lightboxState.car}
          initialAngleIndex={lightboxState.angleIndex}
          onClose={() => setLightboxState(null)}
        />
      )}
    </div>
  );
}
