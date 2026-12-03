// Terracotta vase with an olive sprig on a stone plinth (quote band).
// Colours are fixed to the palette through Tailwind fill/stroke utilities.
const BRANCHES = [
  'M108 92 C 102 62, 88 42, 60 24',
  'M112 92 C 120 64, 140 46, 172 36',
  'M110 92 C 112 70, 112 50, 107 22',
]

const LEAVES = [
  [92, 52, 35],
  [80, 40, -10],
  [68, 28, 30],
  [124, 62, -40],
  [140, 48, 10],
  [158, 38, -30],
  [104, 60, 70],
  [116, 46, 110],
  [104, 32, 70],
  [98, 72, 20],
  [132, 76, -20],
]

export default function VaseScene({ className = 'w-56' }) {
  return (
    <svg viewBox="0 0 220 200" aria-hidden="true" className={`pointer-events-none ${className}`}>
      {BRANCHES.map((d) => (
        <path key={d} d={d} fill="none" strokeWidth="1.4" strokeLinecap="round" className="stroke-sage" />
      ))}
      {LEAVES.map(([cx, cy, angle]) => (
        <ellipse
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          rx="10"
          ry="3.4"
          transform={`rotate(${angle} ${cx} ${cy})`}
          className="fill-sage"
        />
      ))}
      <path
        d="M96 176 C 74 168 68 140 82 122 C 90 112 94 104 92 92 L 128 92 C 126 104 130 112 138 122 C 152 140 146 168 124 176 Z"
        className="fill-accent"
      />
      <ellipse cx="110" cy="92" rx="19" ry="4" className="fill-accent-deep" />
      <rect x="40" y="176" width="140" height="16" rx="3" className="fill-cream stroke-ink/20" />
    </svg>
  )
}
