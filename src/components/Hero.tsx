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
    <section id="top" className="px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-36">
      <div
        className={`t-stagger mx-auto flex max-w-5xl flex-col items-center text-center ${
          shown ? 'is-shown' : ''
        }`}
      >
        <p className="t-stagger-line t-stagger-line--1 mb-5 rounded-full glass px-3 py-1 text-[13px] text-muted">
          {site.role}
        </p>
        <h1 className="t-stagger-line t-stagger-line--2 max-w-4xl text-[40px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[64px] md:text-[76px]">
          {site.headline}
        </h1>
        <p className="t-stagger-line t-stagger-line--3 measure mt-6 text-[17px] leading-relaxed text-muted">
          {site.tagline}
        </p>
        <div className="t-stagger-line t-stagger-line--4 mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#work"
            className="t-press t-focus-ring inline-flex rounded-full bg-accent px-5 py-3 text-sm text-accent-ink"
          >
            <LearnMore>View work</LearnMore>
          </a>
          <a
            href="#contact"
            className="t-press t-focus-ring inline-flex rounded-full glass-strong px-5 py-3 text-sm text-ink"
          >
            Get in touch
          </a>
        </div>

        <article className="t-stagger-line t-stagger-line--4 mt-14 w-full max-w-3xl rounded-[28px] glass glass-hairline p-2 text-left">
          <div className="rounded-[20px] bg-surface/80 px-5 py-5 sm:px-7 sm:py-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent-subtle text-sm font-semibold text-accent-text"
                  aria-hidden="true"
                >
                  D
                </span>
                <div>
                  <p className="text-sm font-medium text-ink">Studio notes</p>
                  <p className="text-[13px] text-muted">{site.person}</p>
                </div>
              </div>
              <p className="rounded-full bg-sunken px-3 py-1 text-[13px] text-muted">
                {site.location}
              </p>
            </div>
            <p className="measure mt-5 text-[15px] leading-relaxed text-muted">
              {site.intro}
            </p>
            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-sunken px-4 py-3">
                <dt className="text-[13px] text-muted">Practice</dt>
                <dd className="mt-1 text-sm text-ink">Design and front-end</dd>
              </div>
              <div className="rounded-2xl bg-sunken px-4 py-3">
                <dt className="text-[13px] text-muted">Focus</dt>
                <dd className="mt-1 text-sm text-ink">Clear products, quiet finish</dd>
              </div>
            </dl>
          </div>
        </article>
      </div>
    </section>
  )
}
