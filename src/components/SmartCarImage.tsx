import { useEffect, useState, type ReactNode } from 'react';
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
  fallbackSrc?: string;
  fallbackRender?: ReactNode;
}

/**
 * Convert raw `upload.wikimedia.org/wikipedia/commons/X/XY/File.jpg` URLs into
 * official `thumb.wikimedia.org/wikipedia/commons/thumb/X/XY/File.jpg/960px-File.jpg`
 * URLs which load 10x faster and never trigger Wikimedia's raw-file HTTP 429 rate limit.
 */
export function normalizeCarImageUrl(rawUrl: string): string {
  if (!rawUrl) return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  const wikiMatch = trimmed.match(
    /^https?:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/([0-9a-f]\/[0-9a-f]{2})\/([^/?#]+)$/i
  );
  if (wikiMatch) {
    return `https://thumb.wikimedia.org/wikipedia/commons/thumb/${wikiMatch[1]}/${wikiMatch[2]}/960px-${wikiMatch[2]}`;
  }
  return trimmed;
}

function toWsrvProxy(rawUrl: string): string {
  if (!rawUrl) return '';
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith('https://wsrv.nl/')) return trimmed;
  const httpsUrl = trimmed.replace(/^http:\/\//i, 'https://');
  return `https://wsrv.nl/?url=${encodeURIComponent(httpsUrl)}&w=1080&q=84&output=webp`;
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
  fallbackSrc,
  fallbackRender,
}: SmartCarImageProps) {
  const initialUrl = normalizeCarImageUrl(src || fallbackSrc || '');
  const [currentSrc, setCurrentSrc] = useState(initialUrl);
  const [stage, setStage] = useState<'primary' | 'proxy' | 'raw' | 'fallback' | 'failed'>(
    initialUrl ? 'primary' : 'failed'
  );

  useEffect(() => {
    const nextUrl = normalizeCarImageUrl(src || fallbackSrc || '');
    setCurrentSrc(nextUrl);
    setStage(nextUrl ? 'primary' : 'failed');
  }, [src, fallbackSrc]);

  const handleError = () => {
    const baseRaw = (src || '').trim().replace(/^http:\/\//i, 'https://');
    if (stage === 'primary') {
      const proxied = toWsrvProxy(baseRaw);
      if (proxied && proxied !== currentSrc) {
        setStage('proxy');
        setCurrentSrc(proxied);
        return;
      }
      if (baseRaw && baseRaw !== currentSrc) {
        setStage('raw');
        setCurrentSrc(baseRaw);
        return;
      }
    }

    if (stage === 'proxy' && baseRaw && baseRaw !== currentSrc) {
      setStage('raw');
      setCurrentSrc(baseRaw);
      return;
    }

    if (stage !== 'fallback' && fallbackSrc && fallbackSrc.trim() && fallbackSrc !== src) {
      setStage('fallback');
      setCurrentSrc(normalizeCarImageUrl(fallbackSrc));
      return;
    }

    setStage('failed');
  };

  if (stage === 'failed' || !currentSrc) {
    if (fallbackRender) {
      return (
        <div
          className={`relative w-full overflow-hidden bg-slate-50 ${className}`}
          role="img"
          aria-label={alt}
        >
          {fallbackRender}
        </div>
      );
    }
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
          <p className="text-xs text-slate-500">มุมภาพ: {angleLabel}</p>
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
