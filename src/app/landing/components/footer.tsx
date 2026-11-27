"use client"

import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { Heart } from "lucide-react"
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6"
import { SOCIALS } from "@/lib/contact"
import { landingContainer } from "./landing-shared"

const socialLinks = [
  { name: "TikTok", href: SOCIALS.tiktok, icon: FaTiktok },
  { name: "Facebook", href: SOCIALS.facebook, icon: FaFacebookF },
  { name: "Instagram", href: SOCIALS.instagram, icon: FaInstagram },
].filter((social) => social.href)

export function LandingFooter() {
  return (
    <footer className="section-map-shell section-map-footer relative overflow-hidden border-t bg-background">
      <div aria-hidden className="section-map-bg absolute inset-0" />
      <div aria-hidden className="section-map-tint absolute inset-0" />
      <div className={`${landingContainer} py-16`}>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-4 md:gap-8 lg:grid-cols-2">
          <div className="col-span-2 max-w-2xl sm:col-span-2 md:col-span-4 lg:col-span-2">
            <div className="mb-3 flex items-center space-x-2 max-lg:justify-center sm:mb-4">
              <a href="/landing#hero" className="flex items-center space-x-2 cursor-pointer">
                <Logo variant="wordmark" size={44} />
              </a>
            </div>
            <p className="mb-4 text-xs text-muted-foreground max-lg:flex max-lg:justify-center max-lg:text-center sm:mb-6 sm:text-sm">
              Personal care products and hospital care supplies, together in one place.
            </p>
            <div className="flex space-x-4 max-lg:justify-center">
              {socialLinks.map((social) => (
                <Button key={social.name} variant="ghost" size="icon" asChild>
                  <a
                    href={social.href}
                    aria-label={`Prodigy Healthcare on ${social.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between gap-3 sm:gap-4 lg:flex-row">
          <div className="flex flex-col items-center gap-2 text-xs text-muted-foreground sm:flex-row sm:text-sm">
            <div className="flex items-center gap-1">
              <span>Made with</span>
              <Heart className="h-3 w-3 fill-current text-red-500 sm:h-4 sm:w-4" />
              <span>by</span>
              <a href="/landing#hero" className="cursor-pointer font-semibold text-foreground transition-colors hover:text-primary">
                Prodigy
              </a>
            </div>
            <span className="hidden sm:inline">|</span>
            <span>&copy; {new Date().getFullYear()} Prodigy Healthcare Limited. All rights reserved.</span>
          </div>
          <div className="mt-3 flex items-center space-x-3 text-xs text-muted-foreground sm:mt-0 sm:space-x-4 sm:text-sm md:mt-0">
            <a href="/privacy" className="transition-colors hover:text-foreground">
              Privacy Policy
            </a>
            <a href="/credits" className="transition-colors hover:text-foreground">
              Image credits
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
