import { ArrowUpRight } from 'lucide-react'

import { BrandMark } from '@/components/brand-mark'

const EXPLORE_LINKS = [
  { href: '#games', label: 'Games' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#why-us', label: 'Why UPLINK' },
  { href: '#faq', label: 'FAQ' },
]

const TOP_UPS = [
  'PUBG Mobile UC',
  'Roblox Robux',
  'Free Fire Diamonds',
  'Genshin Genesis Crystals',
  'Valorant VP',
  'Mobile Legends Diamonds',
]

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink">
      <div className="mx-auto max-w-[1320px] px-5 py-14 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.7fr_1fr] md:gap-12">
          <div className="max-w-sm">
            <BrandMark />
            <p className="mt-4 text-sm leading-relaxed text-paper/55">
              Your game, fully loaded. Instant top-ups for the titles you
              actually play — without the wait.
            </p>
            <a
              href="#top"
              className="mt-6 inline-flex items-center gap-2 rounded-[2px] font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-paper/60 outline-none transition-colors hover:text-signal focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              Back to top
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-paper/55">
              Explore
            </p>
            <ul className="mt-4 space-y-3">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-[2px] text-sm font-semibold text-paper/70 outline-none transition-colors hover:text-signal focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-paper/55">
              Popular top-ups
            </p>
            <ul className="mt-4 grid gap-3 text-sm text-paper/60">
              {TOP_UPS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-paper/10 pt-7 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <p className="max-w-3xl text-sm leading-relaxed text-paper/50">
            © 2026 UPLINK. Frontend demo only — no real payments are processed
            and no game credits are delivered. All game names and trademarks
            belong to their respective owners. UPLINK is not affiliated with or
            endorsed by any publisher. Artwork is original concept art.
          </p>
          <p className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-paper/45">
            Built for the lobby
          </p>
        </div>
      </div>
    </footer>
  )
}
