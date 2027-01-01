import { projects } from '../data/site'
import { LearnMore } from './LearnMore'

export function ProjectGallery() {
  const [featured, ...rest] = projects

  if (!featured) return null

  return (
    <section id="work" className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-[13px] text-muted">Selected work</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Projects, presented like products.
          </h2>
          <p className="measure mx-auto mt-4 text-[16px] leading-relaxed text-muted">
            Open a project to see the live work. New items added to the data
            file appear here automatically.
          </p>
        </div>

        <a
          href={featured.href}
          target="_blank"
          rel="noreferrer noopener"
          className="t-focus-ring group block overflow-hidden rounded-[28px] surface-card hover-lift"
        >
          <div className="relative min-h-[280px] sm:min-h-[420px]">
            <img
              src={featured.image}
              alt=""
              className="project-image absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-7 sm:py-6">
            <div>
              <p className="text-[13px] text-muted">
                {featured.category} · {featured.year}
              </p>
              <h3 className="mt-1 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                {featured.title}
              </h3>
              <p className="measure mt-2 text-[15px] leading-relaxed text-muted">
                {featured.summary}
              </p>
            </div>
            <span className="inline-flex text-sm text-accent-text">
              <LearnMore>Open {featured.title}</LearnMore>
            </span>
          </div>
        </a>

        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {rest.map((project) => (
            <li key={project.id}>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer noopener"
                className="t-focus-ring flex h-full flex-col overflow-hidden rounded-[24px] surface-card hover-lift"
              >
                <div className="relative aspect-[4/3]">
                  <img
                    src={project.image}
                    alt=""
                    className="project-image absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col px-4 py-4">
                  <p className="text-[13px] text-muted">
                    {project.category} · {project.year}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold tracking-[-0.02em]">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-muted">
                    {project.summary}
                  </p>
                  <span className="mt-4 inline-flex text-sm text-accent-text">
                    <LearnMore>Open {project.title}</LearnMore>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
