import { lazy } from 'react'
import { Navigate } from 'react-router-dom'
import Landing from '@/app/landing/page'

const ShopIndex = lazy(() => import("@/app/shop/page"))
const ShopPage = lazy(() => import("@/app/shop/shop-page"))
const ShopProductPage = lazy(() => import("@/app/shop/product-page"))
const NotFound = lazy(() => import('@/app/errors/not-found/page'))
const LibraryPage = lazy(() => import("@/app/library/library-page"))
const ArticlePage = lazy(() => import("@/app/library/article-page"))
const PrivacyPage = lazy(() => import("@/app/library/privacy-page"))
const CreditsPage = lazy(() => import("@/app/library/credits-page"))

export interface RouteConfig {
  path: string
  element: React.ReactNode
  children?: RouteConfig[]
}

export const routes: RouteConfig[] = [
  {
    path: "/",
    element: <Navigate to="landing" replace />
  },
  {
    path: "/landing",
    element: <Landing />
  },
  {
    path: "/shop",
    element: <ShopIndex />
  },
  {
    path: "/shop/:shopSlug",
    element: <ShopPage />
  },
  {
    path: "/shop/:shopSlug/:productSlug",
    element: <ShopProductPage />
  },
  {
    path: "/health-library",
    element: <LibraryPage />
  },
  {
    path: "/health-library/:slug",
    element: <ArticlePage />
  },
  {
    path: "/privacy",
    element: <PrivacyPage />
  },
  {
    path: "/credits",
    element: <CreditsPage />
  },
  {
    path: "/errors/not-found",
    element: <NotFound />
  },
  {
    path: "*",
    element: <NotFound />
  }
]
