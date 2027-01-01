import { services, site } from '../data/site'

export function About() {
  return (
    <section id="about" className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl rounded-[28px] glass glass-hairline p-2">
        <div className="rounded-[20px] bg-surface/85 px-5 py-8 sm:px-8 sm:py-10">
          <p className="text-[13px] text-muted">About</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            A practice written like a document.
          </h2>
          <p className="measure mt-5 text-[16px] leading-relaxed text-muted">
            {site.about}
          </p>

          <ol className="mt-8 grid gap-3 md:grid-cols-3">
            {services.map((service) => (
              <li
                key={service.title}
                className="rounded-2xl border-s-4 border-accent bg-sunken px-4 py-4"
              >
                <h3 className="text-base font-medium tracking-[-0.02em] text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">
                  {service.summary}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
