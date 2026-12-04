import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import type { EVModel } from '../data/evData';
import { SmartCarImage } from './SmartCarImage';

export interface AngleSlide {
  key: keyof EVModel['images'];
  shortLabel: string;
  fullLabel: string;
  url: string;
}

export function getCarAngleSlides(car: EVModel): AngleSlide[] {
  return [
    { key: 'front', shortLabel: 'หน้า', fullLabel: 'ด้านหน้า', url: car.images.front },
    { key: 'rear', shortLabel: 'หลัง', fullLabel: 'ด้านหลัง', url: car.images.rear },
    { key: 'dashboard', shortLabel: 'คอนโซล', fullLabel: 'ห้องโดยสาร', url: car.images.dashboard },
    { key: 'rearSeats', shortLabel: 'เบาะหลัง', fullLabel: 'เบาะหลัง', url: car.images.rearSeats },
    {
      key: 'trunkOpen',
      shortLabel: 'ท้ายรถ',
      fullLabel: 'เปิดท้ายเก็บสัมภาระ',
      url: car.images.trunkOpen,
    },
  ];
}

interface CarAngleCarouselProps {
  car: EVModel;
  activeIndex?: number;
  onChangeIndex?: (idx: number) => void;
  onOpenLightbox: (angleIndex: number) => void;
  showThumbnails?: boolean;
  priority?: boolean;
}

export function CarAngleCarousel({
  car,
  activeIndex: controlledIndex,
  onChangeIndex,
  onOpenLightbox,
  showThumbnails = false,
  priority = false,
}: CarAngleCarouselProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const index = controlledIndex !== undefined ? controlledIndex : internalIndex;

  const setIndex = (next: number) => {
    const normalized = (next + 5) % 5;
    if (onChangeIndex) onChangeIndex(normalized);
    else setInternalIndex(normalized);
  };

  const slides = getCarAngleSlides(car);
  const current = slides[index] ?? slides[0];

  // Pointer / Touch drag-to-rotate support
  const startXRef = useRef<number | null>(null);
  const didSwipeRef = useRef(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    startXRef.current = e.touches[0].clientX;
    didSwipeRef.current = false;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (startXRef.current === null) return;
    const dx = e.changedTouches[0].clientX - startXRef.current;
    startXRef.current = null;
    if (Math.abs(dx) >= 36) {
      didSwipeRef.current = true;
      if (dx < 0) setIndex(index + 1);
      else setIndex(index - 1);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    startXRef.current = e.clientX;
    didSwipeRef.current = false;
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (startXRef.current === null) return;
    const dx = e.clientX - startXRef.current;
    startXRef.current = null;
    if (Math.abs(dx) >= 40) {
      didSwipeRef.current = true;
      if (dx < 0) setIndex(index + 1);
      else setIndex(index - 1);
    }
  };

  return (
    <div className="bg-slate-50 select-none">
      {/* Main Interactive Viewport */}
      <div
        className="relative group cursor-grab active:cursor-grabbing"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => {
          startXRef.current = null;
        }}
      >
        <div
          onClick={() => {
            if (!didSwipeRef.current) onOpenLightbox(index);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenLightbox(index);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              setIndex(index - 1);
            } else if (e.key === 'ArrowRight') {
              e.preventDefault();
              setIndex(index + 1);
            }
          }}
          aria-label={`${car.name} — มุม${current.fullLabel} (${index + 1}/5) ปัดหรือกดลูกศรเพื่อเปลี่ยนมุม กดเพื่อขยายเต็มจอ`}
          className="focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1E3A8A]"
        >
          <SmartCarImage
            src={current.url}
            alt={`${car.name} — ${current.fullLabel}`}
            brand={car.brand}
            modelName={car.name}
            angleLabel={current.fullLabel}
            className="aspect-[16/10]"
            priority={priority}
          />
        </div>

        {/* Left / Right Carousel Arrows */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIndex(index - 1);
          }}
          aria-label="มุมภาพก่อนหน้า"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#0F172A] shadow-sm border border-slate-200/90 flex items-center justify-center transition-opacity opacity-90 sm:opacity-80 sm:group-hover:opacity-100 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIndex(index + 1);
          }}
          aria-label="มุมภาพถัดไป"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#0F172A] shadow-sm border border-slate-200/90 flex items-center justify-center transition-opacity opacity-90 sm:opacity-80 sm:group-hover:opacity-100 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Bottom Scrim Bar: Current Angle Counter + Fullscreen Zoom */}
        <div className="pointer-events-none absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent px-3 py-2 flex items-center justify-between text-white">
          <span className="text-[11px] font-semibold tabular-nums">
            {index + 1}/5 · {current.fullLabel}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenLightbox(index);
            }}
            className="pointer-events-auto inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold bg-white/20 hover:bg-white/30 backdrop-blur-[2px] rounded transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3 h-3" />
            <span>ขยายใหญ่</span>
          </button>
        </div>
      </div>

      {/* Direct 5-Angle Selector Strip (Thumbnail strip on Detail Page, Compact 5-button strip on Cards) */}
      {showThumbnails ? (
        <div className="p-2.5 bg-white border-t border-slate-200 grid grid-cols-5 gap-2">
          {slides.map((slide, idx) => {
            const active = idx === index;
            return (
              <button
                key={slide.key}
                type="button"
                onClick={() => setIndex(idx)}
                className={`text-left rounded-lg overflow-hidden border-2 transition-colors cursor-pointer ${
                  active
                    ? 'border-[#1E3A8A]'
                    : 'border-transparent hover:border-slate-300 opacity-80 hover:opacity-100'
                }`}
              >
                <SmartCarImage
                  src={slide.url}
                  alt={`${car.name} — ${slide.fullLabel}`}
                  brand={car.brand}
                  modelName={car.name}
                  angleLabel={slide.shortLabel}
                  className="aspect-[16/10]"
                />
                <p
                  className={`px-1 py-1 text-[11px] font-semibold truncate text-center ${
                    active ? 'bg-[#1E3A8A] text-white' : 'bg-slate-50 text-slate-700'
                  }`}
                >
                  {slide.shortLabel}
                </p>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="px-2.5 py-2 bg-white border-t border-slate-200 grid grid-cols-5 gap-1">
          {slides.map((slide, idx) => {
            const active = idx === index;
            return (
              <button
                key={slide.key}
                type="button"
                onClick={() => setIndex(idx)}
                className={`py-1.5 px-1 text-[11px] font-semibold rounded-md transition-colors truncate cursor-pointer ${
                  active
                    ? 'bg-[#1E3A8A] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-[#0F172A]'
                }`}
                title={`ดูมุม${slide.fullLabel}`}
              >
                {slide.shortLabel}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
