import { useState } from 'react';
import { ASSETS } from '../data/portfolioData';

export function MonogramLogo({ className = 'h-8 w-auto' }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-lg bg-[#151b2b] border border-[#06b6d4]/40 px-2 py-1 font-display font-bold text-sm tracking-tight text-[#06b6d4] ${className}`}
        aria-label="VK Tech & AI Monogram"
      >
        VK
      </span>
    );
  }

  return (
    <img
      src={ASSETS.monogramUrl}
      alt="VK Tech & AI Monogram"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} object-contain`}
    />
  );
}

export function PortraitImage({
  className = '',
  alt = 'Venkata Sai Katepalli — Lead Software Engineer and AI Architect',
}: {
  className?: string;
  alt?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#151b2b] via-[#0d1322] to-[#080e1d] text-[#f8fafc] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-1/3 aspect-square rounded-full bg-gradient-to-tr from-[#6366f1]/30 to-[#06b6d4]/30 border border-[#06b6d4]/40 flex items-center justify-center">
          <span className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#f8fafc]">
            VK
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={ASSETS.portraitUrl}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
