"use client"

import { CONTACT } from "@/lib/contact"
import { ContentShell } from "./content-shell"

/**
 * Plain-language privacy notice (Kenya Data Protection Act, 2019).
 * DRAFT: to be reviewed and approved by Prodigy Healthcare before publishing.
 * If analytics or advertising tools (e.g. Google Tag Manager via VITE_GTM_ID) are switched on,
 * update the "Cookies" section first.
 */
const LAST_UPDATED = "26 November 2026"

const sections: { heading: string; body: string[] }[] = [
  {
    heading: "Who we are",
    body: [
      "Prodigy Healthcare Limited is based in Nairobi, Kenya. We supply personal care products and hospital care supplies. This notice explains how we handle personal information you share with us through this website, by phone, on WhatsApp or by email.",
    ],
  },
  {
    heading: "What we collect",
    body: [
      "When you use the contact form, we collect your name, email address and the message you send. When you call, WhatsApp or email us, we receive your phone number or email address and what you tell us, for example the products you want to order and where to deliver them.",
      "We do not ask for health records through this website. Please don't send sensitive medical information through the contact form.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "We use your information to answer your questions and to process and deliver your orders. We don't add you to marketing lists.",
    ],
  },
  {
    heading: "Who we share it with",
    body: [
      "We do not sell your personal information. We share it only where needed to serve you, for example with delivery partners who bring your order, or with the companies that host our website and email. These providers may process data outside Kenya, and we only use providers that protect it appropriately.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "We keep enquiries and order records for as long as needed to serve you and to meet our legal and accounting obligations. We then delete or anonymise them.",
    ],
  },
  {
    heading: "Cookies",
    body: [
      "This website does not use advertising or analytics cookies. Your browser may store small settings, such as display preferences, so the site works properly.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "Under the Kenya Data Protection Act, 2019, you can ask to see the information we hold about you, correct it, have it deleted, object to how we use it, or withdraw your consent at any time. To do any of these, contact us using the details below.",
      "If you're not happy with how we've handled your information, you can complain to the Office of the Data Protection Commissioner (www.odpc.go.ke).",
    ],
  },
]

export default function PrivacyPage() {
  return (
    <ContentShell title="Privacy Policy">
      <section className="mx-auto max-w-3xl px-4 pb-20 pt-28 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">Privacy Policy</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">How we handle your information</h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated {LAST_UPDATED}</p>

        <div className="mt-10 space-y-10">
          {sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl font-bold">{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="leading-7 text-slate-200/90">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <section className="space-y-3 rounded-2xl border border-border bg-muted/30 p-6">
            <h2 className="text-xl font-bold">Contact us</h2>
            <p className="leading-7 text-slate-200/90">
              Email{" "}
              <a href={CONTACT.emailHref} className="font-semibold text-primary hover:underline">
                {CONTACT.email}
              </a>{" "}
              or call{" "}
              <a href={CONTACT.telHref} className="font-semibold text-primary hover:underline">
                {CONTACT.phoneDisplay}
              </a>
              .
            </p>
          </section>
        </div>
      </section>
    </ContentShell>
  )
}
