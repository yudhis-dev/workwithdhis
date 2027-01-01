import { site, socials } from '../data/site'
import { LearnMore } from './LearnMore'
import { SocialIcon } from './SocialIcon'

export function Contact() {
  return (
    <section id="contact" className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl rounded-[28px] glass glass-hairline px-6 py-12 text-center sm:px-10 sm:py-16">
        <p className="text-[13px] text-muted">Contact</p>
        <h2 className="mx-auto mt-3 max-w-xl text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
          Start a conversation.
        </h2>
        <p className="measure mx-auto mt-5 text-[16px] leading-relaxed text-muted">
          {site.location}. Write if you have a product, a site, or a system
          that needs a clearer point of view.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="t-press t-focus-ring mt-8 inline-flex rounded-full bg-accent px-5 py-3 text-sm text-accent-ink"
        >
          <LearnMore>Email {site.email}</LearnMore>
        </a>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {socials
            .filter((social) => social.icon !== 'email')
            .map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="t-press t-focus-ring inline-flex items-center gap-2 rounded-full bg-sunken px-3.5 py-2 text-sm text-ink"
                >
                  <SocialIcon name={social.icon} />
                  {social.label}
                </a>
              </li>
            ))}
        </ul>
      </div>
    </section>
  )
}
