import { site, socials } from '../data/site'

export function Footer() {
  return (
    <footer className="px-5 pb-10 pt-4 sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {site.copyrightYear} {site.name}
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={
                  social.href.startsWith('mailto:')
                    ? undefined
                    : 'noreferrer noopener'
                }
                className="t-focus-ring hover-ink rounded-sm"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
