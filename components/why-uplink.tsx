import { Headphones, KeyRound, ShieldCheck } from 'lucide-react'

import { cn } from '@/lib/utils'

const FEATURES = [
  {
    icon: KeyRound,
    title: 'No password. Ever.',
    copy: 'We only ask for your public player ID — never your game login. Your account stays yours from start to finish.',
    footer: 'ID-only top-ups',
    cardClass: 'bg-brand text-paper',
    iconClass: 'bg-ink text-signal',
    copyClass: 'text-paper/80',
    footerClass: 'text-paper',
  },
  {
    icon: ShieldCheck,
    title: 'Locked-down checkout',
    copy: 'Every order runs through an encrypted checkout with real-time fraud checks, so your card stays yours too.',
    footer: '256-bit encryption',
    cardClass: 'border border-paper/10 bg-paper/[0.04] text-paper',
    iconClass: 'bg-paper text-ink',
    copyClass: 'text-paper/65',
    footerClass: 'text-signal',
  },
  {
    icon: Headphones,
    title: 'Humans on standby',
    copy: "Stuck at 2 a.m. with a missing drop? A real person answers in under two minutes, every day of the year.",
    footer: 'Avg. reply under 2 min',
    cardClass: 'bg-signal text-ink',
    iconClass: 'bg-ink text-signal',
    copyClass: 'text-ink/75',
    footerClass: 'text-ink',
  },
]

const STATS = [
  { label: 'Avg. delivery', value: '27', suffix: 'sec', accent: true },
  { label: 'Player rating', value: '4.9', suffix: '/5', accent: false },
  { label: 'Top-ups delivered', value: '2.4', suffix: 'M+', accent: true },
  { label: 'Support hours', value: '24/7', suffix: '', accent: false },
]

export function WhyUplink() {
  return (
    <section
      id="why-us"
      className="relative scroll-mt-20 overflow-hidden border-b border-paper/10 bg-ink py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="hud-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_top,black,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 lg:px-8">
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-paper/55">
            <span aria-hidden="true" className="h-px w-8 bg-signal" />
            Why UPLINK
          </p>
          <h2 className="mt-4 font-display text-4xl uppercase leading-[0.92] tracking-[-0.035em] text-paper sm:text-5xl lg:text-6xl">
            Less waiting.
            <span className="block text-brand-bright">More winning.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/65 sm:text-[17px]">
            A top-up should take less time than your queue. We built UPLINK to
            get your credits where they belong and get out of your way.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, ...feature }) => (
            <article
              key={feature.title}
              className={cn(
                'cut-corner flex min-h-[280px] flex-col p-6 sm:p-8 lg:min-h-[320px]',
                feature.cardClass,
              )}
            >
              <span
                className={cn(
                  'cut-corner-sm flex size-12 items-center justify-center',
                  feature.iconClass,
                )}
              >
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-7 font-display text-[1.75rem] uppercase leading-[0.98] tracking-[-0.03em] sm:text-3xl">
                {feature.title}
              </h3>
              <p className={cn('mt-3 text-[15px] leading-relaxed', feature.copyClass)}>
                {feature.copy}
              </p>
              <p
                className={cn(
                  'mt-auto pt-8 font-mono text-[10px] font-bold uppercase tracking-[0.18em]',
                  feature.footerClass,
                )}
              >
                {feature.footer}
              </p>
            </article>
          ))}
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-paper/10 pt-10 md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-paper/45">
                {stat.label}
              </dt>
              <dd className="mt-2 font-display text-4xl leading-none tracking-[-0.03em] text-paper sm:text-5xl">
                {stat.value}
                {stat.suffix && (
                  <span
                    className={cn(
                      'ml-1 text-2xl sm:text-[1.65rem]',
                      stat.accent ? 'text-signal' : 'text-paper/45',
                    )}
                  >
                    {stat.suffix}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
