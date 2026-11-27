"use client"

import { ShopPromoBanner } from "@/components/commerce-ui/shop-promo-banner"
import { assetUrl, cn, getAppUrl } from "@/lib/utils"
import { ShopCommonLayout, type ShopCategoryFilter } from "./shop-common"
import type { ShopDefinition, ShopItem } from "@/app/shop/types"

interface HospitalServicesShopProps {
  shop: ShopDefinition
  inventory: ShopItem[]
}

interface HospitalCategoryBanner extends ShopCategoryFilter {
  description: string
  image: string
  /** CSS object-position: keeps the subject in frame on the wide card */
  position?: string
}

// Merged categories: each card covers the original product tags listed in `matches`,
// so old links such as ?category=antiseptics still open the right card.
export const hospitalCategoryBanners: HospitalCategoryBanner[] = [
  {
    value: "dialysis",
    label: "Dialysis",
    description: "Dialysis concentrates, machine cleaners and haemodialysis system disinfectants.",
    image: "/images/cat-dialysis.webp",
    matches: ["dialysis-consumables", "hemodialysis-systems-disinfectants"],
  },
  {
    value: "high-level-disinfection",
    label: "High-Level Disinfection & Instrument Care",
    description: "High-level disinfectants and enzymatic pre-cleaners for instruments and endoscopes.",
    image: "/images/cat-high-level-disinfection.webp",
    matches: ["high-level-disinfectants", "instrument-pre-cleaning"],
  },
  {
    value: "surface-disinfection",
    label: "Surface Disinfection & Wipes",
    description: "Ready-to-use sprays, hospital-grade surface cleaners and disinfectant wipes.",
    image: "/images/cat-surface-disinfection.webp",
    matches: [
      "ready-to-use-surface-disinfectants",
      "hospital-surface-disinfectants-cleaners",
      "hospital-disinfectant-and-antiseptic-wipes",
    ],
  },
  {
    value: "antiseptics-hand-hygiene",
    label: "Antiseptics & Hand Hygiene",
    description: "Skin antiseptics, surgical scrubs, hand rubs and clinical soaps.",
    image: "/images/cards/hand-hygiene.webp",
    position: "center 45%",
    matches: ["antiseptics", "liquids-gels-soaps"],
  },
  {
    value: "wound-care",
    label: "Wound Care",
    description: "Post-operative dressings, IV cannula dressings and medical tapes.",
    image: "/images/pin/wound-care.webp",
  },
  {
    value: "vascular-access-icu",
    label: "Vascular Access & ICU",
    description: "Central venous catheter kits, ports, infusion sets and critical-care supplies.",
    image: "/images/cards/icu.webp",
    position: "center 55%",
  },
].map((category) => ({ ...category, image: assetUrl(category.image) }))

function HospitalCategoryShowcase({
  selectedCategory,
  onSelectCategory,
}: {
  selectedCategory: string
  onSelectCategory: (value: string) => void
}) {
  return (
    <section aria-labelledby="hospital-category-heading" className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <a
          href={`${getAppUrl("/shop/hospital-services")}#products-section`}
          onClick={(event) => {
            event.preventDefault()
            onSelectCategory("all")
          }}
          className="text-sm font-semibold text-sky-700 transition hover:text-sky-900"
        >
          View all hospital supplies
        </a>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {hospitalCategoryBanners.map((category) => {
          const isActive = selectedCategory === category.value

          return (
            <a
              key={category.value}
              href={`${getAppUrl(`/shop/hospital-services?category=${encodeURIComponent(category.value)}`)}#products-section`}
              onClick={(event) => {
                event.preventDefault()
                onSelectCategory(category.value)
              }}
              className={cn(
                "group relative min-h-44 overflow-hidden rounded-lg bg-neutral-800 p-5 text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-neutral-400",
                isActive && "ring-4 ring-neutral-400"
              )}
              aria-current={isActive ? "true" : undefined}
            >
              {category.image.endsWith(".mp4") ? (
                <video
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  autoPlay
                  loop
                  muted
                  playsInline
                  src={category.image}
                />
              ) : (
                <img
                  src={category.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  style={{ objectPosition: category.position }}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/5" />
              <div className="relative flex min-h-36 h-full flex-col justify-end">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold leading-tight">{category.label}</h3>
                  <p className="text-sm leading-6 text-white/86">{category.description}</p>
                </div>
              </div>
            </a>
          )
        })}
      </div>
    </section>
  )
}

// Hand-picked products shown under "Featured Supplies" (edit to change)
const FEATURED_SLUGS = [
  "hospital-disinfectant-and-antiseptic-wipes-cliniswipes-high-level-disinfectant-wipes",
  "dermasafe-500ml",
  "high-level-disinfectants-cidesafe-opa",
]

export function HospitalServicesShop({ shop, inventory }: HospitalServicesShopProps) {
  const featuredItems = FEATURED_SLUGS.map((slug) => inventory.find((item) => item.slug === slug)).filter(
    (item): item is ShopItem => Boolean(item)
  )
  const newItems = inventory.filter((item) => item.tags.includes("new"))

  return (
    <ShopCommonLayout
      shop={shop}
      inventory={inventory}
      banner={
        <ShopPromoBanner
          eyebrow="TRUSTED BY HOSPITALS"
          title="Hospital Care Supplies, Delivered Reliably"
          description="Dialysis consumables, high-level disinfectants, vascular access devices, and wound care supplies from Prodigy Healthcare."
          gradientClass="from-sky-100 via-sky-200 to-cyan-100"
          accentClass="text-sky-700"
        />
      }
      categoryFilters={hospitalCategoryBanners.map(({ value, label, matches }) => ({ value, label, matches }))}
      categoryShowcase={(props) => <HospitalCategoryShowcase {...props} />}
      featuredItems={featuredItems}
      featuredTitle="Featured Supplies"
      featuredSubtitle="Popular hospital care consumables and disinfectants"
      featuredTheme="hospital-services"
      featuredSectionClassName="rounded-xl"
      newItems={newItems}
      newTitle="New Arrivals"
      newSubtitle="Latest hospital care supplies now available"
      newTheme="hospital-services"
      newSectionClassName="rounded-xl"
      showNewArrivals={newItems.length > 0}
    />
  )
}
