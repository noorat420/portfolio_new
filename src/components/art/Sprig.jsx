// Small leafy sprig in thin line art (eyebrows, headings, placeholders, footer).
const LEAVES = [
  [11, 34, 30],
  [25, 30, -15],
  [20, 20, 35],
  [35, 16, -20],
  [31, 7, 40],
  [40, 4, -55],
]

export default function Sprig({ className = 'size-10' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      aria-hidden="true"
      className={`pointer-events-none shrink-0 ${className}`}
    >
      <path d="M10 45 C 17 33, 25 20, 38 6" />
      {LEAVES.map(([cx, cy, angle]) => (
        <ellipse
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          rx="5.5"
          ry="2.1"
          transform={`rotate(${angle} ${cx} ${cy})`}
        />
      ))}
    </svg>
  )
}
