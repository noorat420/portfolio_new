// Half sun on a horizon line with short rays (next to the Skills heading).
const CX = 32
const CY = 30
const RAYS = Array.from({ length: 8 }, (_, i) => {
  const angle = ((160 - i * (140 / 7)) * Math.PI) / 180
  const point = (r) => [CX + r * Math.cos(angle), CY - r * Math.sin(angle)]
  const [x1, y1] = point(17)
  const [x2, y2] = point(24)
  return { x1, y1, x2, y2 }
})

export default function SunRays({ className = 'w-16' }) {
  return (
    <svg
      viewBox="0 0 64 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      aria-hidden="true"
      className={`pointer-events-none shrink-0 ${className}`}
    >
      <path d={`M${CX - 12} ${CY} A12 12 0 0 1 ${CX + 12} ${CY}`} />
      <path d={`M6 ${CY} H58`} />
      {RAYS.map(({ x1, y1, x2, y2 }) => (
        <line key={`${x1}`} x1={x1} y1={y1} x2={x2} y2={y2} />
      ))}
    </svg>
  )
}
