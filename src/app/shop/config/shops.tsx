import wellnessProductsInventory from "../data/wellness-products.json"
import hospitalServicesInventory from "../data/hospital-services.json"
import hospitalPriceList from "../data/hospital-price-list.json"
import { buildHospitalCatalog } from "../data/hospital-catalog"
// Original image URL -> local copy. Packshots have their background removed (uniform white);
// infographics, brochures and lifestyle shots are kept as-is. All are served from /public/products.
import productImageMap from "../data/product-image-map.json"
// Marketing statement + cleaned-up product details, keyed by product slug
import productCopy from "../data/product-copy.json"
import type { ShopDefinition, ShopItem, ShopSlug } from "../types"

export const shopDefinitions: Record<ShopSlug, ShopDefinition> = {
  "wellness-products": {
    slug: "wellness-products",
    name: "Personal Care",
    shortName: "Personal Care",
    description: "Supplements, skincare, and weight-management products from Prodigy Healthcare.",
    heroTitle: "Personal care marketplace",
    heroDescription:
      "Shop everyday personal care, supplements, and skincare curated by Prodigy Healthcare.",
    heroBadge: "Personal care commerce",
    metrics: [
      { label: "Categories", value: "Supplements - Skincare - Weight Management" },
      { label: "Fulfilment", value: "Direct to your door" },
    ],
    emptyState: "No personal care products match the current filter.",
  },
  "hospital-services": {
    slug: "hospital-services",
    name: "Hospital Supplies",
    shortName: "Hospital Care",
    description: "Dialysis consumables, disinfectants, vascular access, wound care supplies and many more.",
    heroTitle: "Hospital care marketplace",
    heroDescription:
      "Source dialysis consumables, high-level disinfectants, vascular access devices, and wound care supplies trusted by hospitals and dialysis centers.",
    heroBadge: "Hospital care commerce",
    metrics: [
      { label: "Delivery model", value: "Bulk order / per unit" },
      { label: "Coverage", value: "Dialysis - Disinfectants - Vascular Access - Wound Care" },
    ],
    emptyState: "No hospital care supplies match the current filter.",
  },
}

const imageMap = productImageMap as Record<string, string>
const copyMap = productCopy as Record<string, { standout?: string; details?: ShopItem["detailSections"] }>
const localImage = (url: string) => imageMap[url] ?? url

function withLocalImages(items: ShopItem[]): ShopItem[] {
  return items.map((item) => ({
    ...item,
    standout: copyMap[item.slug]?.standout ?? item.standout,
    detailSections: copyMap[item.slug]?.details?.length ? copyMap[item.slug].details : item.detailSections,
    image: localImage(item.image),
    imageGallery: item.imageGallery?.map((entry) => ({ ...entry, url: localImage(entry.url) })),
  }))
}

export const shopInventoryMap: Record<ShopSlug, ShopItem[]> = {
  "wellness-products": withLocalImages(wellnessProductsInventory as ShopItem[]),
  "hospital-services": withLocalImages(buildHospitalCatalog(hospitalServicesInventory as ShopItem[], hospitalPriceList)),
}

export const shopList = Object.values(shopDefinitions)

export function isValidShopSlug(value: string): value is ShopSlug {
  return value in shopDefinitions
}
