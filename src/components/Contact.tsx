import { site } from '../data/site'
import { LearnMore } from './LearnMore'

export function Contact() {
  return (
    <section id="contact" className="border-b border-line px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-8 border border-line bg-surface px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
        <div>
          <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-muted">
            Contact
          </p>
          <h2 className="mt-4 max-w-xl text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
            Start the next one.
          </h2>
          <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-muted">
            {site.location}. Write if you have a product, a site, or a system
            that needs a clearer point of view.
          </p>
        </div>
        <a
          href={`mailto:${site.email}`}
          className="t-press t-focus-ring inline-flex w-fit bg-ink px-5 py-3 text-sm text-canvas"
        >
          <LearnMore>{site.email}</LearnMore>
        </a>
      </div>
    </section>
  )
}
