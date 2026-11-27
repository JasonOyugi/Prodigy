import type { ShopItem } from "../types"
import photoMap from "./hospital-photo-map.json" with { type: "json" }

function productPhotoGallery(key: string, name: string) {
  const views = (photoMap as Record<string, number[]>)[key] ?? [0]
  return views.map((_, index) => ({
    url: `/products/hospital/${key}${index === 0 ? "" : `-${index}`}.jpg`,
    title: index === 0 ? name : `${name} - label view ${index}`,
  }))
}

interface PriceList {
  title: string
  currency: string
  notice: string
  products: { name: string; price: number; category: string; composition: string; usage: string }[]
}

const productMatches = [
  { prefix: "CIDESAFE", names: ["CideSafe OPA"], image: "cidesafe-opa" },
  { prefix: "SAFEGLUT", names: ["SAFEGLUT & SAFEGLUT READY TO USE"], image: "safeglut" },
  { prefix: "CITROSAFE", names: ["CITRIC ACID DISINFECTANT", "CITRIC ACID BASED DISINFECTANTS WITH CORROSION INHIBITOR"], image: "citrosafe" },
  { prefix: "DIALYCLEAN", names: ["DialyClean", "COLD STERILIZATION OF HEMODIALYSIS MACHINES WITH CHLORINE"], image: "dialyclean" },
  { prefix: "PURILSAFE", names: ["PURILSAFE - PERACETIC ACID BASED", "STABILIZED PERACETIC ACID FOR COLD STERILIZATION"], image: "purilsafe" },
  { prefix: "BENZASAFE", names: ["BENZASAFE 1L"], image: "benzasafe-1l" },
  { prefix: "NEUTRASURF", names: ["NeutraSurf", "NEUTRASURF"], image: "neutrasurf" },
  { prefix: "NICU-SHIELD", names: ["NICU-Shield", "NICU-SHIELD 1L"], image: "nicu-shield" },
  { prefix: "RAPIDSAFE", names: ["RAPIDSAFE RTU 500ML"], image: "rapidsafe-rtu-500ml" },
  { prefix: "SANIFOAM", names: ["SANIFOAM RTU 1L"], image: "sanifoam" },
  { prefix: "STERISURF", names: ["STERISURF", "STERISURF 1L"], image: "sterisurf" },
  { prefix: "DERMASAFE", names: ["DERMASAFE"], image: "dermasafe" },
  { prefix: "DERMASEPT", names: [], image: "dermasept" },
  { prefix: "HIBISAFE", names: ["HIBISAFE"], image: "hibisafe" },
  { prefix: "HEXASAFE", names: ["HEXASAFE 5L"], image: "hexasafe" },
  { prefix: "METHYLSAFE", names: ["METHYLSAFE"], image: "methylsafe" },
  { prefix: "POVISAFE", names: ["POVISAFE"], image: "povisafe" },
  { prefix: "SAFECET", names: ["SAFECET 15%"], image: "safecet-15" },
  { prefix: "SAFE EXCEL", names: ["SAFE EXCEL D 1L"], image: "safe-excel-d" },
  { prefix: "SAFEZYME", names: ["SAFEZYME 4"], image: "safezyme-4" },
  { prefix: "SURGISAFE", names: ["SURGISAFE"], image: "surgisafe" },
  { prefix: "XYLENSAFE", names: ["XYLENSAFE"], image: "xylensafe" },
  { prefix: "CLINISWIPES", names: ["CLINISWIPES HIGH-LEVEL DISINFECTANT WIPES"], image: "cliniswipes" },
  { prefix: "SANISWIPES", names: ["SANISWIPES DISINFECTANT WIPES"], image: "saniswipes" },
  { prefix: "STERIDERM", names: ["STERIDERM ANTISEPTIC WIPES 80'S"], image: "steriderm" },
  { prefix: "SAFEOX", names: ["SAFEOX SLUICE & BIOFILM CLEANER 5L"], image: "safeox" },
  { prefix: "SANISURF PRO", names: ["SANISURF PRO 5L"], image: "sanisurf-pro" },
  { prefix: "SANISURF HLD", names: ["SANISURF HLD 5L"], image: "sanisurf-hld" },
  { prefix: "SAFECHLORITE", names: ["SAFECHLORITE", "SAFECHLORITE TABLETS 200'S"], image: "safechlorite" },
]

export function buildHospitalCatalog(inventory: ShopItem[], priceList: PriceList): ShopItem[] {
  const usedSlugs = new Set<string>()
  const replacedNames = new Set(productMatches.flatMap((match) => match.names))
  const pricedItems = priceList.products.map((product): ShopItem => {
    const match = productMatches.find((candidate) => product.name.startsWith(candidate.prefix))
    if (!match) throw new Error(`Missing hospital product mapping: ${product.name}`)
    const originals = inventory.filter((item) => match.names.includes(item.name))
    const original = originals[0]
    const productSlug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")
    const slug = original && !usedSlugs.has(original.slug) ? original.slug : productSlug
    usedSlugs.add(slug)
    const imageKey = product.name.startsWith("CITROSAFE")
      ? product.name.includes("21%") ? "citrosafe-21" : "citrosafe-50"
      : product.name.startsWith("PURILSAFE")
        ? product.name.includes("PAA-HD") ? "purilsafe-paa-hd" : "purilsafe-paa"
        : match.image
    const image = `/products/hospital/${imageKey}.jpg`
    const pack = product.name.match(/\b(\d+(?:ML|L))$/)?.[1]
    const photoNote = /^(DERMASEPT|BENZASAFE)/.test(product.name)
      ? `Product photograph pending. No matching ${match.prefix} image was verified in the supplied album or existing catalog.`
      : "Product photograph is representative. The product name and listed pack size define the quoted item; packaging may vary."
    return {
      ...original,
      id: original && slug === original.slug ? original.id : `hospital-${productSlug}`,
      slug,
      name: product.name,
      shop: "hospital-services",
      kind: "product",
      domain: "hospital",
      unitLabel: pack ? `per ${pack} pack` : product.name.includes("80 WIPES") ? "per 80-wipe pack" : "per pack",
      currency: priceList.currency,
      price: product.price,
      stockStatus: "quote",
      description: product.usage,
      image,
      imageGallery: productPhotoGallery(imageKey, product.name),
      tags: [...new Set([product.category, ...originals.flatMap((item) => item.tags)])].filter((tag) => tag !== "quote-request"),
      variants: undefined,
      highlights: [product.composition, product.usage],
      detailSections: [
        { title: "Composition", items: [product.composition] },
        { title: "Usage", items: [product.usage] },
        { title: "Price reference", items: [priceList.title, priceList.notice, "Contact for availability."] },
        { title: "Product photograph", items: [photoNote] },
      ],
    }
  })
  const additionalPhotos: Record<string, string> = {
    "DIALYSAFE - PART A & PART B": "dialysafe",
    "DIALYSOL PART A POWDER 10L MIX": "dialysol-a",
    "DIALYSOL PART B POWDER 5L MIX": "dialysol-b",
    "DETERGESAFE": "detergesafe",
  }
  const otherItems = inventory.filter((item) => !replacedNames.has(item.name)).map((item) => {
    const key = additionalPhotos[item.name]
    if (!key) return item
    const imageGallery = productPhotoGallery(key, item.name)
    return { ...item, image: imageGallery[0].url, imageGallery }
  })
  return [...pricedItems, ...otherItems]
}

export function resolveHospitalProductSlug(slug: string, originalInventory: ShopItem[], catalog: ShopItem[]): string | undefined {
  if (catalog.some((item) => item.slug === slug)) return slug
  const original = originalInventory.find((item) => item.slug === slug)
  const match = original && productMatches.find((candidate) => candidate.names.includes(original.name))
  return match && catalog.find((item) => item.name.startsWith(match.prefix))?.slug
}