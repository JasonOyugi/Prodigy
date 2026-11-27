"use client"

import { Link, useParams } from "react-router-dom"
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Phone, Stethoscope } from "lucide-react"
import NotFound from "@/app/errors/not-found/page"
import { CONTACT } from "@/lib/contact"
import { articles, getArticle, type Article, type ArticleSection } from "./articles"
import { ContentShell } from "./content-shell"

function SectionBlock({ section }: { section: ArticleSection }) {
  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{section.heading}</h2>
      {section.paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 40)} className="text-lg leading-8 text-slate-200/90">
          {paragraph}
        </p>
      ))}
      {section.list ? (
        <ul className="space-y-3">
          {section.list.map((item) => (
            <li key={item} className="flex gap-3 text-lg leading-8 text-slate-200/90">
              <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}

function WideImage({ image }: { image: NonNullable<ArticleSection["image"]> }) {
  return (
    <figure className="-mx-4 sm:mx-0 lg:-mx-28">
      <div className="overflow-hidden sm:rounded-2xl">
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          decoding="async"
          className="aspect-[16/9] w-full object-cover transition-transform duration-[1.5s] hover:scale-[1.03]"
          style={{ objectPosition: image.position }}
        />
      </div>
      {image.caption ? (
        <figcaption className="mt-3 px-4 text-sm text-muted-foreground sm:px-0">{image.caption}</figcaption>
      ) : null}
    </figure>
  )
}

function MoreArticles({ current }: { current: Article }) {
  const others = articles.filter((article) => article.slug !== current.slug)
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="text-2xl font-bold tracking-tight">Keep reading</h2>
        <Link to="/health-library" className="text-sm font-semibold text-primary hover:underline">
          All articles
        </Link>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {others.map((article) => (
          <Link
            key={article.slug}
            to={`/health-library/${article.slug}`}
            className="group relative flex min-h-72 flex-col justify-end overflow-hidden rounded-2xl p-5 text-white"
          >
            <img
              src={article.hero.src}
              alt=""
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ objectPosition: article.hero.position }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">{article.category}</p>
              <h3 className="mt-2 text-lg font-semibold leading-snug">{article.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default function ArticlePage() {
  const { slug = "" } = useParams()
  const article = getArticle(slug)
  if (!article) return <NotFound />

  const [firstSection, ...restSections] = article.sections

  return (
    <ContentShell title={article.title}>
      {/* Full-bleed hero: the image carries the page */}
      <header className="relative isolate flex min-h-[560px] items-end overflow-hidden h-[82vh]">
        <img
          src={article.hero.src}
          alt={article.hero.alt}
          className="article-hero-zoom absolute inset-0 -z-20 size-full object-cover"
          style={{ objectPosition: article.hero.position }}
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/55 to-black/10" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/50 via-transparent to-transparent" />
        <div className="mx-auto w-full max-w-5xl px-4 pb-14 sm:px-6">
          <Link
            to="/health-library"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-sm text-white/90 backdrop-blur transition-colors hover:bg-black/50"
          >
            <ArrowLeft className="h-4 w-4" />
            Health Library
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-sm text-white/85">
            <span className="rounded-full bg-primary px-3 py-1 font-semibold text-primary-foreground">{article.category}</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {article.readMinutes} min read
            </span>
          </div>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
            {article.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">{article.excerpt}</p>
        </div>
      </header>

      <article className="mx-auto max-w-3xl space-y-12 px-4 py-14 sm:px-6">
        <p className="text-xl leading-9 text-slate-100 first-letter:float-left first-letter:mr-3 first-letter:text-7xl first-letter:font-bold first-letter:leading-[0.85] first-letter:text-primary">
          {article.intro}
        </p>

        {firstSection ? <SectionBlock section={firstSection} /> : null}

        {article.pullQuote ? (
          <blockquote className="border-l-4 border-primary py-2 pl-6 text-2xl font-semibold leading-snug tracking-tight text-primary sm:text-3xl">
            {article.pullQuote}
          </blockquote>
        ) : null}

        {firstSection?.image ? <WideImage image={firstSection.image} /> : null}

        {restSections.map((section) => (
          <div key={section.heading} className="space-y-12">
            <SectionBlock section={section} />
            {section.image ? <WideImage image={section.image} /> : null}
          </div>
        ))}

        <div className="rounded-2xl bg-gradient-to-br from-primary/60 via-emerald-500/40 to-cyan-500/40 p-[1.5px]">
          <div className="rounded-[calc(1rem-1.5px)] bg-card p-6 sm:p-8">
            <h2 className="text-xl font-bold">Key takeaways</h2>
            <ul className="mt-5 space-y-3">
              {article.takeaways.map((item) => (
                <li key={item} className="flex gap-3 leading-7">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6 sm:p-8">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <Stethoscope className="h-5 w-5 text-amber-400" />
            When to see a doctor or pharmacist
          </h2>
          <ul className="mt-5 space-y-2.5">
            {article.seeAProfessional.map((item) => (
              <li key={item} className="flex gap-3 leading-7 text-slate-200/90">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-muted/30 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold">Questions about this topic?</p>
            <a href={CONTACT.telHref} className="mt-1 inline-flex items-center gap-2 text-lg font-bold text-primary hover:underline">
              <Phone className="h-4 w-4" />
              {CONTACT.phoneDisplay}
            </a>
          </div>
          {article.shop ? (
            <Link
              to={article.shop.href}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {article.shop.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : null}
        </div>

        <p className="text-sm leading-6 text-muted-foreground">
          This article is general health information and is not a substitute for advice from a doctor or pharmacist
          who knows your medical history.
        </p>
      </article>

      <MoreArticles current={article} />
    </ContentShell>
  )
}
