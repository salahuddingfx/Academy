import * as Avatar from '@radix-ui/react-avatar';
import { Quote, Star } from 'lucide-react';

function TestimonialCard({ item }) {
  const initials = (item.name || 'ST')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const rating = Number(item.rating || 5);

  return (
    <div className="w-80 sm:w-96 shrink-0 rounded-2xl glass-panel p-5 flex flex-col justify-between gap-4 hover:border-emerald-400/60 transition-colors">
      <div className="space-y-3 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-0.5 text-amber-500">
            {[1, 2, 3, 4, 5].map((star) => {
              const full = rating >= star;
              const half = !full && rating >= star - 0.5;
              return (
                <span key={star} className="relative inline-block h-3.5 w-3.5">
                  <Star className="h-3.5 w-3.5 text-stone-300" />
                  {(full || half) && (
                    <span
                      className={`absolute inset-0 overflow-hidden ${
                        half ? 'w-1/2' : 'w-full'
                      }`}
                    >
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    </span>
                  )}
                </span>
              );
            })}
            <span className="ml-1.5 text-[11px] font-semibold text-stone-500">
              {rating.toFixed(1)}
            </span>
          </div>
          <Quote className="h-4 w-4 text-emerald-600/60 shrink-0" />
        </div>

        <p className="text-xs sm:text-sm leading-relaxed text-stone-700 line-clamp-3 [overflow-wrap:anywhere] break-words">
          &ldquo;{item.description}&rdquo;
        </p>
      </div>

      <div className="flex items-center gap-3 border-t border-stone-200/60 pt-3">
        <Avatar.Root className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-emerald-200 bg-emerald-50 text-xs font-bold text-emerald-700">
          <Avatar.Image
            src={item.image || ''}
            alt={item.name}
            className="h-full w-full object-cover"
          />
          <Avatar.Fallback>{initials}</Avatar.Fallback>
        </Avatar.Root>
        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-bold text-stone-900 truncate">{item.name}</p>
          <p className="text-[11px] text-stone-500 truncate">{item.handle}</p>
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({ items, reverse = false }) {
  return (
    <div
      className="marquee-group flex overflow-hidden select-none"
      style={{
        '--gap': '1.25rem',
        '--duration': reverse ? '44s' : '38s',
        gap: 'var(--gap)',
        maskImage: 'linear-gradient(to right, transparent, black 7%, black 93%, transparent)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent, black 7%, black 93%, transparent)',
      }}
    >
      {[0, 1].map((dup) => (
        <div
          key={dup}
          aria-hidden={dup === 1}
          className={`flex shrink-0 ${
            reverse ? 'animate-canopy-x-reverse' : 'animate-canopy-x'
          }`}
          style={{ gap: 'var(--gap)' }}
        >
          {items.map((item, idx) => (
            <TestimonialCard key={`${dup}-${item.name}-${idx}`} item={item} />
          ))}
        </div>
      ))}
    </div>
  );
}

export function AnimatedTestimonials({ data = [] }) {
  if (!data.length) return null;
  const mid = Math.ceil(data.length / 2);
  const firstRow = data.slice(0, mid);
  const secondRow = data.slice(mid);

  return (
    <div className="space-y-5 w-full overflow-hidden py-2">
      <MarqueeRow items={firstRow} />
      {secondRow.length > 0 && <MarqueeRow items={secondRow} reverse />}
    </div>
  );
}
