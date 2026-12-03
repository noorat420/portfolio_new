// Olive branch with solid leaves (hero corner). Colour comes from currentColor.
const POINTS = [
  [100, 130],
  [90, 112],
  [80, 94],
  [69, 76],
  [57, 58],
  [44, 40],
  [31, 24],
]

// Alternate leaves either side of the stem with slightly different angles.
const LEAVES = POINTS.flatMap(([x, y], i) => [
  { cx: x - 10, cy: y + 1, angle: 25 + (i % 2) * 8, opacity: 1 },
  { cx: x + 6, cy: y - 9, angle: 80 - (i % 2) * 10, opacity: 0.75 },
])

export default function OliveBranch({ className = 'w-40' }) {
  return (
    <svg
      viewBox="0 0 120 160"
      aria-hidden="true"
      className={`pointer-events-none shrink-0 ${className}`}
    >
      <path
        d="M114 156 C 92 116, 62 64, 20 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {LEAVES.map(({ cx, cy, angle, opacity }) => (
        <ellipse
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          rx="11"
          ry="3.6"
          fill="currentColor"
          fillOpacity={opacity}
          transform={`rotate(${angle} ${cx} ${cy})`}
        />
      ))}
    </svg>
  )
}
