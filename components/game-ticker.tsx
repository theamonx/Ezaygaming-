const TICKER_ITEMS = [
  'PUBG UC',
  'Roblox Robux',
  'Free Fire Diamonds',
  'Genshin Genesis Crystals',
  'Valorant VP',
  'MLBB Diamonds',
  'Delivered in seconds',
]

function TickerGroup() {
  return (
    <div className="flex shrink-0 items-center">
      {TICKER_ITEMS.map((item) => (
        <span
          key={item}
          className="flex shrink-0 items-center font-display text-lg uppercase leading-none tracking-[-0.02em] text-ink sm:text-xl"
        >
          {item}
          <span
            aria-hidden="true"
            className="mx-5 inline-block size-2 shrink-0 rotate-45 bg-ink sm:mx-7"
          />
        </span>
      ))}
    </div>
  )
}

export function GameTicker() {
  return (
    <section
      aria-label="Top-up titles and instant delivery"
      className="marquee relative overflow-hidden border-b border-ink/20 bg-signal py-3.5"
    >
      <div className="marquee-track flex">
        <TickerGroup />
        <div aria-hidden="true" className="flex shrink-0">
          <TickerGroup />
        </div>
      </div>
    </section>
  )
}
