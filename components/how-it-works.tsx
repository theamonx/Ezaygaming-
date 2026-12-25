import { ArrowRight, Check } from 'lucide-react'

import { actionStyles } from '@/components/ui/action'

const STEPS = [
  {
    number: '01',
    title: 'Pick your game',
    copy: 'Choose from the roster and tap the title you want to load up. Every pack and price is right there — no hidden fees at the end.',
  },
  {
    number: '02',
    title: 'Drop your player ID',
    copy: 'Share your public player ID, plus a server or zone if the game needs one. Never your password, never your login.',
  },
  {
    number: '03',
    title: 'Pay & get back in',
    copy: 'Check out in seconds and let the credits come to you. Most drops land before the matchmaking timer even starts.',
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-20 overflow-hidden bg-paper py-20 text-ink sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-ink/55">
            <span aria-hidden="true" className="h-px w-8 bg-brand" />
            How it works
          </p>
          <h2 className="mt-4 font-display text-4xl uppercase leading-[0.92] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
            Three taps.
            <span className="block text-ink/60">Back in the lobby.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink/65 sm:text-[17px]">
            No sign-up hoops, no waiting rooms. The whole top-up takes about as
            long as picking a landing spot.
          </p>
          <a
            href="#games"
            className={actionStyles({ variant: 'ink', size: 'lg', className: 'mt-7' })}
          >
            Load up a game
            <ArrowRight aria-hidden="true" />
          </a>

          <div className="relative mt-12 max-w-md">
            <div
              aria-hidden="true"
              className="cut-corner absolute inset-0 translate-x-2.5 translate-y-2.5 bg-brand"
            />
            <div className="cut-corner relative bg-ink p-5 text-paper sm:p-6">
              <div className="flex items-center justify-between gap-4 border-b border-dashed border-paper/20 pb-4">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-paper/45">
                    UPLINK delivery slip
                  </p>
                  <p className="mt-1 font-display text-xl uppercase tracking-[-0.02em]">
                    Drop confirmed
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 bg-signal px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  Delivered
                </span>
              </div>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-4 py-5 text-sm">
                <div>
                  <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-paper/45">
                    Game
                  </dt>
                  <dd className="mt-1 font-bold">PUBG Mobile</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-paper/45">
                    Pack
                  </dt>
                  <dd className="mt-1 font-bold">660 UC</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-paper/45">
                    Player ID
                  </dt>
                  <dd className="mt-1 font-bold">•••• 4821</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-paper/45">
                    Total
                  </dt>
                  <dd className="mt-1 font-bold">$8.99</dd>
                </div>
              </dl>

              <div className="flex items-end justify-between gap-4 border-t border-dashed border-paper/20 pt-4">
                <div>
                  <p className="font-display text-5xl leading-none tracking-[-0.03em] text-signal">
                    18
                    <span className="ml-1 text-2xl">sec</span>
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-paper/45">
                    Door-to-drop time
                  </p>
                </div>
                <div aria-hidden="true" className="barcode h-10 w-28 opacity-80 sm:w-36" />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ol>
            {STEPS.map((step, index) => (
              <li
                key={step.number}
                className={`grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-6 ${
                  index === 0
                    ? 'pb-7 lg:pb-9'
                    : 'border-t border-ink/15 py-7 lg:py-9'
                } ${index === STEPS.length - 1 ? 'border-b border-ink/15' : ''}`}
              >
                <span className="cut-corner-sm flex size-12 items-center justify-center bg-ink font-display text-lg text-signal">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl uppercase leading-tight tracking-[-0.025em] sm:text-3xl lg:text-4xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/65 sm:text-base">
                    {step.copy}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
