"use client"

import { Lightbulb } from "lucide-react"

import { BentoTilt } from "@/components/ui/bento-tilt"

type Tip = { title: string; body: string }

/**
 * General wellbeing tips. One is shown per calendar week and the list loops,
 * so the card refreshes itself every Monday. Add or edit tips freely.
 */
const TIPS: Tip[] = [
  {
    title: "Wear sunscreen, even on cloudy days",
    body: "UV rays reach your skin through cloud cover. A broad-spectrum SPF 30 or higher every morning helps prevent dark spots and protects acne marks from darkening. Reapply every two hours when you're outdoors.",
  },
  {
    title: "Moisturise within three minutes of bathing",
    body: "Skin holds the most water just after a bath or shower. Pat dry gently and apply moisturiser straight away to lock that moisture in, especially if you have dry or itchy skin.",
  },
  {
    title: "Hands off your pimples",
    body: "Squeezing or picking pushes bacteria deeper and can leave dark marks or scars that outlast the pimple. Treat spots with a targeted product and let them heal.",
  },
  {
    title: "Patch-test new skincare first",
    body: "Before using a new product on your face, apply a little behind your ear or on your inner arm for 24 to 48 hours. If there's no redness, itching or swelling, it's more likely to suit you.",
  },
  {
    title: "Wash your hands for 20 seconds",
    body: "Soap needs time to work. Lather the backs of your hands, between your fingers and under your nails for about 20 seconds, then rinse and dry with a clean towel.",
  },
  {
    title: "Keep a steady sleep schedule",
    body: "Going to bed and waking at the same time every day, weekends included, helps your body clock. Most adults need seven to nine hours. Dim screens for the last hour before bed.",
  },
  {
    title: "Drink water through the day",
    body: "Don't wait until you're thirsty. Keep a bottle nearby and sip regularly. Pale yellow urine is a simple sign you're drinking enough.",
  },
  {
    title: "More supplements isn't always better",
    body: "Take supplements at the dose on the label. If you take prescription medicine, are pregnant or have a long-term condition, check with a pharmacist or doctor first, because some supplements interact with medicines.",
  },
]

function weekIndex(date: Date) {
  // Weeks since a fixed Monday (1 Jan 2024), so every visitor sees the same tip all week.
  const start = Date.UTC(2024, 0, 1)
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  return Math.floor((today - start) / (7 * 24 * 60 * 60 * 1000))
}

export function TipOfTheWeek() {
  const tip = TIPS[((weekIndex(new Date()) % TIPS.length) + TIPS.length) % TIPS.length]

  return (
    <BentoTilt className="rounded-xl">
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-teal-600 via-emerald-500 to-cyan-500 p-[2px]">
        <div className="relative overflow-hidden rounded-[calc(theme(borderRadius.xl)-2px)] bg-white p-6 dark:bg-gray-900">
          <div aria-hidden className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-emerald-400 opacity-10" />
          <div aria-hidden className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-cyan-500 opacity-10" />

          <div className="relative flex flex-col items-center gap-6 md:flex-row md:items-start">
            <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-lg">
              <Lightbulb className="h-8 w-8" />
            </div>

            <div className="flex-1 text-center md:text-left">
              <div className="mb-2 inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200">
                Tip of the week
              </div>
              <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{tip.title}</h2>
              <p className="max-w-3xl leading-7 text-gray-600 dark:text-gray-300">{tip.body}</p>
            </div>
          </div>
        </div>
      </div>
    </BentoTilt>
  )
}
