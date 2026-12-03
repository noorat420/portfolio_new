import { motion } from 'framer-motion'
import { LuArrowUp } from 'react-icons/lu'
import { profile } from '../data/profile.js'
import { footerContent } from '../data/sections.js'
import { fadeUp, stagger, useReveal, useVariants } from '../lib/motion.js'
import Button from './Button.jsx'
import Icon from './Icon.jsx'
import Sprig from './art/Sprig.jsx'

const YEAR = new Date().getFullYear()

const CONTACT_ROWS = [
  { icon: 'LuMail', label: profile.email, href: `mailto:${profile.email}`, aria: footerContent.emailAria },
  { icon: 'LuPhone', label: profile.phoneLabel, href: profile.phoneHref, aria: footerContent.phoneAria },
  { icon: 'LuMapPin', label: profile.location },
  ...(profile.portfolioUrl
    ? [{ icon: 'LuGlobe', label: profile.portfolioUrl.replace(/^https?:\/\//, ''), href: profile.portfolioUrl }]
    : []),
]

const SOCIALS = profile.socials.filter((social) => social.url)

// Terracotta contact bar (id="contact"): invitation, contact list, social
// circles + Download CV, then a darker strip with copyright and back-to-top.
export default function Footer() {
  const item = useVariants(fadeUp)

  return (
    <footer id={footerContent.id} className="relative overflow-hidden bg-accent text-cream">
      <motion.div
        {...useReveal(stagger(0.1))}
        className="shell relative grid gap-10 py-14 md:grid-cols-2 md:gap-y-12 lg:grid-cols-3 lg:gap-0 lg:py-16"
      >
        {/* md: invitation spans the full row, contact + connect share the next.
            lg: three columns separated by hairlines. */}
        <motion.div variants={item} className="md:col-span-2 lg:col-span-1 lg:pr-12">
          <p className="label">{footerContent.eyebrow}</p>
          <h2 className="heading mt-3 text-5xl lg:text-6xl">{footerContent.title}</h2>
          <p className="mt-4 max-w-[34ch] text-sm leading-relaxed">{footerContent.invitation}</p>
        </motion.div>

        <motion.div variants={item} className="border-cream/30 md:pr-8 lg:border-l lg:px-12">
          <h3 className="label">{footerContent.contactHeading}</h3>
          <ul className="mt-5 space-y-4 text-sm">
            {CONTACT_ROWS.map(({ icon, label, href, aria }) => (
              <li key={label} className="flex items-center gap-3">
                <Icon name={icon} className="size-4 shrink-0" />
                {href ? (
                  <a
                    href={href}
                    aria-label={aria ? `${aria}: ${label}` : undefined}
                    className="focus-ring-light break-words underline-offset-4 hover:underline"
                  >
                    {label}
                  </a>
                ) : (
                  <span>{label}</span>
                )}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div variants={item} className="border-cream/30 md:border-l md:pl-8 lg:pl-12">
          <h3 className="label">{footerContent.connectHeading}</h3>
          <ul className="mt-5 flex gap-3">
            {SOCIALS.map(({ label, url, icon }) => (
              <li key={label}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} ${footerContent.newTab}`}
                  className="focus-ring-light flex size-11 items-center justify-center rounded-full border border-cream/70 transition-colors duration-300 ease-calm hover:bg-cream hover:text-accent"
                >
                  <Icon name={icon} className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
          <Button
            href={profile.resume}
            download={profile.resumeFileName}
            variant="inverse"
            size="sm"
            className="focus-ring-light mt-6"
          >
            {footerContent.downloadCvLabel}
          </Button>
        </motion.div>

        <Sprig className="absolute right-4 bottom-4 hidden size-28 text-cream/35 lg:block" />
      </motion.div>

      <div className="bg-accent-deep">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-4 text-xs">
          <p>
            © {YEAR} {footerContent.copyright}
          </p>
          <a
            href="#top"
            className="focus-ring-light inline-flex items-center gap-2 underline-offset-4 hover:underline"
          >
            {footerContent.backToTop}
            <LuArrowUp aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
