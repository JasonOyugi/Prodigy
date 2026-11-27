# Hospital Supplies Catalog

The May 2026 IPC price sheets supplied by the owner are transcribed into
`src/app/shop/data/hospital-price-list.json`: 35 distinct product/pack entries,
priced in Kenyan shillings (`KES`, displayed as `KSh`). Prices are subject to
change without notice. Stock availability is not inferred from a price list.

`hospital-catalog.ts` merges this list with the imported hospital inventory,
consolidates duplicate products, preserves their category memberships, and keeps
unrelated supplies. Legacy product slugs redirect to a canonical priced entry.
Products not covered by the sheets remain contact-for-quote.

## Photos

All 272 images discovered in the owner's public Google Photos album metadata
were visually reviewed, including later images hidden by the virtualized gallery:
https://photos.google.com/share/AF1QipNRCmRTADzJHickhOp7snvHJrSVt-eXiV1oxGRu0KWevGJ4yWFVjAZyOiqkE7L5rQ?key=RC1yb0NrcERKTE50UDkzcTBiMHU2M0I0RjN5NGVR

`src/app/shop/data/hospital-photo-map.json` records label-matched individual
front and alternate views for 29 product sets. Its indices refer to
`.catalog-cache/hospital-album-full/manifest.json`, not the initial viewport order.
`scripts/prepare-hospital-photos.ps1` fits complete individual photographs inside
1000px white squares with consistent margins, preserving caps, handles, and bases.
No group-shot crop is used for these sets. Alternate label views appear in the
product galleries. Existing good photographs are retained for products without
an exact album match.

- CIDESAFE OPA, SAFEGLUT, HEXASAFE: front photos 51, 30, 42.
- CITROSAFE 21 and 50: front photos 8 and 10.
- PURILSAFE PAA-HD and PAA: front photos 40 and 47.
- DERMASAFE, HIBISAFE, METHYLSAFE, SURGISAFE, XYLENSAFE: 118, 36, 69, 71, 93.
- SANIFOAM, NEUTRASURF, NICU-SHIELD, STERISURF: 140, 153, 146, 152.
- STERIDERM, SANISWIPES, CLINISWIPES: 189, 183, 199.
- SAFEOX, SANISURF HLD, SAFE EXCEL D, SAFECHLORITE: 61, 55, 128, 173.
- SANISURF PRO and SAFEZYME: 20 and 157.
- DIALYSAFE A/B, DIALYSOL A, DIALYSOL B, DETERGESAFE: 18/14, 12, 16, 163.
- RAPIDSAFE, SAFECET, POVISAFE, DIALYCLEAN: verified existing catalog photos.
- BENZASAFE and DERMASEPT: explicit photo-pending placeholders. The apparent
  BENZASAFE image in both the album and existing catalog actually reads
  **BenzaSurf**; it is deliberately not substituted without owner confirmation.

Some images show a different pack size or historical label. Product details
identify photographs as representative; the listed name, size, composition and
price are authoritative. SAFEOX has no pack size specified on the price sheet.
SAFECHLORITE lists 2g tablets but no container count on that sheet, so neither
pack quantity is invented from the photograph.

## Validation

Run with Node.js 24 (native TypeScript stripping):

```sh
node scripts/validate-hospital-catalog.mjs
npm run build
```

The focused check covers all 35 prices, unique product identifiers and routes,
all legacy hospital routes, category membership, local photo and gallery existence,
composition details, deterministic output, and preservation of unrelated wound
care and vascular-access supplies.