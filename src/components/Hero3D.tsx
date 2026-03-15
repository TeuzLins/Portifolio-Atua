import type { HeroContent } from '../data'

type Hero3DProps = {
  hero: HeroContent
}

export function Hero3D({ hero }: Hero3DProps) {
  return (
    <section className="grid gap-14 pb-8 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-14 lg:pt-12">
      <div>
        <p className="eyebrow">{hero.label}</p>
        <h1 className="mt-5 max-w-4xl font-heading text-5xl leading-[1.02] text-white sm:text-6xl">
          {hero.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[color:var(--muted)]">
          {hero.description}
        </p>
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-100/80">
          {hero.complementary}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {hero.ctas.map((cta) => (
            <a
              key={`${cta.href}-${cta.label}`}
              href={cta.href}
              rel={cta.external ? 'noreferrer' : undefined}
              target={cta.external ? '_blank' : undefined}
              className={cta.variant === 'primary' ? 'button-primary' : 'button-secondary'}
            >
              {cta.label}
            </a>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {hero.stats.map((item) => (
            <div key={item.label} className="glass-card p-5">
              <p className="font-heading text-2xl text-white">{item.value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.22em] text-[color:var(--muted)]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative">
        <div className="hero-stage">
          <div className="hero-layer hero-layer-back" />
          <div className="hero-layer hero-layer-middle" />

          <div className="hero-layer hero-layer-front">
            <div className="terminal-shell h-full">
              <div className="terminal-topline">
                <div className="terminal-dots">
                  <span className="bg-rose-400" />
                  <span className="bg-amber-300" />
                  <span className="bg-cyan-300" />
                </div>
                <span>{hero.terminalLabel}</span>
              </div>

              <div className="mt-8 space-y-3">
                {hero.terminal.map((line) => (
                  <p key={line.label} className="terminal-line">
                    <span className="terminal-line-label">$ {line.label}</span>
                    <br />
                    {line.value}
                  </p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {hero.spotlights.map((item) => (
                  <span key={item} className="stack-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {hero.floatingCards.map((item, index) => (
            <div key={item.title} className={`floating-chip floating-chip-${index}`}>
              <p className="floating-chip-title">{item.title}</p>
              <p className="floating-chip-value">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
