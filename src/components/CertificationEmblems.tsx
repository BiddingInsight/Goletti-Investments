import { CERTIFICATION_TRACKS, type CertificationTrack } from '../data/golettiData';

interface CertificationEmblemsProps {
  selectedId?: CertificationTrack['id'];
  onSelect?: (id: CertificationTrack['id']) => void;
  compact?: boolean;
}

/**
 * Vector-crafted certification rings echoing the official Goletti Investments
 * brochure (CISA, CISM, CRISC, AAIA, IAP) without external assets.
 */
export function CertificationEmblems({
  selectedId,
  onSelect,
  compact = false,
}: CertificationEmblemsProps) {
  return (
    <div className="flex flex-wrap items-center gap-4 sm:gap-5">
      {CERTIFICATION_TRACKS.map((track) => {
        const isActive = selectedId === track.id;
        const sizeClass = compact ? 'w-14 h-14 text-[11px]' : 'w-16 h-16 sm:w-18 sm:h-18 text-xs';
        const Tag = onSelect ? 'button' : 'div';

        return (
          <Tag
            key={track.id}
            {...(onSelect
              ? {
                  type: 'button' as const,
                  onClick: () => onSelect(track.id),
                  'aria-pressed': isActive,
                }
              : {})}
            className={`group relative rounded-full flex items-center justify-center transition-transform duration-200 ${
              onSelect ? 'cursor-pointer hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-gold-500' : ''
            } ${sizeClass}`}
            style={{
              backgroundColor: isActive ? track.accentHex : '#ffffff',
              boxShadow: isActive
                ? `0 0 0 2px #ffffff, 0 0 0 4px ${track.accentHex}`
                : '0 2px 10px rgba(10, 31, 61, 0.06)',
              border: `3px solid ${track.accentHex}`,
            }}
            title={track.fullName}
          >
            <span
              className={`font-sans font-bold tracking-wider ${
                isActive ? 'text-white' : 'text-navy-900'
              }`}
            >
              {track.name}
            </span>
          </Tag>
        );
      })}
    </div>
  );
}
