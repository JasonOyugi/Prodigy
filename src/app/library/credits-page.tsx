"use client"

import { imageCredits } from "./image-credits"
import { ContentShell } from "./content-shell"

export default function CreditsPage() {
  return (
    <ContentShell title="Image credits">
      <section className="mx-auto max-w-5xl px-4 pb-20 pt-28 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">Image credits</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight">Photography on this site</h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-200/90">
          We're grateful to the photographers below, whose work is shared under open licences. Images have been
          resized and cropped for this website.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {imageCredits.map((credit) => (
            <li key={credit.file} className="flex gap-4 rounded-xl border border-border bg-card/60 p-3">
              <img src={credit.file} alt="" loading="lazy" className="h-20 w-28 shrink-0 rounded-lg object-cover" />
              <div className="min-w-0 text-sm leading-6">
                <a href={credit.source} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-primary hover:underline">
                  {credit.title}
                </a>
                <p className="text-muted-foreground">by {credit.author}</p>
                <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground underline underline-offset-2 hover:text-primary">
                  {credit.license}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </ContentShell>
  )
}
