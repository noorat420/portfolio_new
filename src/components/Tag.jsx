// Small outlined pill for tech stack items: sans 11px, ink border at 20%.
// Never wraps internally; lists of tags wrap as a whole.
export default function Tag({ children, className = '' }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border border-ink/20 px-3 py-1 text-[11px] leading-tight font-medium whitespace-nowrap text-ink/80 ${className}`}
    >
      {children}
    </span>
  )
}
