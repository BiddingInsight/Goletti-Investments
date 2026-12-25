import { useState } from 'react';
import { ASSETS, COMPANY_INFO } from '../data/golettiData';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Displays the authentic Goletti Investments circular gold monogram crest
 * with a clean styled fallback so no broken image frame can ever appear.
 */
export function BrandLogo({ variant = 'light', size = 'md' }: BrandMarkProps) {
  const [failed, setFailed] = useState(false);

  const dims =
    size === 'lg'
      ? 'w-16 h-16'
      : size === 'sm'
      ? 'w-9 h-9'
      : 'w-10 h-10';

  const frameClass =
    variant === 'dark'
      ? 'rounded-full bg-white p-0.5 ring-1 ring-gold-300/60 shadow-sm shrink-0 overflow-hidden flex items-center justify-center'
      : 'rounded-full bg-white shrink-0 overflow-hidden flex items-center justify-center';

  if (failed) {
    return (
      <div
        className={`${dims} rounded-full border border-gold-500 flex items-center justify-center shrink-0 ${
          variant === 'dark' ? 'bg-navy-900 text-gold-300' : 'bg-white text-gold-600'
        }`}
        aria-hidden="true"
      >
        <span className="font-serif font-semibold text-base tracking-tight">GI</span>
      </div>
    );
  }

  return (
    <div className={`${dims} ${frameClass}`}>
      <img
        src={ASSETS.logo}
        alt={`${COMPANY_INFO.name} monogram`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-contain"
      />
    </div>
  );
}

interface PortraitFrameProps {
  className?: string;
}

export function FounderPortrait({ className = '' }: PortraitFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 flex flex-col items-center justify-center p-8 text-center ${className}`}
      >
        <div className="w-20 h-20 rounded-full border border-gold-300/60 flex items-center justify-center mb-4">
          <span className="font-serif text-3xl text-gold-300">AO</span>
        </div>
        <p className="font-serif text-2xl text-white">{COMPANY_INFO.founderName}</p>
        <p className="text-xs text-gold-300 mt-1 tracking-wide">{COMPANY_INFO.founderCredentials}</p>
      </div>
    );
  }

  return (
    <img
      src={ASSETS.portrait}
      alt="Andreas German S Onesmus, Principal of Goletti Investments"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover object-top ${className}`}
    />
  );
}
