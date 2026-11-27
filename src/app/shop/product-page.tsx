"use client"

import { useParams, Navigate } from "react-router-dom"
import { BaseLayout } from "@/components/layouts/base-layout"
import { ProductPage } from "@/components/commerce-ui/product-page"
import { shopInventoryMap } from "./config/shops"
import originalHospitalInventory from "./data/hospital-services.json"
import { resolveHospitalProductSlug } from "./data/hospital-catalog"
import type { ShopItem } from "./types"
import { useShopStore } from "@/stores/shop-store"

export default function ShopProductPage() {
  const { shopSlug, productSlug } = useParams()
  const {
    cart,
    addItem,
    decrementItem,
  } = useShopStore()
  if (!shopSlug || !productSlug) {
    return <Navigate to="/shop" replace />
  }

  if (!shopSlug || !productSlug) {
    return <Navigate to="/shop" replace />
  }

  const inventory = shopInventoryMap[shopSlug as keyof typeof shopInventoryMap]
  if (!inventory) {
    return <Navigate to="/errors/not-found" replace />
  }

  const resolvedSlug = shopSlug === "hospital-services"
    ? resolveHospitalProductSlug(productSlug, originalHospitalInventory as ShopItem[], inventory)
    : productSlug
  if (resolvedSlug && resolvedSlug !== productSlug) {
    return <Navigate to={`/shop/${shopSlug}/${resolvedSlug}`} replace />
  }
  const product = inventory.find(item => item.slug === resolvedSlug)
  if (!product) {
    return <Navigate to="/errors/not-found" replace />
  }

  return (
    <BaseLayout>
      <div className="mx-auto">
        <ProductPage
          item={product}
          shopItems={inventory}
          quantity={cart[product.id] || 0}
          onAdd={addItem}
          onDecrement={decrementItem}
          onBack={() => window.history.back()}
        />
      </div>
    </BaseLayout>
  )
}
