import { useEffect, useId, useRef, useState } from 'react'
import { useTheme, type ThemePreference } from '../theme-context'

const OPTIONS: { id: ThemePreference; label: string }[] = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
  { id: 'system', label: 'System' },
]

function iconState(preference: ThemePreference) {
  if (preference === 'light') return 'a'
  if (preference === 'dark') return 'b'
  return 'c'
}

export function ThemeControl() {
  const { preference, setPreference } = useTheme()
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const menuId = useId()

  const closeMenu = () => {
    if (!open) return
    setOpen(false)
    setClosing(true)
    window.setTimeout(() => setClosing(false), 150)
  }

  useEffect(() => {
    if (!open) return

    const close = () => {
      setOpen(false)
      setClosing(true)
      window.setTimeout(() => setClosing(false), 150)
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close()
    }

    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className="t-press t-press--icon t-focus-ring inline-flex h-10 w-10 items-center justify-center border border-line bg-surface text-ink"
        aria-label={`Theme: ${preference}. Change theme`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => {
          if (open) closeMenu()
          else {
            setClosing(false)
            setOpen(true)
          }
        }}
      >
        <span className="t-icon-swap" data-state={iconState(preference)}>
          <span className="t-icon" data-icon="a" aria-hidden="true">
            <SunIcon />
          </span>
          <span className="t-icon" data-icon="b" aria-hidden="true">
            <MoonIcon />
          </span>
          <span className="t-icon" data-icon="c" aria-hidden="true">
            <SystemIcon />
          </span>
        </span>
      </button>

      {open || closing ? (
        <div
          id={menuId}
          role="menu"
          aria-label="Theme"
          className={`t-dropdown absolute right-0 z-50 mt-2 min-w-36 border border-line bg-raised p-1 shadow-[var(--shadow)] ${
            open ? 'is-open' : ''
          } ${closing ? 'is-closing' : ''}`}
        >
          {OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              role="menuitemradio"
              aria-checked={preference === option.id}
              className="t-focus-ring flex w-full items-center justify-between px-3 py-2 text-left text-sm text-ink hover:bg-surface"
              onClick={() => {
                setPreference(option.id)
                closeMenu()
              }}
            >
              {option.label}
              {preference === option.id ? (
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  On
                </span>
              ) : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 3.5v1.8M12 18.7v1.8M3.5 12h1.8M18.7 12h1.8M6.1 6.1l1.3 1.3M16.6 16.6l1.3 1.3M17.9 6.1l-1.3 1.3M7.4 16.6l-1.3 1.3"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
      <path
        d="M15.2 4.4A7.6 7.6 0 1 0 19.6 15 6.2 6.2 0 0 1 15.2 4.4Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function SystemIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
      <rect
        x="4"
        y="5"
        width="16"
        height="11"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M9 19h6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}
