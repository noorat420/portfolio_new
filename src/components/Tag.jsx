// Fully rounded outlined pill: mono 10px uppercase, 0.2em tracking, 1px border
// at ink/25. Never wraps. Inside an element with `group/row` (AccordionRow),
// the border turns cyan while that row is hovered.
export default function Tag({ children, className = '' }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border border-ink/25 px-3 py-1.5 font-mono text-[10px] leading-none font-medium tracking-[0.2em] whitespace-nowrap text-ink/70 uppercase transition-colors duration-300 ease-calm group-hover/row:border-accent ${className}`}
    >
      {children}
    </span>
  )
}
