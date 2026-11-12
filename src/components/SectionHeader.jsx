import RevealLines from './RevealLines.jsx'

// Cyan `0X / NAME` label → giant title ending in a cyan period → muted
// subtext, right-aligned on desktop. Pass `titleId` and use it as the
// section's aria-labelledby.
export default function SectionHeader({ index, label, title, subtext, titleId }) {
  const number = String(index).padStart(2, '0')

  return (
    <header className="grid gap-6 border-b hairline pb-10 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-14">
      <div className="lg:col-span-8">
        <p className="label text-accent">
          {number} / {label}
        </p>
        <RevealLines
          as="h2"
          id={titleId}
          className="title mt-6 text-5xl sm:text-6xl lg:text-8xl"
          lines={[
            <>
              {title}
              <span className="text-accent">.</span>
            </>,
          ]}
        />
      </div>
      {subtext && (
        <p className="max-w-md text-base leading-relaxed text-ink/60 lg:col-span-4 lg:justify-self-end lg:text-right">
          {subtext}
        </p>
      )}
    </header>
  )
}
