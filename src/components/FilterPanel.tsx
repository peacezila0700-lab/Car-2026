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

export type BudgetRange = 'all' | 'under500k' | '500k-700k' | '700k-850k' | '850k-1m';
export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'dc-desc' | 'range-desc';

export interface FilterState {
  query: string;
  budget: BudgetRange;
  bodyGroup: string;
  origin: OriginFilter;
  tier: 'all' | TierLevel;
  dc100Plus: boolean;
  rwdOnly: boolean;
  ventilatedSeats: boolean;
  autoPark: boolean;
  sortBy: SortOption;
}

export const INITIAL_FILTERS: FilterState = {
  query: '',
  budget: 'all',
  bodyGroup: 'all',
  origin: 'all',
  tier: 'all',
  dc100Plus: false,
  rwdOnly: false,
  ventilatedSeats: false,
  autoPark: false,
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
  if (filters.bodyGroup !== 'all') count++;
  if (filters.origin !== 'all') count++;
  if (filters.tier !== 'all') count++;
  if (filters.dc100Plus) count++;
  if (filters.rwdOnly) count++;
  if (filters.ventilatedSeats) count++;
  if (filters.autoPark) count++;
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
  const hasAnyFilter = activeCount > 0 || filters.query.trim().length > 0 || filters.sortBy !== 'default';

  const budgetOptions: { id: BudgetRange; label: string }[] = [
    { id: 'all', label: 'ทุกงบประมาณ' },
    { id: 'under500k', label: 'ไม่เกิน 5 แสน' },
    { id: '500k-700k', label: '5 – 7 แสน' },
    { id: '700k-850k', label: '7 – 8.5 แสน' },
    { id: '850k-1m', label: '8.5 แสน – 1 ล้าน' },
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
    key: 'dc100Plus' | 'rwdOnly' | 'ventilatedSeats' | 'autoPark';
    label: string;
  }[] = [
    { key: 'dc100Plus', label: 'ชาร์จเร็ว DC ≥ 100 kW' },
    { key: 'rwdOnly', label: 'ขับเคลื่อนล้อหลัง (RWD)' },
    { key: 'ventilatedSeats', label: 'มีเบาะเป่าลมคู่หน้า' },
    { key: 'autoPark', label: 'มีถอยจอดอัตโนมัติ (APA/RSIO)' },
  ];

  return (
    <section
      id="catalog-filter-bar"
      aria-label="ค้นหาและคัดกรองรถยนต์ไฟฟ้า"
      className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5"
    >
      {/* Top row: search + sort + collapse trigger */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-3">
        {/* Search input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            ref={searchInputRef}
            type="text"
            value={filters.query}
            onChange={(e) => onChange({ ...filters, query: e.target.value })}
            placeholder="ค้นหาชื่อรุ่น ยี่ห้อ สเปค เช่น BYD, MG4, Frunk, Multi-link, ตู้เย็น, 7 ที่นั่ง..."
            className="w-full h-10 pl-10 pr-9 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A] focus:bg-white transition-colors"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => onChange({ ...filters, query: '' })}
              aria-label="ล้างคำค้นหา"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Right controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs font-medium text-slate-500 whitespace-nowrap">
              เรียงตาม
            </label>
            <select
              id="sort-select"
              value={filters.sortBy}
              onChange={(e) => onChange({ ...filters, sortBy: e.target.value as SortOption })}
              className="h-10 px-3 text-xs sm:text-sm font-medium bg-[#F8FAFC] border border-slate-200 rounded-lg text-[#0F172A] focus:outline-none focus:border-[#1E3A8A] cursor-pointer"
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
            className={`h-10 px-3.5 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isExpanded || activeCount > 0
                ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] hover:bg-[#172E6E]'
                : 'bg-white text-[#0F172A] border-slate-200 hover:bg-slate-50'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>
              ตัวกรองละเอียด{activeCount > 0 ? ` (${activeCount})` : ''}
            </span>
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {hasAnyFilter && (
            <button
              type="button"
              onClick={onReset}
              className="h-10 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F172A] bg-slate-100 hover:bg-slate-200/70 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>ล้างค่า</span>
            </button>
          )}
        </div>
      </div>

      {/* Collapsible Filter Drawer */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-slate-200 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {/* Budget */}
            <div>
              <p className="text-xs font-semibold text-slate-700 mb-2">งบประมาณ (ราคาโปรเริ่มต้น)</p>
              <div className="flex flex-wrap gap-1.5">
                {budgetOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange({ ...filters, budget: opt.id })}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                      filters.budget === opt.id
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Body Type */}
            <div>
              <p className="text-xs font-semibold text-slate-700 mb-2">ประเภทตัวถัง</p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => onChange({ ...filters, bodyGroup: 'all' })}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                    filters.bodyGroup === 'all'
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                      : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  ทุกตัวถัง
                </button>
                {bodyGroups.map((group) => (
                  <button
                    key={group}
                    type="button"
                    onClick={() => onChange({ ...filters, bodyGroup: group })}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                      filters.bodyGroup === group
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {group}
                  </button>
                ))}
              </div>
            </div>

            {/* Origin */}
            <div>
              <p className="text-xs font-semibold text-slate-700 mb-2">แหล่งผลิต</p>
              <div className="flex flex-wrap gap-1.5">
                {originOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange({ ...filters, origin: opt.id })}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                      filters.origin === opt.id
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Service Tier */}
            <div>
              <p className="text-xs font-semibold text-slate-700 mb-2">ระดับความน่าเชื่อถือศูนย์บริการ</p>
              <div className="flex flex-wrap gap-1.5">
                {tierOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange({ ...filters, tier: opt.id })}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                      filters.tier === opt.id
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Spec Feature Toggles */}
          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center gap-2.5">
            <span className="text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0">
              กรองตามสเปคเด่น:
            </span>
            <div className="flex flex-wrap gap-2">
              {featureToggles.map((toggle) => {
                const active = filters[toggle.key];
                return (
                  <button
                    key={toggle.key}
                    type="button"
                    onClick={() => onChange({ ...filters, [toggle.key]: !active })}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#D97706] text-white border-[#D97706]'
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

      {/* Results counter summary line */}
      <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <p className="tabular-nums">
          แสดงผล <strong className="text-[#0F172A] font-semibold">{filteredCount}</strong> จากทั้งหมด{' '}
          <strong className="text-[#0F172A] font-semibold">{totalCount}</strong> รุ่น
        </p>
        <p className="text-slate-500">
          ราคาอัปเดตแคมเปญ Motor Expo ธ.ค. 2569 · กดสลับมุมภาพหรือคลิกดูรายละเอียดครบ 5 มุมได้ทุกรุ่น
        </p>
      </div>
    </section>
  );
}
