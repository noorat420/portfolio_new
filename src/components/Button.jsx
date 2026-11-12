import { LuArrowUpRight, LuDownload } from 'react-icons/lu'

const VARIANTS = {
  // Solid near-white with dark text
  primary: 'bg-ink text-bg hover:bg-accent',
  // 1px outline
  secondary: 'border border-ink/20 text-ink hover:border-accent hover:text-accent',
}

// Icon and the direction it nudges on hover. Download points down; everything
// else uses the up-right arrow.
const ICONS = {
  arrow: {
    Icon: LuArrowUpRight,
    nudge: 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
  },
  download: { Icon: LuDownload, nudge: 'group-hover:translate-y-0.5' },
}

// Rectangular 56px button with a mono uppercase label and trailing icon.
// Renders <a> when `href` is set, otherwise <button>. Keyboard focus shows a
// cyan ring (.focus-ring).
export default function Button({
  children,
  href,
  variant = 'primary',
  external = false,
  download,
  className = '',
  type = 'button',
  ...rest
}) {
  const { Icon, nudge } = download ? ICONS.download : ICONS.arrow
  const classes = `focus-ring group label inline-flex h-14 items-center justify-center gap-3 rounded-btn px-7 transition-colors duration-300 ease-calm disabled:pointer-events-none disabled:opacity-50 ${VARIANTS[variant]} ${className}`

  const content = (
    <>
      <span>{children}</span>
      <Icon
        aria-hidden="true"
        className={`size-4 transition-transform duration-300 ease-calm motion-reduce:transition-none ${nudge}`}
      />
    </>
  )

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
