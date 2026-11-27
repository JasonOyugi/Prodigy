"use client"

import { Link } from "react-router-dom"
import { ArrowRight, Clock } from "lucide-react"
import { articles, type Article } from "./articles"
import { ContentShell } from "./content-shell"

function ArticleTile({ article, featured = false }: { article: Article; featured?: boolean }) {
  return (
    <Link
      to={`/health-library/${article.slug}`}
      className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-3xl p-6 text-white sm:p-8 ${
        featured ? "min-h-[460px] md:col-span-3 lg:min-h-[540px]" : "min-h-[380px]"
      }`}
    >
      <img
        src={article.hero.src}
        alt=""
        loading={featured ? "eager" : "lazy"}
        className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 group-hover:scale-105"
        style={{ objectPosition: article.hero.position }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/40 to-black/5" />
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 text-sm text-white/80">
          <span className="font-semibold uppercase tracking-[0.2em] text-emerald-300">{article.category}</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {article.readMinutes} min
          </span>
        </div>
        <h2 className={`mt-3 font-bold leading-tight tracking-tight ${featured ? "text-3xl sm:text-5xl" : "text-2xl"}`}>
          {article.title}
        </h2>
        <p className="mt-3 leading-7 text-white/80">{article.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-semibold text-emerald-300">
          Read article
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}

export default function LibraryPage() {
  const [featured, ...rest] = articles

  return (
    <ContentShell title="Health Library">
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">Health Library</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          Practical guidance for everyday health
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
          Clear, practical articles on nutrition and skin care from Prodigy Healthcare.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featured ? <ArticleTile article={featured} featured /> : null}
          {rest.map((article) => (
            <ArticleTile key={article.slug} article={article} />
          ))}
        </div>
      </section>
    </ContentShell>
  )
}
