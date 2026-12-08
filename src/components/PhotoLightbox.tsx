import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { EVModel } from '../data/evData';
import { getCarAngleSlides } from './CarAngleCarousel';
import { EVAngleSchematic } from './EVAngleSchematic';
import { SmartCarImage } from './SmartCarImage';

interface PhotoLightboxProps {
  car: EVModel;
  initialAngleIndex: number;
  onClose: () => void;
}

export function PhotoLightbox({
  car,
  initialAngleIndex,
  onClose,
}: PhotoLightboxProps) {
  const slides = getCarAngleSlides(car);
  const [activeIndex, setActiveIndex] = useState(
    Math.max(0, Math.min(initialAngleIndex, slides.length - 1))
  );
  const touchStartX = useRef<number | null>(null);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  const current = slides[activeIndex] ?? slides[0];

  return (
    <div
      className="fixed inset-0 z-[70] bg-slate-950/95 flex flex-col items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`ภาพขยาย ${car.name} — ${current.fullLabel}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top Bar */}
      <div className="w-full max-w-[1200px] flex items-center justify-between text-white mb-3 gap-4">
        <div className="min-w-0">
          <p className="text-sm sm:text-base font-bold truncate">{car.name}</p>
          <p className="text-xs text-slate-300 tabular-nums">
            มุมที่ {activeIndex + 1}/{slides.length}: {current.fullLabel} (ปัดซ้าย-ขวา หรือใช้ปุ่มลูกศรเพื่อเปลี่ยนมุม)
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดภาพขยายเต็มจอ"
          className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Swipeable Photo Stage */}
      <div
        className="relative w-full max-w-[1200px] flex items-center justify-center"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) >= 40) {
            if (dx < 0) goNext();
            else goPrev();
          }
        }}
      >
        <button
          type="button"
          onClick={goPrev}
          aria-label="มุมก่อนหน้า"
          className="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="w-full max-w-[1060px] rounded-xl overflow-hidden bg-slate-900">
          <SmartCarImage
            src={current.url}
            alt={`${car.name} — ${current.fullLabel}`}
            brand={car.brand}
            modelName={car.name}
            angleLabel={current.fullLabel}
            className="aspect-[16/10] max-h-[72vh]"
            imgClassName="object-contain bg-slate-950"
            priority
            fallbackRender={
              current.schematicKey ? (
                <EVAngleSchematic car={car} angle={current.schematicKey} />
              ) : undefined
            }
          />
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="มุมถัดไป"
          className="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* 9-Angle Direct Jump Buttons */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {slides.map((slide, idx) => (
          <button
            key={slide.key}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              idx === activeIndex
                ? 'bg-white text-[#0F172A]'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            {idx + 1}. {slide.fullLabel}
          </button>
        ))}
      </div>
    </div>
  );
}
