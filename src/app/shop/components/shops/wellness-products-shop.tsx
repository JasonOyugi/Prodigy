"use client"

import { ShopPromoBanner } from "@/components/commerce-ui/shop-promo-banner"
import { SkincareBanner } from "@/components/commerce-ui/skincare-banner"
import { TipOfTheWeek } from "@/components/commerce-ui/tip-of-the-week"
import { BentoTilt } from "@/components/ui/bento-tilt"
import { assetUrl, cn, getAppUrl } from "@/lib/utils"
import { ShopCommonLayout, type ShopCategoryFilter } from "./shop-common"
import type { ShopDefinition, ShopItem } from "@/app/shop/types"

interface WellnessProductsShopProps {
  shop: ShopDefinition
  inventory: ShopItem[]
}

interface WellnessCategoryBanner extends ShopCategoryFilter {
  description: string
  image: string
  /** CSS object-position: keeps the subject in frame on the wide card */
  position?: string
  /** Show the whole photo (zoomed out) over a blurred copy that fills the card */
  zoomOut?: boolean
}

// Merged categories: each card covers the original product tags listed in `matches`,
// so old links such as ?category=acne-pimples still open the right card.
const wellnessCategoryBanners: WellnessCategoryBanner[] = [
  {
    value: "skin-care",
    label: "Skin Care",
    description: "Acne, dark spots, dry skin, scars, sunscreen and vitiligo care.",
    image: "/skin1.jpg",
    matches: ["acne-pimples", "anti-dark-spots", "dry-skin", "scar-removal", "sunscreen", "vitiligo"],
  },
  {
    value: "hair-scalp",
    label: "Hair & Scalp",
    description: "Dandruff shampoos and hair growth treatments.",
    image: "/images/cards/hair-scalp.webp",
    position: "center 38%",
    matches: ["severe-dandruff", "hair-growth-anti-hair-loss"],
  },
  {
    value: "vitamins-supplements",
    label: "Vitamins & Supplements",
    description: "Daily vitamins, minerals, sleep support and more.",
    image: "/images/cards/vitamins.webp",
    position: "center 60%",
    matches: ["supplements", "sleep-relaxation"],
  },
  {
    value: "womens-health",
    label: "Women's Health",
    description: "Pregnancy nutrition and intimate care.",
    image: "/images/cards/womens-health.webp",
    position: "center 82%",
    matches: ["fertility-pregnancy", "intimate-care"],
  },
  {
    value: "kidney-dialysis-diabetes",
    label: "Kidney, Dialysis & Diabetes",
    description: "Renal nutrition and everyday diabetes care.",
    image: "/images/cards/kidney-diabetes.webp",
    position: "center 70%",
    matches: ["kidney-care", "dialysis-care", "diabetes-care"],
  },
  {
    value: "antiseptics-disinfectants",
    label: "Antiseptics & Disinfectants",
    description: "Antiseptics, sanitisers and disinfectants for home use.",
    image: "/images/cards/antiseptics-home.webp",
    position: "center 100%",
  },
].map((category) => ({ ...category, image: assetUrl(category.image) }))

function WellnessCategoryShowcase({
  selectedCategory,
  onSelectCategory,
}: {
  selectedCategory: string
  onSelectCategory: (value: string) => void
}) {
  return (
    <section aria-labelledby="wellness-category-heading" className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <a
          href={`${getAppUrl("/shop/wellness-products")}#products-section`}
          onClick={(event) => {
            event.preventDefault()
            onSelectCategory("all")
          }}
          className="text-sm font-semibold text-emerald-700 transition hover:text-emerald-900"
        >
          View all personal care products
        </a>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {wellnessCategoryBanners.map((category) => {
          const isActive = selectedCategory === category.value

          return (
            <BentoTilt key={category.value} maxTilt={5}>
              <a
                href={`${getAppUrl(`/shop/wellness-products?category=${encodeURIComponent(category.value)}`)}#products-section`}
                onClick={(event) => {
                  event.preventDefault()
                  onSelectCategory(category.value)
                }}
                className={cn(
                  "group relative block min-h-48 overflow-hidden rounded-lg bg-neutral-800 p-5 text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-neutral-400",
                  isActive && "ring-4 ring-neutral-400"
                )}
                aria-current={isActive ? "true" : undefined}
              >
                {category.zoomOut ? (
                  <>
                    <img
                      src={category.image}
                      alt=""
                      aria-hidden
                      className="absolute inset-0 h-full w-full scale-110 object-cover blur-xl"
                    />
                    <img
                      src={category.image}
                      alt=""
                      className="absolute inset-y-0 right-[8%] h-full w-auto object-contain transition duration-500 [mask-image:linear-gradient(to_right,transparent,black_22%,black_78%,transparent)] group-hover:scale-105"
                    />
                  </>
                ) : (
                  <img
                    src={category.image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    style={{ objectPosition: category.position }}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/5" />
                <div className="relative flex min-h-40 flex-col justify-end">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold leading-tight">{category.label}</h3>
                    <p className="text-sm leading-6 text-white/88">{category.description}</p>
                  </div>
                </div>
              </a>
            </BentoTilt>
          )
        })}
      </div>
    </section>
  )
}

// Hand-picked products shown under "Featured Products" (edit to change)
const FEATURED_SLUGS = [
  "nuag-c3-a9-ceramide-hydrating-moisturiser-for-face-and-body-with-vitamin-e-cocoa-butter-200ml",
  "now-foods-vitamin-d-3-high-potency-1-000-iu-180-softgels",
  "salicylic-acid-refreshing-acne-soap",
]

export function WellnessProductsShop({ shop, inventory }: WellnessProductsShopProps) {
  const featuredItems = FEATURED_SLUGS.map((slug) => inventory.find((item) => item.slug === slug)).filter(
    (item): item is ShopItem => Boolean(item)
  )
  const newItems = inventory.filter((item) => item.tags.includes("new"))

  return (
    <ShopCommonLayout
      shop={shop}
      inventory={inventory}
      banner={
        <>
          <ShopPromoBanner
            eyebrow="JUST RESTOCKED"
            title="New Personal Care Products"
            description="Supplements, skincare, and everyday care essentials from Prodigy Healthcare, now available."
          />
          <SkincareBanner />
          <div className="mt-6">
            <TipOfTheWeek />
          </div>
        </>
      }
      categoryFilters={wellnessCategoryBanners.map(({ value, label, matches }) => ({ value, label, matches }))}
      categoryShowcase={(props) => <WellnessCategoryShowcase {...props} />}
      featuredItems={featuredItems}
      featuredTitle="Featured Products"
      featuredSubtitle="Handpicked personal care essentials for everyday health"
      featuredTheme="wellness-products"
      featuredSectionClassName="rounded-xl"
      newItems={newItems}
      newTitle="New Arrivals"
      newSubtitle="Latest additions to the personal care store"
      newTheme="wellness-products"
      newSectionClassName="rounded-xl"
      showNewArrivals={true}
    />
  )
}
