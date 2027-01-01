import { useMemo, useState, type PointerEvent } from 'react'
import { projects, type Project } from '../data/site'
import { LearnMore } from './LearnMore'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function canTilt(event: PointerEvent<HTMLElement>) {
  return event.pointerType === 'mouse' && !prefersReducedMotion()
}

function trackTilt(event: PointerEvent<HTMLElement>) {
  if (!canTilt(event)) return
  const wrap = event.currentTarget
  const card = wrap.querySelector<HTMLElement>('.t-tilt-card')
  if (!card) return
  const rect = wrap.getBoundingClientRect()
  const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
  const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))
  wrap.classList.add('is-hover')
  card.classList.add('is-tilting')
  card.style.setProperty('--tilt-ry', `${((px - 0.5) * 8).toFixed(2)}deg`)
  card.style.setProperty('--tilt-rx', `${((0.5 - py) * 8).toFixed(2)}deg`)
  card.style.setProperty('--tilt-gx', `${(px * 100).toFixed(1)}%`)
  card.style.setProperty('--tilt-gy', `${(py * 100).toFixed(1)}%`)
}

function resetTilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return
  const wrap = event.currentTarget
  const card = wrap.querySelector<HTMLElement>('.t-tilt-card')
  wrap.classList.remove('is-hover')
  card?.classList.remove('is-tilting')
  card?.style.setProperty('--tilt-rx', '0deg')
  card?.style.setProperty('--tilt-ry', '0deg')
}

function openProject(project: Project) {
  window.open(project.href, '_blank', 'noopener,noreferrer')
}

export function ProjectGallery() {
  const [selectedId, setSelectedId] = useState(projects[0]?.id ?? '')
  const selected = useMemo(
    () => projects.find((project) => project.id === selectedId) ?? projects[0],
    [selectedId],
  )

  if (!selected) return null

  const selectedIndex = projects.findIndex((project) => project.id === selected.id)

  const selectOrOpen = (project: Project) => {
    if (project.id === selected.id) {
      openProject(project)
      return
    }
    setSelectedId(project.id)
  }

  return (
    <section id="work" className="border-b border-line px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 font-mono text-[12px] uppercase tracking-[0.18em] text-muted">
              Selected work
            </p>
            <h2 className="text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
              Step into the work.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-muted">
            Select a project to bring it forward, then open it. New work
            added to the data file appears here automatically.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.65fr)]">
          <div
            className="t-tilt"
            onPointerMove={trackTilt}
            onPointerLeave={resetTilt}
          >
            <article className="t-tilt-card t-resize relative min-h-[420px] bg-surface sm:min-h-[560px]">
              <button
                type="button"
                className="t-focus-ring absolute inset-0 z-10 cursor-pointer"
                onClick={() => openProject(selected)}
                aria-label={`Open ${selected.title}`}
              />
              <img
                src={selected.image}
                alt=""
                className="project-image absolute inset-0 h-full w-full object-cover"
              />
              <div className="t-tilt-glare" />
              <div className="absolute inset-x-0 bottom-0 z-20 bg-[var(--scrim)] p-5 text-white sm:p-6">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-white/70">
                  <span>{String(selectedIndex + 1).padStart(2, '0')}</span>
                  <span aria-hidden="true">/</span>
                  <span>{selected.category}</span>
                  <span aria-hidden="true">/</span>
                  <span>{selected.year}</span>
                </div>
                <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3 className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
                      {selected.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/78">
                      {selected.summary}
                    </p>
                  </div>
                  <a
                    href={selected.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="t-press t-focus-ring relative z-30 inline-flex w-fit shrink-0 bg-white px-4 py-2 text-sm text-black"
                  >
                    <LearnMore>Open project</LearnMore>
                  </a>
                </div>
              </div>
            </article>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {projects.map((project, index) => {
              const active = project.id === selected.id
              return (
                <div
                  key={project.id}
                  className="t-tilt"
                  onPointerMove={trackTilt}
                  onPointerLeave={resetTilt}
                >
                  <button
                    type="button"
                    onClick={() => selectOrOpen(project)}
                    aria-pressed={active}
                    aria-label={
                      active
                        ? `Open ${project.title}`
                        : `Show ${project.title} in the gallery`
                    }
                    className={`t-tilt-card t-focus-ring relative min-h-[148px] w-full overflow-hidden text-left ${
                      active ? 'ring-2 ring-ink ring-offset-2 ring-offset-canvas' : ''
                    }`}
                  >
                    <img
                      src={project.image}
                      alt=""
                      className="project-image absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="t-tilt-glare" />
                    <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 text-white">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/70">
                          {String(index + 1).padStart(2, '0')} · {project.category}
                        </p>
                        <p className="mt-1 text-sm font-medium">{project.title}</p>
                      </div>
                      <span className="text-[12px] text-white/80">
                        {active ? 'Open' : 'View'}
                      </span>
                    </div>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
