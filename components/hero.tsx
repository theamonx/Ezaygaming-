import Image from 'next/image';
import {
  ArrowDownRight,
  ArrowRight,
  CircleCheck,
  Headphones,
  ShieldCheck,
  Zap,
} from 'lucide-react'

import { actionStyles, ActionButton } from '@/components/ui/action'
import {
  FEATURED_GAME_ID,
  GAMES,
  formatPrice,
  startingPrice,
} from '@/lib/games'

const HERO_POINTS = [
  { icon: Zap, label: 'Delivered in seconds' },
  { icon: ShieldCheck, label: 'Secure checkout' },
  { icon: Headphones, label: '24/7 human support' },
]

export function Hero({
  onSelectGame,
}: {
  onSelectGame: (gameId: string) => void
}) {
  const featured = GAMES.find((game) => game.id === FEATURED_GAME_ID) ?? GAMES[0]



  return (
    <section className="relative overflow-hidden border-b border-paper/10">
      <div
        aria-hidden="true"
        className="hud-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
      />

      <div className="relative mx-auto grid max-w-[1320px] gap-14 px-5 pb-16 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-24">
        <div className="lg:col-span-7 lg:pr-4">
          <p className="inline-flex items-center gap-2.5 border border-signal/45 bg-signal/10 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-signal">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping bg-signal opacity-60" />
              <span className="relative inline-flex size-2 bg-signal" />
            </span>
            Instant top-ups · online 24/7
          </p>

          <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,5.5rem)] uppercase leading-[0.86] tracking-[-0.045em] text-paper">
            Top up.
            <span className="block text-brand">Drop in.</span>
            <span className="block">Dominate.</span>
          </h1>

          <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-paper/70 sm:text-lg">
            Your game, fully loaded. Grab PUBG UC, Robux, Diamonds and more in
            seconds — no account, no waiting, no fuss.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#games"
              className={actionStyles({ variant: 'signal', size: 'lg', className: 'w-full sm:w-auto' })}
            >
              Choose your game
              <ArrowDownRight aria-hidden="true" />
            </a>
            <a
              href="#how-it-works"
              className={actionStyles({ variant: 'outline-light', size: 'lg', className: 'w-full sm:w-auto' })}
            >
              How it works
            </a>
          </div>

          <ul className="mt-10 flex flex-col gap-3 text-sm font-bold text-paper/75 sm:flex-row sm:flex-wrap sm:gap-x-8">
            {HERO_POINTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="size-4 shrink-0 text-signal" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-5 mt-8 md:mt-0">
          <div className="relative mx-auto w-full max-w-[460px] pb-10 sm:pl-8 lg:pl-auto lg:mr-0">
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-14 right-0 top-6 hidden border-2 border-brand sm:block"
            />

            <article className="cut-corner relative z-10 overflow-hidden border border-paper/15 bg-surface">
              <div className="relative aspect-[4/5] md:aspect-[5/4] overflow-hidden">
                <Image
                  src={featured.image}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 1023px) 90vw, 440px"
                  className="object-cover"
                  style={{ objectPosition: featured.imagePosition }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/15"
                />

                <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-4 sm:p-5">
                  <span className="bg-signal px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink">
                    Featured drop
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-paper/20 bg-ink/60 px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-paper backdrop-blur-sm">
                    <span className="size-1.5 bg-signal" aria-hidden="true" />
                    In stock
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-paper/70">
                    Battle royale · Top seller
                  </p>
                  <h2 className="mt-2 font-display text-4xl uppercase leading-[0.9] tracking-[-0.035em] text-paper sm:text-5xl">
                    PUBG
                    <br />
                    Mobile
                  </h2>
                </div>
              </div>

              <div className="relative bg-paper p-5 text-ink">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/50">
                      Starts at
                    </p>
                    <p className="mt-1 font-display text-3xl leading-none tracking-[-0.03em]">
                      {formatPrice(startingPrice(featured))}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/50">
                      Popular pack
                    </p>
                    <p className="mt-1.5 text-sm font-extrabold">660 UC</p>
                  </div>
                </div>

                <ActionButton
                  variant="brand"
                  size="md"
                  className="mt-4 w-full"
                  onClick={() => onSelectGame(featured.id)}
                >
                  Top up PUBG Mobile
                  <ArrowRight aria-hidden="true" />
                </ActionButton>
              </div>
            </article>

            <div className="absolute left-2 top-24 z-20 flex -rotate-3 items-center gap-2.5 bg-signal px-3 py-2 text-ink shadow-[4px_4px_0_0_var(--ink)] sm:-left-6 sm:top-28">
              <Zap className="size-5 shrink-0" fill="currentColor" strokeWidth={0} aria-hidden="true" />
              <span>
                <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink/65">
                  Avg. delivery
                </span>
                <span className="block text-sm font-extrabold leading-tight">
                  27 seconds
                </span>
              </span>
            </div>

            <div className="cut-corner-sm absolute bottom-0 left-2 z-20 flex items-center gap-3 border border-paper/15 bg-ink px-4 py-3 sm:left-2 sm:right-0 lg:-right-4">
              <span className="cut-corner-sm flex size-9 shrink-0 items-center justify-center bg-signal text-ink">
                <CircleCheck className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-signal">
                  Last drop
                </span>
                <span className="block text-sm font-bold text-paper">
                  660 UC · 18 sec ago
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
