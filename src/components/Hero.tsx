import { useEffect, useState } from 'react'
import { site } from '../data/site'
import { LearnMore } from './LearnMore'

export function Hero() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section
      id="top"
      className="border-b border-line px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-36"
    >
      <div
        className={`t-stagger mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.6fr)] lg:items-end ${
          shown ? 'is-shown' : ''
        }`}
      >
        <div>
          <p className="t-stagger-line t-stagger-line--1 mb-6 font-mono text-[12px] uppercase tracking-[0.18em] text-muted">
            {site.role}
          </p>
          <h1 className="t-stagger-line t-stagger-line--2 max-w-4xl text-[44px] font-medium leading-[1.05] tracking-[-0.03em] text-ink sm:text-[72px] md:text-[88px]">
            Work built to hold.
          </h1>
          <p className="t-stagger-line t-stagger-line--3 mt-7 max-w-xl text-[17px] leading-relaxed text-muted">
            {site.tagline} {site.intro}
          </p>
          <div className="t-stagger-line t-stagger-line--4 mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="t-press t-focus-ring inline-flex bg-ink px-5 py-3 text-sm text-canvas"
            >
              <LearnMore>View work</LearnMore>
            </a>
            <a
              href="#contact"
              className="t-press t-focus-ring inline-flex border border-line bg-surface px-5 py-3 text-sm text-ink"
            >
              Get in touch
            </a>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-1">
          <div className="bg-surface px-4 py-5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Practice
            </dt>
            <dd className="mt-2 text-sm text-ink">Design and front-end</dd>
          </div>
          <div className="bg-surface px-4 py-5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Status
            </dt>
            <dd className="mt-2 text-sm text-ink">{site.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
