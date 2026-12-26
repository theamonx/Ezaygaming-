'use client'

import { useDeferredValue, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Gamepad2, Search, X, Zap } from 'lucide-react'
import Product from "@/components/Product";

import { ActionButton } from '@/components/ui/action'

import {
  CATEGORIES,
  GAMES,
  formatPrice,
  startingPrice,
  type GameCategory,
} from '@/lib/games'

import { cn } from '@/lib/utils'

type CategoryFilter = 'All' | GameCategory

export function GameCatalog({
  onSelectGame,
}: {
  onSelectGame: (gameId: string) => void
}) {

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('All')
  const deferredQuery = useDeferredValue(query)

  const normalizedQuery = deferredQuery.trim().toLowerCase()
  const filteredGames = GAMES.filter((game) => {
    const matchesCategory = category === 'All' || game.category === category
    const matchesQuery =
      normalizedQuery.length === 0 ||
      game.name.toLowerCase().includes(normalizedQuery) ||
      game.currency.toLowerCase().includes(normalizedQuery)

    return matchesCategory && matchesQuery
  })

  const hasFilters = query.length > 0 || category !== 'All'

  function clearFilters() {
    setQuery('')
    setCategory('All')
  }

  return (
    <section
      id="games"
      className="relative scroll-mt-20 border-b border-paper/10 bg-ink py-20 sm:py-24 lg:py-28"
    >

      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-paper/55">
              <span aria-hidden="true" className="h-px w-8 bg-signal" />
              The roster
            </p>
            <h2 className="mt-4 font-display text-4xl uppercase leading-[0.92] tracking-[-0.035em] text-paper sm:text-5xl lg:text-6xl">
              Pick your game.
              <span className="block text-paper/50">We&apos;ll load you up.</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-paper/65 lg:pb-1 lg:text-right">
            Six titles. Instant credits. Pick a game, drop your player ID and
            get back to the lobby.
          </p>
        </div>

        <div className="w-full relative overflow-hidden h-[600px]">
          <div className="flex -space-x-[50%] md:-space-x-12 translate-y-28  absolute -translate-x-1/2 left-1/2 w-screen md:w-fit ">

            <div className="rounded-lg  z-10 hover:z-30 hover:scale-105 hover:-translate-y-10  transition-all duration-300 ease-in"><Product game={GAMES[0]} onSelectGame={onSelectGame} /></div>
            <div className="rounded-lg  z-20 hover:z-30 scale-110 hover:scale-115 hover:-translate-y-10  transition-all duration-300 ease-in"><Product game={GAMES[1]} onSelectGame={onSelectGame} /></div>
            <div className="rounded-lg  z-10 hover:z-30 hover:scale-105 hover:-translate-y-10  transition-all duration-300 ease-in"><Product game={GAMES[2]} onSelectGame={onSelectGame} /></div>
          </div>

        </div>


        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter games by genre"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((item) => {
              const active = category === item
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(item)}
                  className={cn(
                    'h-11 rounded-full border px-4 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:h-9',
                    active
                      ? 'border-signal bg-signal text-ink'
                      : 'border-paper/15 text-paper/65 hover:border-paper/40 hover:text-paper',
                  )}
                >
                  {item}
                </button>
              )
            })}
          </div>


          <div className="relative order-first w-full lg:order-last lg:w-72">
            <label htmlFor="game-search" className="sr-only">
              Search games or currencies
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-paper/45"
            />
            <input
              id="game-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search games or currencies"
              className="h-11 w-full rounded-[4px] border border-paper/15 bg-paper/[0.04] pl-10 pr-11 text-sm font-medium text-paper outline-none transition-colors placeholder:text-paper/55 focus:border-brand-bright focus:ring-2 focus:ring-brand/35 [&::-webkit-search-cancel-button]:hidden"
            />
            {query.length > 0 && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery('')}
                className="absolute right-2 top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-[4px] text-paper/55 transition-colors outline-none hover:bg-paper/10 hover:text-paper focus-visible:ring-2 focus-visible:ring-signal"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <p
          aria-live="polite"
          className="mt-6 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-paper/45"
        >
          Showing {filteredGames.length} of {GAMES.length} games
          {category !== 'All' && <span> · {category}</span>}
        </p>

        {filteredGames.length > 0 ? (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredGames.map((game) => (
              <button
                key={game.id}
                type="button"
                onClick={() => onSelectGame(game.id)}
                aria-label={`Top up ${game.name}, packs from ${formatPrice(startingPrice(game))}`}
                className="group block w-full rounded-[2px] text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
              >
                <span className="cut-corner block overflow-hidden border border-paper/10 bg-paper/[0.035] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-brand-bright/60 group-hover:bg-paper/[0.06]">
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
            ))}
          </div>
        ) : (
          <div className="mt-5 flex flex-col items-center justify-center border border-dashed border-paper/15 px-6 py-20 text-center">
            <span className="cut-corner-sm flex size-14 items-center justify-center bg-paper/[0.06] text-signal">
              <Gamepad2 className="size-7" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-display text-2xl uppercase tracking-[-0.02em] text-paper">
              Nothing in this corner of the lobby
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-paper/60">
              We couldn&apos;t find a game matching those filters. Try another
              title or clear the search.
            </p>
            {hasFilters && (
              <ActionButton
                variant="outline-light"
                size="md"
                className="mt-6"
                onClick={clearFilters}
              >
                Clear filters
              </ActionButton>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
