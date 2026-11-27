"use client"

import { useEffect, type ReactNode } from "react"
import { Link } from "react-router-dom"
import { Logo } from "@/components/logo"
import { LandingFooter } from "@/app/landing/components/footer"

const navItems = [
  { label: "Health Library", to: "/health-library" },
  { label: "Personal Care", to: "/shop/wellness-products" },
  { label: "Hospital Care", to: "/shop/hospital-services" },
  { label: "Contact", to: "/landing#contact" },
]

/** Minimal header + site footer for standalone content pages (library, articles, privacy). */
export function ContentShell({ title, children }: { title: string; children: ReactNode }) {
  useEffect(() => {
    document.title = `${title} | Prodigy Healthcare`
    window.scrollTo({ top: 0 })
  }, [title])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/landing" aria-label="Prodigy Healthcare home">
            <Logo variant="wordmark" size={34} />
          </Link>
          <nav className="flex items-center gap-1 overflow-x-auto text-sm font-medium">
            {navItems.map((item) =>
              item.to.includes("#") ? (
                <a key={item.to} href={item.to} className="whitespace-nowrap rounded-md px-2.5 py-2 text-muted-foreground transition-colors hover:text-primary sm:px-3">
                  {item.label}
                </a>
              ) : (
                <Link key={item.to} to={item.to} className="whitespace-nowrap rounded-md px-2.5 py-2 text-muted-foreground transition-colors hover:text-primary sm:px-3 max-sm:[&:nth-child(n+2)]:hidden">
                  {item.label}
                </Link>
              )
            )}
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <LandingFooter />
    </div>
  )
}
