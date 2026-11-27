"use client"

interface LogoProps {
  /** Rendered height in px. Width follows the artwork's aspect ratio. */
  size?: number
  className?: string
  alt?: string
  /**
   * "wordmark": full "Prodigy Healthcare" logo, for headers and footers.
   * "mark": the "P" monogram, for small square slots (avatars, sidebar icons).
   */
  variant?: "wordmark" | "mark"
}

const ASSETS = {
  wordmark: {
    light: "/brand/prodigy-logo.webp",
    dark: "/brand/prodigy-logo-dark.webp",
    aspect: 504 / 180,
  },
  mark: {
    light: "/brand/prodigy-mark.png",
    dark: "/brand/prodigy-mark-dark.png",
    aspect: 1,
  },
} as const

export function Logo({
  size = 24,
  className,
  alt = "Prodigy Healthcare",
  variant = "mark",
}: LogoProps) {
  const asset = ASSETS[variant]
  const width = Math.round(size * asset.aspect)

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${className ?? ""}`}
      style={{ width, height: size }}
      role="img"
      aria-label={alt}
    >
      {/* Light mode */}
      <img
        src={asset.light}
        alt=""
        width={width}
        height={size}
        className="block dark:hidden object-contain"
        draggable={false}
        loading="eager"
      />

      {/* Dark mode */}
      <img
        src={asset.dark}
        alt=""
        width={width}
        height={size}
        className="hidden dark:block object-contain"
        draggable={false}
        loading="eager"
      />
    </span>
  )
}
