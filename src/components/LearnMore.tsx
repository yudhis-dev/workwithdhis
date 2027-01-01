type Props = {
  children: string
}

export function LearnMore({ children }: Props) {
  return (
    <span className="t-learn inline-flex items-center gap-2">
      {children}
      <span className="t-learn-chevron" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            className="t-learn-arm t-learn-arm-top"
            d="M6 4L10 8"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            className="t-learn-arm t-learn-arm-bot"
            d="M10 8L6 12"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </span>
    </span>
  )
}
