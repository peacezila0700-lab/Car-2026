import { useEffect, useState } from 'react';
import { Car } from 'lucide-react';

interface SmartCarImageProps {
  src: string;
  alt: string;
  brand: string;
  modelName: string;
  angleLabel: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function SmartCarImage({
  src,
  alt,
  brand,
  modelName,
  angleLabel,
  className = 'aspect-[16/10]',
  imgClassName = 'object-cover',
  priority = false,
}: SmartCarImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [triedHttps, setTriedHttps] = useState(false);
  const [failed, setFailed] = useState(!src);

  useEffect(() => {
    setCurrentSrc(src);
    setTriedHttps(false);
    setFailed(!src);
  }, [src]);

  const handleError = () => {
    if (!triedHttps && currentSrc.startsWith('http://')) {
      setTriedHttps(true);
      setCurrentSrc(currentSrc.replace(/^http:\/\//, 'https://'));
      return;
    }
    setFailed(true);
  };

  if (failed || !currentSrc) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-slate-100 flex flex-col items-center justify-center text-center px-4 select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-[0.42]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #CBD5E1 1px, transparent 1px), linear-gradient(to bottom, #CBD5E1 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="relative z-10 flex flex-col items-center gap-1.5 max-w-[260px]">
          <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#1E3A8A]">
            <Car className="w-5 h-5" strokeWidth={1.75} />
          </div>
          <p className="text-[11px] font-semibold tracking-wider text-slate-500">{brand}</p>
          <p className="text-sm font-bold text-slate-800 leading-snug">{modelName}</p>
          <p className="text-xs text-slate-500">
            มุมภาพ: {angleLabel} · {src ? 'ภาพต้นทางโหลดไม่สำเร็จ' : 'ยังไม่มีภาพถ่ายมุมนี้'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full overflow-hidden bg-slate-100 ${className}`}>
      <img
        src={currentSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        draggable={false}
        onError={handleError}
        className={`w-full h-full ${imgClassName} transition-transform duration-300 select-none`}
      />
    </div>
  );
}
