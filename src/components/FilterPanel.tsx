import type { RefObject } from 'react';
import {
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type { OriginFilter, TierLevel } from '../data/evData';

export type BudgetRange =
  | 'all'
  | 'under500k'
  | '500k-750k'
  | '750k-1m'
  | '1m-1.4m'
  | '1.4m-2m';
export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'dc-desc' | 'range-desc';
export type PriceViewMode = 'promo' | 'list';

export interface FilterState {
  query: string;
  budget: BudgetRange;
  priceView: PriceViewMode;
  promoOnly: boolean;
  bodyGroup: string;
  origin: OriginFilter;
  tier: 'all' | TierLevel;
  dc100Plus: boolean;
  rwdOnly: boolean;
  ventilatedSeats: boolean;
  autoPark: boolean;
  roofShadeOrSolid: boolean;
  freeWallbox: boolean;
  rearAcVent: boolean;
  easyDashcam: boolean;
  hasV2L: boolean;
  sortBy: SortOption;
}

export const INITIAL_FILTERS: FilterState = {
  query: '',
  budget: 'all',
  priceView: 'promo',
  promoOnly: false,
  bodyGroup: 'all',
  origin: 'all',
  tier: 'all',
  dc100Plus: false,
  rwdOnly: false,
  ventilatedSeats: false,
  autoPark: false,
  roofShadeOrSolid: false,
  freeWallbox: false,
  rearAcVent: false,
  easyDashcam: false,
  hasV2L: false,
  sortBy: 'default',
};

interface FilterPanelProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  isExpanded: boolean;
  onToggleExpand: () => void;
  totalCount: number;
  filteredCount: number;
  bodyGroups: string[];
  searchInputRef: RefObject<HTMLInputElement | null>;
}

export function countActiveFilters(filters: FilterState): number {
  let count = 0;
  if (filters.budget !== 'all') count++;
  if (filters.promoOnly) count++;
  if (filters.bodyGroup !== 'all') count++;
  if (filters.origin !== 'all') count++;
  if (filters.tier !== 'all') count++;
  if (filters.dc100Plus) count++;
  if (filters.rwdOnly) count++;
  if (filters.ventilatedSeats) count++;
  if (filters.autoPark) count++;
  if (filters.roofShadeOrSolid) count++;
  if (filters.freeWallbox) count++;
  if (filters.rearAcVent) count++;
  if (filters.easyDashcam) count++;
  if (filters.hasV2L) count++;
  return count;
}

export function FilterPanel({
  filters,
  onChange,
  onReset,
  isExpanded,
  onToggleExpand,
  totalCount,
  filteredCount,
  bodyGroups,
  searchInputRef,
}: FilterPanelProps) {
  const activeCount = countActiveFilters(filters);
  const hasAnyFilter =
    activeCount > 0 ||
    filters.query.trim().length > 0 ||
    filters.sortBy !== 'default' ||
    filters.priceView !== 'promo';

  const budgetOptions: { id: BudgetRange; label: string }[] = [
    { id: 'all', label: 'ทุกงบประมาณ' },
    { id: 'under500k', label: 'ไม่เกิน 5 แสน' },
    { id: '500k-750k', label: '5 – 7.5 แสน' },
    { id: '750k-1m', label: '7.5 แสน – 1 ล้าน' },
    { id: '1m-1.4m', label: '1 – 1.4 ล้าน' },
    { id: '1.4m-2m', label: '1.4 – 2 ล้าน' },
  ];

  const originOptions: { id: OriginFilter; label: string }[] = [
    { id: 'all', label: 'ทุกแหล่งผลิต' },
    { id: 'ckd', label: 'ประกอบไทย (CKD)' },
    { id: 'cbu', label: 'นำเข้า (CBU)' },
  ];

  const tierOptions: { id: 'all' | TierLevel; label: string }[] = [
    { id: 'all', label: 'ทุก Tier ศูนย์' },
    { id: 'Tier 1', label: 'Tier 1 (ศูนย์แน่น)' },
    { id: 'Tier 2', label: 'Tier 2 (กำลังขยาย)' },
    { id: 'Tier 3', label: 'Tier 3 (ศูนย์น้อย)' },
    { id: 'High Risk', label: 'High Risk' },
  ];

  const featureToggles: {
    key:
      | 'promoOnly'
      | 'dc100Plus'
      | 'rwdOnly'
      | 'ventilatedSeats'
      | 'autoPark'
      | 'roofShadeOrSolid'
      | 'freeWallbox'
      | 'rearAcVent'
      | 'easyDashcam'
      | 'hasV2L';
    label: string;
  }[] = [
    { key: 'promoOnly', label: 'เฉพาะรุ่นที่มีโปรส่วนลด 2026' },
    { key: 'freeWallbox', label: 'แถมฟรีตู้ไฟชาร์จบ้าน (Wallbox)' },
    { key: 'roofShadeOrSolid', label: 'ไม่ร้อนหัว (มีม่านบังแดดหลังคา / หลังคาทึบ)' },
    { key: 'rearAcVent', label: 'มีช่องแอร์ด้านหลัง' },
    { key: 'easyDashcam', label: 'ต่อกล้องหน้าง่าย (มี USB กระจกหลัง / DVR โรงงาน)' },
    { key: 'hasV2L', label: 'มีจ่ายไฟแคมป์ปิ้ง V2L 220V' },
    { key: 'dc100Plus', label: 'ชาร์จเร็ว DC ≥ 100 kW' },
    { key: 'rwdOnly', label: 'ขับเคลื่อนล้อหลัง (RWD)' },
    { key: 'ventilatedSeats', label: 'มีเบาะเป่าลมคู่หน้า' },
    { key: 'autoPark', label: 'มีถอยจอดอัตโนมัติ (APA/RSIO)' },
  ];

  return (
    <section
      id="catalog-filter-bar"
      aria-label="ค้นหาและคัดกรองรถยนต์ไฟฟ้า"
      className="bg-white border border-slate-200/90 rounded-2xl p-5 space-y-4"
    >
      {/* Row 1: Search Input + Sort Dropdown + Filter Drawer Button */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-3.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            ref={searchInputRef}
            type="text"
            value={filters.query}
            onChange={(e) => onChange({ ...filters, query: e.target.value })}
            placeholder="ค้นหาชื่อรุ่น ยี่ห้อ หรือสเปค เช่น Atto 3, Sealion 7, Tesla, แอร์หลัง, ม่านหลังคา..."
            className="w-full h-11 pl-11 pr-10 text-sm bg-slate-50 border border-slate-200 rounded-xl text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A] focus:bg-white transition-colors"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => onChange({ ...filters, query: '' })}
              aria-label="ล้างคำค้นหา"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-[13px] font-medium text-slate-500 whitespace-nowrap">
              เรียงตาม:
            </label>
            <select
              id="sort-select"
              value={filters.sortBy}
              onChange={(e) => onChange({ ...filters, sortBy: e.target.value as SortOption })}
              className="h-11 px-3.5 text-[13px] sm:text-sm font-medium bg-slate-50 border border-slate-200 rounded-xl text-[#0F172A] focus:outline-none focus:border-[#1E3A8A] cursor-pointer"
            >
              <option value="default">กลุ่มตัวถัง (ค่าเริ่มต้น)</option>
              <option value="price-asc">ราคาโปร: ต่ำ → สูง</option>
              <option value="price-desc">ราคาโปร: สูง → ต่ำ</option>
              <option value="dc-desc">ชาร์จเร็ว DC: แรงสุดก่อน</option>
              <option value="range-desc">ระยะวิ่งจริง: ไกลสุดก่อน</option>
            </select>
          </div>

          <button
            type="button"
            onClick={onToggleExpand}
            aria-expanded={isExpanded}
            className={`h-11 px-4 inline-flex items-center gap-2 text-[13px] sm:text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isExpanded || activeCount > 0
                ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] hover:bg-[#172E6E]'
                : 'bg-white text-[#0F172A] border-slate-200 hover:bg-slate-50'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>ตัวกรองสเปค{activeCount > 0 ? ` (${activeCount})` : ''}</span>
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {hasAnyFilter && (
            <button
              type="button"
              onClick={onReset}
              className="h-11 px-3.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-600 hover:text-[#0F172A] bg-slate-100 hover:bg-slate-200/70 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>ล้างค่า</span>
            </button>
          )}
        </div>
      </div>

      {/* Row 2: Clean Budget Segmented Filter + Promo/Normal Price Switch + Count */}
      <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {budgetOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange({ ...filters, budget: opt.id })}
              className={`px-3.5 py-1.5 text-[13px] font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                filters.budget === opt.id
                  ? 'bg-[#1E3A8A] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Quick Toggle: Show Promo Only + Switch Price Display (Promo vs List) */}
          <button
            type="button"
            onClick={() => onChange({ ...filters, promoOnly: !filters.promoOnly })}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
              filters.promoOnly
                ? 'bg-[#D97706] text-white border-[#D97706]'
                : 'bg-amber-50/70 text-amber-900 border-amber-200 hover:bg-amber-100/70'
            }`}
          >
            {filters.promoOnly ? '✓ เฉพาะรุ่นโปรลดราคา' : 'เฉพาะรุ่นมีโปรฯ ลดราคา'}
          </button>

          <div
            role="group"
            aria-label="เลือกโหมดแสดงราคา"
            className="inline-flex rounded-lg bg-slate-100 p-0.5 border border-slate-200/80"
          >
            <button
              type="button"
              onClick={() => onChange({ ...filters, priceView: 'promo' })}
              className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                filters.priceView === 'promo'
                  ? 'bg-white text-[#D97706] shadow-2xs'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              ราคาโปรฯ 2026
            </button>
            <button
              type="button"
              onClick={() => onChange({ ...filters, priceView: 'list' })}
              className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                filters.priceView === 'list'
                  ? 'bg-white text-[#0F172A] shadow-2xs'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              ราคาป้ายปกติ
            </button>
          </div>

          <p className="text-[13px] text-slate-500 tabular-nums">
            แสดง <strong className="text-[#0F172A] font-bold">{filteredCount}</strong> จาก{' '}
            <strong className="text-[#0F172A] font-bold">{totalCount}</strong> รุ่น
          </p>
        </div>
      </div>

      {/* Collapsible Detailed Filter Drawer */}
      {isExpanded && (
        <div className="pt-4 border-t border-slate-200 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Body Type */}
            <div>
              <p className="text-[13px] font-bold text-slate-800 mb-2.5">ประเภทตัวถัง</p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => onChange({ ...filters, bodyGroup: 'all' })}
                  className={`px-3 py-1.5 text-[13px] font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    filters.bodyGroup === 'all'
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  ทุกตัวถัง
                </button>
                {bodyGroups.map((group) => (
                  <button
                    key={group}
                    type="button"
                    onClick={() => onChange({ ...filters, bodyGroup: group })}
                    className={`px-3 py-1.5 text-[13px] font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      filters.bodyGroup === group
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {group}
                  </button>
                ))}
              </div>
            </div>

            {/* Origin */}
            <div>
              <p className="text-[13px] font-bold text-slate-800 mb-2.5">แหล่งผลิต</p>
              <div className="flex flex-wrap gap-1.5">
                {originOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange({ ...filters, origin: opt.id })}
                    className={`px-3 py-1.5 text-[13px] font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      filters.origin === opt.id
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Service Tier */}
            <div>
              <p className="text-[13px] font-bold text-slate-800 mb-2.5">ความน่าเชื่อถือศูนย์บริการ</p>
              <div className="flex flex-wrap gap-1.5">
                {tierOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange({ ...filters, tier: opt.id })}
                    className={`px-3 py-1.5 text-[13px] font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      filters.tier === opt.id
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Practical Feature Toggles */}
          <div className="pt-4 border-t border-slate-100 space-y-2.5">
            <p className="text-[13px] font-bold text-slate-800">
              กรองตามฟีเจอร์และการใช้งานจริง:
            </p>
            <div className="flex flex-wrap gap-2">
              {featureToggles.map((toggle) => {
                const active = filters[toggle.key];
                return (
                  <button
                    key={toggle.key}
                    type="button"
                    onClick={() => onChange({ ...filters, [toggle.key]: !active })}
                    className={`px-3.5 py-2 text-[13px] font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {active ? '✓ ' : '+ '}
                    {toggle.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
