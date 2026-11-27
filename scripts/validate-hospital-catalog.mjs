import assert from "node:assert/strict"
import { readFileSync, existsSync } from "node:fs"
import { buildHospitalCatalog, resolveHospitalProductSlug } from "../src/app/shop/data/hospital-catalog.ts"

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"))
const inventory = readJson("../src/app/shop/data/hospital-services.json")
const priceList = readJson("../src/app/shop/data/hospital-price-list.json")
const catalog = buildHospitalCatalog(inventory, priceList)
assert.equal(priceList.products.length, 35)
assert.equal(new Set(catalog.map((item) => item.id)).size, catalog.length)
assert.equal(new Set(catalog.map((item) => item.slug)).size, catalog.length)
for (const expected of priceList.products) {
  const matches = catalog.filter((item) => item.name === expected.name)
  assert.equal(matches.length, 1, expected.name)
  const item = matches[0]
  assert.equal(item.price, expected.price, item.name)
  assert.equal(item.currency, "KES", item.name)
  assert.ok(item.tags.includes(expected.category), item.name)
  assert.ok(!item.tags.includes("quote-request"), item.name)
  assert.ok(item.detailSections.some((section) => section.items.includes(expected.composition)), item.name)
  assert.ok(existsSync(new URL(`../public${item.image}`, import.meta.url)), `Missing photo: ${item.name}`)
  for (const photo of item.imageGallery ?? []) {
    assert.ok(existsSync(new URL(`../public${photo.url}`, import.meta.url)), `Missing gallery view: ${photo.title}`)
  }
}
for (const untouched of inventory.filter((item) => item.tags.some((tag) => ["wound-care", "vascular-access-icu"].includes(tag)))) {
  assert.ok(catalog.includes(untouched), `Unrelated supply changed: ${untouched.name}`)
}
assert.deepEqual(buildHospitalCatalog(inventory, priceList), catalog)
for (const original of inventory) {
  const resolved = resolveHospitalProductSlug(original.slug, inventory, catalog)
  assert.ok(catalog.some((item) => item.slug === resolved), `Broken legacy route: ${original.slug}`)
}
assert.equal(resolveHospitalProductSlug("nonexistent-product", inventory, catalog), undefined)
console.log(`PASS: all 35 listed packs have exact KES prices, unique routes, local photos and composition. ${catalog.length} total hospital products; unrelated supplies preserved.`)