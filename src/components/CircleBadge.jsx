import Star4 from './art/Star4.jsx'

const RADIUS = 38
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

// Circular rotating text around a four-point star (hero). Decorative: the same
// words appear in the hero subtitle. Static under reduced motion.
export default function CircleBadge({ text, className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative size-28 rounded-full bg-cream/85 text-ink backdrop-blur-sm md:size-32 ${className}`}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow motion-reduce:animate-none">
        <defs>
          <path
            id="circle-badge-path"
            d={`M50,50 m-${RADIUS},0 a${RADIUS},${RADIUS} 0 1,1 ${RADIUS * 2},0 a${RADIUS},${RADIUS} 0 1,1 -${RADIUS * 2},0`}
          />
        </defs>
        <text className="fill-current font-sans text-[8px] font-semibold uppercase">
          <textPath
            href="#circle-badge-path"
            textLength={CIRCUMFERENCE - 2}
            lengthAdjust="spacing"
          >
            {text}
          </textPath>
        </text>
      </svg>
      <Star4 className="absolute inset-0 m-auto size-6 text-accent" />
    </div>
  )
}
