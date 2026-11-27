import type { ComponentType } from "react"
import { cn } from "@/lib/utils"

interface FlipContactButtonProps {
  href: string
  label: string
  icon: ComponentType<{ className?: string }>
  /** Accessible name, e.g. "Call 0733 342 820" */
  ariaLabel: string
  external?: boolean
  className?: string
  /** Colour classes for the flipped (icon) face */
  backClassName?: string
}

/**
 * A button that shows its label, then flips over on hover/focus to reveal its icon.
 */
export function FlipContactButton({
  href,
  label,
  icon: Icon,
  ariaLabel,
  external,
  className,
  backClassName = "bg-primary text-primary-foreground",
}: FlipContactButtonProps) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn("group block h-11 rounded-md perspective-[600px] focus-visible:outline-none", className)}
    >
      <span className="relative block size-full transition-transform duration-500 transform-3d group-hover:rotate-x-180 group-focus-visible:rotate-x-180 motion-reduce:transition-none">
        <span className="absolute inset-0 flex items-center justify-center rounded-md border border-primary/40 bg-background/60 text-sm font-semibold backface-hidden">
          {label}
        </span>
        <span
          className={cn(
            "absolute inset-0 flex items-center justify-center rounded-md rotate-x-180 backface-hidden group-focus-visible:ring-2 group-focus-visible:ring-ring",
            backClassName
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
      </span>
    </a>
  )
}
