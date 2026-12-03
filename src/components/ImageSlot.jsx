import { profile } from '../data/profile.js'
import Sprig from './art/Sprig.jsx'

// Image with a fixed frame. With `src`, shows the image cropped to the frame
// (object-cover at `position`). Without it, shows a sand placeholder with line
// art and a visible TODO caption, so swapping in a real image never shifts
// the layout. Size/shape come from `className` (e.g. "aspect-[16/10] rounded-card").
export default function ImageSlot({
  src,
  alt,
  todo,
  position = 'center',
  eager = false,
  className = '',
  imgClassName = '',
}) {
  if (src) {
    return (
      <div className={`relative overflow-hidden bg-sand ${className}`}>
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchpriority={eager ? 'high' : undefined}
          decoding="async"
          // Crop focus comes from data, so it is set inline.
          style={{ objectPosition: position }}
          className={`absolute inset-0 size-full object-cover ${imgClassName}`}
        />
      </div>
    )
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-sand p-6 ${className}`}
    >
      <Sprig className="absolute -right-4 -bottom-4 size-32 text-sage/30" />
      <span
        aria-hidden="true"
        className="display absolute inset-0 flex -rotate-12 items-center justify-center text-6xl text-ink/[0.06] select-none"
      >
        {profile.name}
      </span>
      <p className="label relative text-center text-ink/70">{todo}</p>
    </div>
  )
}
