import { site, socials } from '../data/site'
import { SocialIcon } from './SocialIcon'

export function Footer() {
  return (
    <footer className="px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[13px] uppercase tracking-[0.16em]">
              {site.name}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              {site.role}. Connect if you want to talk through a project or
              just say hello.
            </p>
          </div>

          <ul className="flex flex-wrap gap-2">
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
                  className="t-press t-focus-ring inline-flex items-center gap-2 border border-line bg-surface px-3.5 py-2 text-sm text-ink"
                >
                  <SocialIcon name={social.icon} />
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-line pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          <p>
            © {site.copyrightYear} {site.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
