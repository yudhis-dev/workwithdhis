import { services, site } from '../data/site'

export function About() {
  return (
    <section id="about" className="border-b border-line px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
        <div>
          <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.18em] text-muted">
            About
          </p>
          <h2 className="max-w-xl text-4xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl">
            A practice for products that need to last.
          </h2>
        </div>
        <p className="max-w-md text-[16px] leading-relaxed text-muted">
          {site.about}
        </p>
      </div>

      <ol className="mx-auto mt-12 grid max-w-6xl gap-px border border-line bg-line md:grid-cols-3">
        {services.map((service, index) => (
          <li key={service.title} className="bg-surface p-6 sm:p-7">
            <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted">
              {String(index + 1).padStart(2, '0')}
            </p>
            <h3 className="mt-6 text-lg font-medium tracking-tight">
              {service.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              {service.summary}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
