import { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';

export type ActiveTab = 'catalog' | 'compare' | 'guide';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  compareCount: number;
  onQuickSearch: () => void;
}

export function Navbar({
  activeTab,
  onSelectTab,
  compareCount,
  onQuickSearch,
}: NavbarProps) {
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 48) {
        setHidden(false);
      } else if (currentY > lastScrollY.current + 6 && currentY > 72) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 6) {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'catalog', label: 'แค็ตตาล็อกรถ' },
    {
      id: 'compare',
      label: compareCount > 0 ? `เปรียบเทียบ (${compareCount})` : 'เปรียบเทียบ',
    },
    { id: 'guide', label: 'คู่มือผู้ซื้อ' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 h-12 bg-white/95 backdrop-blur-sm border-b border-slate-200 transition-transform duration-200 ease-out ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="max-w-[1360px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => {
            onSelectTab('catalog');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-sm sm:text-[15px] font-extrabold tracking-tight text-[#1E3A8A] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-[#1E3A8A] rounded"
        >
          EV CATALOG THAILAND <span className="text-[#0F172A]">2026</span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="เมนูหลัก"
          className="flex items-center gap-4 sm:gap-7 h-full overflow-x-auto no-scrollbar"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`relative h-full inline-flex items-center text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#1E3A8A] ${
                  isActive
                    ? 'text-[#1E3A8A]'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                <span className="tabular-nums">{item.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#1E3A8A]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onQuickSearch}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">ค้นหา / กรองรถ</span>
            <span className="sm:hidden">ค้นหา</span>
          </button>
        </div>
      </div>
    </header>
  );
}
