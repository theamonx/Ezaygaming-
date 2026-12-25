import Image from 'next/image';

import { ArrowUpRight, Zap } from 'lucide-react'
import {
  formatPrice,
  startingPrice,
  type Game,

} from '@/lib/games';

const Product = ({ game, onSelectGame }: {
  game: Game,
  onSelectGame: (gameId: string) => void
}
) => {
  return (
    <button
      key={game.id}
      type="button"
      onClick={() => onSelectGame(game.id)}
      aria-label={`Top up ${game.name}, packs from ${formatPrice(startingPrice(game))}`}
      className="group block w-80 rounded-[2px] text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
    >
      <span className="cut-corner block overflow-hidden border border-paper/10 bg-neutral-900 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-brand-bright/60 group-hover:bg-paper/[0.06]">
        <span className="relative block aspect-[5/4] overflow-hidden">
          <Image
            src={game.image}
            alt=""
            fill
            sizes="(max-width: 639px) 92vw, (max-width: 1279px) 46vw, 400px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
            style={{ objectPosition: game.imagePosition }}
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/10"
          />

          <span className="absolute left-4 top-4 inline-flex items-center bg-ink/80 px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-paper backdrop-blur-sm">
            {game.category}
          </span>
          <span className="absolute right-4 top-4 inline-flex items-center gap-1 bg-ink/80 px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-signal backdrop-blur-sm">
            <Zap
              className="size-3"
              fill="currentColor"
              strokeWidth={0}
              aria-hidden="true"
            />
            Instant
          </span>

          <span className="absolute inset-x-0 bottom-0 block p-5">
            <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-signal">
              {game.currency}
            </span>
            <span className="mt-1.5 block font-display text-3xl uppercase leading-[0.95] tracking-[-0.03em] text-paper">
              {game.name}
            </span>
          </span>
        </span>

        <span className="flex items-center justify-between gap-4 px-5 py-4">
          <span className="block">
            <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-paper/45">
              From
            </span>
            <span className="mt-0.5 block text-lg font-extrabold leading-tight text-paper">
              {formatPrice(startingPrice(game))}
            </span>
          </span>
          <span className="flex items-center gap-2.5 text-sm font-extrabold text-paper/75 transition-colors group-hover:text-signal">
            View packs
            <span className="flex size-9 items-center justify-center border border-paper/15 bg-paper/[0.04] transition-all duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}


export default Product;
