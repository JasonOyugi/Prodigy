/**
 * Single source of truth for Prodigy Healthcare contact details.
 * Update here and every page (contact section, product pages, footer) follows.
 */
export const CONTACT = {
  phoneDisplay: "0733 342 820",
  phoneIntl: "+254 733 342 820",
  telHref: "tel:+254733342820",
  whatsappHref: "https://wa.me/254733342820",
  email: "info@prodigyhealthcare.co.ke",
  emailHref: "mailto:info@prodigyhealthcare.co.ke",
} as const

export function whatsappLink(message?: string) {
  return message ? `${CONTACT.whatsappHref}?text=${encodeURIComponent(message)}` : CONTACT.whatsappHref
}

export function emailLink(subject?: string) {
  return subject ? `${CONTACT.emailHref}?subject=${encodeURIComponent(subject)}` : CONTACT.emailHref
}

/**
 * Social profiles shown in the footer. An entry with an empty href is hidden,
 * so a profile only appears once its real URL is filled in.
 */
export const SOCIALS = {
  tiktok: "https://www.tiktok.com/@prodigy.healthcare",
  facebook: "https://www.facebook.com/prodigyhealthkenya",
  instagram: "https://www.instagram.com/prodigy.healthcare/",
} as const
