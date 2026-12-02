import { MAX_FREEZES } from '../engine/streak';
import { OmamoriIcon } from './ui';

/** Los huecos de omamori: llenos los que tienes, vacíos los que puedes ganar. */
export function OmamoriSlots({ count }: { count: number }) {
  return (
    <div className="omamori-slots" aria-label={`${count} de ${MAX_FREEZES} omamori`}>
      {Array.from({ length: MAX_FREEZES }, (_, i) => (
        <span key={i} className={`omamori-slot ${i < count ? 'on' : ''}`}>
          <OmamoriIcon size={34} />
        </span>
      ))}
    </div>
  );
}
