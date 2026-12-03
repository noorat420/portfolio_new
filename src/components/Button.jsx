import { LuArrowRight, LuArrowUpRight, LuDownload } from 'react-icons/lu'
import Link from './Link.jsx'

const VARIANTS = {
  // Solid terracotta with cream text
  primary: 'bg-accent text-cream hover:bg-accent-deep',
  // 1px terracotta outline, fills on hover. Text uses accent-deep so it also
  // passes AA contrast on the sand background (accent on sand is 3.9:1).
  outline: 'border border-accent text-accent-deep hover:bg-accent hover:text-cream',
  // Cream outline for use on the terracotta footer
  inverse: 'border border-cream/60 text-cream hover:bg-cream hover:text-accent',
  // Text link with arrow ("View project →"); no box, ignores size
  link: 'text-accent hover:text-accent-deep',
}

const SIZES = {
  md: 'h-12 px-7',
  sm: 'h-10 px-5',
}

// Icon and the direction it nudges on hover.
const ICONS = {
  internal: { Icon: LuArrowRight, nudge: 'group-hover:translate-x-1' },
  external: {
    Icon: LuArrowUpRight,
    nudge: 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
  },
  download: { Icon: LuDownload, nudge: 'group-hover:translate-y-0.5' },
}

function pickIcon({ download, external }) {
  if (download) return ICONS.download
  if (external) return ICONS.external
  return ICONS.internal
}

// Small-caps label + trailing icon. Renders:
//   <Link> when `to` is set (internal route, e.g. "/projects"),
//   <a> when `href` is set (anchors, external links, downloads),
//   <button> otherwise.
// `download` may be true or a filename; `external` opens in a new tab.
export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  external = false,
  download,
  className = '',
  type = 'button',
  ...rest
}) {
  const { Icon, nudge } = pickIcon({ download, external })
  const box =
    variant === 'link' ? 'gap-2 py-1' : `gap-3 rounded-btn ${SIZES[size] ?? SIZES.md}`
  const classes = `focus-ring group label inline-flex items-center justify-center transition-colors duration-300 ease-calm disabled:pointer-events-none disabled:opacity-50 ${box} ${VARIANTS[variant] ?? VARIANTS.primary} ${className}`

  const content = (
    <>
      <span>{children}</span>
      <Icon
        aria-hidden="true"
        className={`size-4 shrink-0 transition-transform duration-300 ease-calm motion-reduce:transition-none ${nudge}`}
      />
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        download={download}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
        {...rest}
      >
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  )
}
