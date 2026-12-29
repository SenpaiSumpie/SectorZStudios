import Image from 'next/image';
import { cn } from '@/lib/utils';

export function ReverieArtwork({ priority = false, className }: { priority?: boolean; className?: string }) {
  return (
    <figure className={cn('reverie-artwork', className)}>
      <div className="reverie-artwork-image">
        <Image src="/images/reverie/hero.png" alt="A lone survivor on a rain-soaked street beneath a teal sky and red streetlights" fill sizes="(max-width: 760px) 100vw, 55vw" priority={priority} className="object-cover" />
        <div className="artwork-title">
          <span className="eyebrow">The debut from Sector Z</span>
          <Image src="/images/reverie/title.png" alt="Reverie of Fear" width={1530} height={277} sizes="(max-width: 760px) 75vw, 38vw" />
        </div>
      </div>
      <figcaption><span>Reverie of Fear</span><span>Game artwork</span></figcaption>
    </figure>
  );
}
