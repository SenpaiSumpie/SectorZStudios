import type { Media } from '@/data/games';
import { cn } from '@/lib/utils';
import { Loop } from '@/components/motion/Loop';

export function Shot({ media, sizes = '(max-width: 820px) 100vw, 50vw' }: { media: Media; sizes?: string }) {
  return (
    <figure className={media.wide ? 'is-wide' : undefined}>
      <div className={cn('frame', media.whole && 'frame--whole', media.tall && 'frame--tall')}><Loop media={media} sizes={media.wide ? '100vw' : sizes} /></div>
      {media.caption && <figcaption>{media.caption}</figcaption>}
    </figure>
  );
}
