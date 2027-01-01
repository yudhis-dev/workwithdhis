import { useEffect, useState } from 'react'
import { nav, site } from '../data/site'
import { ThemeControl } from './ThemeControl'

export function Nav() {
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)

  const closeMenu = () => {
    if (!open) return
    setOpen(false)
    setClosing(true)
    window.setTimeout(() => setClosing(false), 150)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        setClosing(true)
        window.setTimeout(() => setClosing(false), 150)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-canvas/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a
          href="#top"
          className="t-focus-ring font-mono text-[13px] uppercase tracking-[0.16em] text-ink"
        >
          {site.name}
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="t-focus-ring text-sm text-muted transition-colors duration-150 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeControl />
          <a
            href="#contact"
            className="t-press t-focus-ring hidden bg-ink px-4 py-2 text-sm text-canvas md:inline-flex"
          >
            Start a project
          </a>
          <button
            type="button"
            className="t-press t-press--icon t-focus-ring inline-flex h-10 items-center border border-line px-3 text-sm text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => {
              if (open) closeMenu()
              else {
                setClosing(false)
                setOpen(true)
              }
            }}
          >
            <span className="t-icon-swap" data-state={open ? 'b' : 'a'} aria-hidden="true">
              <span className="t-icon" data-icon="a">
                Menu
              </span>
              <span className="t-icon" data-icon="b">
                Close
              </span>
            </span>
          </button>
        </div>
      </div>

      {open || closing ? (
        <div
          id="mobile-nav"
          className={`t-dropdown border-t border-line bg-surface px-5 py-3 md:hidden ${
            open ? 'is-open' : ''
          } ${closing ? 'is-closing' : ''}`}
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="t-focus-ring py-3 text-sm text-ink"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="t-focus-ring py-3 text-sm text-ink"
              onClick={closeMenu}
            >
              Start a project
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
