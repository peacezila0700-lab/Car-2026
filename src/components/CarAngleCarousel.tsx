import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import type { EVModel } from '../data/evData';
import { EVAngleSchematic, type SchematicAngleKey } from './EVAngleSchematic';
import { SmartCarImage } from './SmartCarImage';

export interface AngleSlide {
  key: keyof EVModel['images'];
  shortLabel: string;
  fullLabel: string;
  url: string;
  schematicKey?: SchematicAngleKey;
}

const FRUNK_MODEL_IDS = new Set([
  'geely-ex2',
  'chery-q',
  'nio-firefly',
  'jaecoo-5-ev',
  'leapmotor-b10',
  'omoda-c5-ev',
  'omoda-4-ev',
  'deepal-s05-bev',
  'xpeng-l03',
  'deepal-l07',
  'geely-riddara-rd6',
  'byd-seal',
  'byd-sealion-7',
  'deepal-s07',
  'tesla-model-3-highland',
  'tesla-model-y',
  'zeekr-x',
  'volvo-ex30',
  'gac-hyptec-ht',
  'deepal-e07',
  'hyundai-ioniq-5',
  'lepas-l6-ev',
]);

const OPEN_BAY_NO_FRUNK_IDS = new Set([
  'byd-atto-1',
  'wuling-binguo-ev',
  'changan-lumin',
  'wuling-air-ev',
  'gac-aion-ut',
  'changan-nevo-q05',
  'byd-atto-2',
  'leapmotor-b03x',
  'gwm-ora-5-plus-ev',
  'mg-s5-ev',
  'mg-es',
  'neta-x',
  'xpeng-g6',
]);

function getHoodOpenFullLabel(carId: string): string {
  if (FRUNK_MODEL_IDS.has(carId)) return 'เปิดฝากระโปรงหน้า (มี Frunk)';
  if (OPEN_BAY_NO_FRUNK_IDS.has(carId)) return 'เปิดฝากระโปรงหน้า / ช่องชาร์จด้านหน้า';
  return 'มุมหน้ารถ / ฝากระโปรงหน้า (รุ่นนี้ไม่มี Frunk)';
}

export function getCarAngleSlides(car: EVModel): AngleSlide[] {
  return [
    { key: 'front', shortLabel: 'ด้านหน้า', fullLabel: 'ด้านหน้าตัวรถ', url: car.images.front },
    { key: 'side', shortLabel: 'ด้านข้าง', fullLabel: 'ด้านข้างตัวรถ', url: car.images.side ?? '' },
    { key: 'rear', shortLabel: 'ด้านหลัง', fullLabel: 'ด้านหลังตัวรถ', url: car.images.rear },
    {
      key: 'hoodOpen',
      shortLabel: 'เปิดหน้า',
      fullLabel: getHoodOpenFullLabel(car.id),
      url: car.images.hoodOpen ?? '',
      schematicKey: 'hoodOpen',
    },
    { key: 'dashboard', shortLabel: 'ห้องขับ', fullLabel: 'คอนโซลหน้าคนขับ', url: car.images.dashboard },
    {
      key: 'centerConsole',
      shortLabel: 'คอนโซลกลาง',
      fullLabel: 'คอนโซลตรงกลาง',
      url: car.images.centerConsole ?? '',
      schematicKey: 'centerConsole',
    },
    { key: 'rearSeats', shortLabel: 'เบาะหลัง', fullLabel: 'เบาะผู้โดยสารหลัง', url: car.images.rearSeats },
    {
      key: 'rearToFront',
      shortLabel: 'หลังไปหน้า',
      fullLabel: 'มองจากเบาะหลังไปด้านหน้า',
      url: car.images.rearToFront ?? '',
      schematicKey: 'rearToFront',
    },
    {
      key: 'trunkOpen',
      shortLabel: 'เปิดท้าย',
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
  hideAngleBar?: boolean;
  priority?: boolean;
}

export function CarAngleCarousel({
  car,
  activeIndex: controlledIndex,
  onChangeIndex,
  onOpenLightbox,
  showThumbnails = false,
  hideAngleBar = false,
  priority = false,
}: CarAngleCarouselProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const index = controlledIndex !== undefined ? controlledIndex : internalIndex;

  const slides = getCarAngleSlides(car);

  const setIndex = (next: number) => {
    const normalized = (next + slides.length) % slides.length;
    if (onChangeIndex) onChangeIndex(normalized);
    else setInternalIndex(normalized);
  };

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
          aria-label={`${car.name} — มุม${current.fullLabel} (${index + 1}/${slides.length}) ปัดหรือกดลูกศรเพื่อเปลี่ยนมุม กดเพื่อขยายเต็มจอ`}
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
            fallbackRender={
              current.schematicKey ? (
                <EVAngleSchematic car={car} angle={current.schematicKey} />
              ) : undefined
            }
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
            {index + 1}/{slides.length} · {current.fullLabel}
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

      {/* Direct 9-Angle Selector Strip (Thumbnail strip on Detail Page, Hidden on clean catalog cards) */}
      {showThumbnails ? (
        <div className="p-2.5 bg-white border-t border-slate-200 grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-1.5">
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
                    : 'border-transparent hover:border-slate-300 opacity-85 hover:opacity-100'
                }`}
                title={slide.fullLabel}
              >
                <SmartCarImage
                  src={slide.url}
                  alt={`${car.name} — ${slide.fullLabel}`}
                  brand={car.brand}
                  modelName={car.name}
                  angleLabel={slide.shortLabel}
                  className="aspect-[16/10]"
                  fallbackRender={
                    slide.schematicKey ? (
                      <EVAngleSchematic car={car} angle={slide.schematicKey} compact />
                    ) : undefined
                  }
                />
                <p
                  className={`px-1 py-1 text-[10.5px] font-semibold truncate text-center ${
                    active ? 'bg-[#1E3A8A] text-white' : 'bg-slate-50 text-slate-700'
                  }`}
                >
                  {slide.shortLabel}
                </p>
              </button>
            );
          })}
        </div>
      ) : hideAngleBar ? null : (
        <div className="px-2 py-2 bg-white border-t border-slate-200 flex items-center gap-1 overflow-x-auto no-scrollbar">
          {slides.map((slide, idx) => {
            const active = idx === index;
            return (
              <button
                key={slide.key}
                type="button"
                onClick={() => setIndex(idx)}
                className={`py-1.5 px-2 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

