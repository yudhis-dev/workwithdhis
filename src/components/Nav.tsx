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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="pointer-events-auto mx-auto flex w-full max-w-5xl items-center justify-between gap-3 rounded-full glass glass-hairline px-3 py-2 sm:px-4">
        <a
          href="#top"
          className="t-focus-ring rounded-full px-2 py-1 text-sm font-medium tracking-[-0.02em] text-ink"
        >
          {site.name}
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="t-focus-ring hover-ink rounded-full text-sm text-muted"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeControl />
          <a
            href="#contact"
            className="t-press t-focus-ring hidden rounded-full bg-accent px-4 py-2 text-sm text-accent-ink md:inline-flex"
          >
            Get in touch
          </a>
          <button
            type="button"
            className="t-press t-focus-ring inline-flex h-10 items-center rounded-full px-3 text-sm text-ink md:hidden"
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
          className={`t-dropdown pointer-events-auto mx-auto mt-2 w-full max-w-5xl rounded-3xl glass-strong glass-hairline px-4 py-3 md:hidden ${
            open ? 'is-open' : ''
          } ${closing ? 'is-closing' : ''}`}
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="t-focus-ring rounded-xl px-2 py-3 text-sm text-ink"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="t-focus-ring rounded-xl px-2 py-3 text-sm text-ink"
              onClick={closeMenu}
            >
              Get in touch
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
