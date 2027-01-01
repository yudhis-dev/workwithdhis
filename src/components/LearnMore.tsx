import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
}

export function LearnMore({ children }: Props) {
  return (
    <span className="inline-flex items-center gap-1.5">
      {children}
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="translate-x-px"
      >
        <path
          d="M6 3.5 10.5 8 6 12.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}
