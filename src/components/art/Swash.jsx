// Hand-drawn underline swash under the script tagline.
export default function Swash({ className = 'w-56' }) {
  return (
    <svg
      viewBox="0 0 220 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <path d="M2 9 C 40 3, 90 3, 130 7 S 196 12, 218 4" />
    </svg>
  )
}
