"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/app/shop/lib/format";
import {
  ArrowLeft,
  ChevronDown,
  Heart,
  Phone,
  PhoneCall,
  Truck,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { FlipContactButton } from "@/components/flip-contact-button";
import { CONTACT, emailLink, whatsappLink } from "@/lib/contact";
import { cn, getAppUrl } from "@/lib/utils";
import ImageCarouselBasic from "./image-carousel-basic";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ContactMenu } from "@/app/shop/components/contact-menu";
import type { ShopItem, ShopItemMapPoint } from "@/app/shop/types";
import { hospitalCategoryBanners } from "@/app/shop/components/shops/hospital-services-shop";

interface ProductPageProps {
  item: ShopItem;
  shopItems: ShopItem[];
  quantity: number;
  onAdd: (itemId: string, variant?: string) => void;
  onDecrement: (itemId: string) => void;
  onFavorite?: (itemId: string) => void;
  onBack: () => void;
  isFavorite?: boolean;
  className?: string;
}

function getRetailerInfo(shop: ShopItem["shop"]) {
  if (shop === "wellness-products") {
    return {
      name: "Prodigy Wellness Pharmacy",
      location: "Nairobi, Kenya",
      since: "2018",
      fulfillment: "Ships in 2-4 business days",
    };
  }

  if (shop === "hospital-services") {
    return {
      name: "Prodigy Hospital Care Supplies",
      location: "Nairobi, Kenya",
      since: "2016",
      fulfillment: "Appointments confirmed within 24 hours",
    };
  }

  return {
    name: "GluCare Clinic",
    location: "Nairobi, Kenya",
    since: "2019",
    fulfillment: "Onboarding scheduled within 48 hours",
  };
}

function getSeedlingVariantVisual(variantId?: string) {
  if (variantId === "small") {
    return {
      hover: "hover:border-emerald-400 hover:shadow-[0_0_0_2px_rgba(61, 204, 196,0.12)] hover:bg-emerald-50/35",
      selected: "border-emerald-500 bg-emerald-50 text-emerald-950",
      priceCard: "border-emerald-400/55 bg-emerald-100/95",
      priceText: "text-emerald-950",
    };
  }
  if (variantId === "medium") {
    return {
      hover: "hover:border-emerald-600 hover:shadow-[0_0_0_2px_rgba(23, 179, 172,0.18)] hover:bg-emerald-100/40",
      selected: "border-emerald-700 bg-emerald-200 text-emerald-950",
      priceCard: "border-emerald-600/60 bg-emerald-200/95",
      priceText: "text-emerald-950",
    };
  }
  if (variantId === "large") {
    return {
      hover: "hover:border-emerald-800 hover:shadow-[0_0_0_2px_rgba(12, 118, 114,0.22)] hover:bg-emerald-200/45",
      selected: "border-emerald-900 bg-emerald-700 text-white",
      priceCard: "border-emerald-800/70 bg-emerald-700/95",
      priceText: "text-white",
    };
  }
  return {
    hover: "hover:border-emerald-500 hover:shadow-[0_0_0_2px_rgba(61, 204, 196,0.12)] hover:bg-emerald-50/35",
    selected: "border-emerald-600 bg-emerald-100 text-emerald-950",
    priceCard: "border-emerald-400/55 bg-emerald-100/95",
    priceText: "text-emerald-950",
  };
}

const hospitalCategoryTeasers = hospitalCategoryBanners;

function pickHospitalCategoryTeasers(itemId: string) {
  const hash = Array.from(itemId).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const firstIndex = hash % hospitalCategoryTeasers.length;
  const secondIndex = (firstIndex + 2 + (hash % 3)) % hospitalCategoryTeasers.length;

  return [
    hospitalCategoryTeasers[firstIndex],
    hospitalCategoryTeasers[secondIndex === firstIndex ? (secondIndex + 1) % hospitalCategoryTeasers.length : secondIndex],
  ];
}

function SiteMapPanel({
  item,
  selectedPoint,
  onSelectPoint,
}: {
  item: ShopItem;
  selectedPoint: ShopItemMapPoint;
  onSelectPoint: (point: ShopItemMapPoint) => void;
}) {
  if (!item.mapPoints || item.mapPoints.length === 0) return null;

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.9fr)]">
      <Card className="border-border bg-card">
        <CardHeader className="space-y-2">
          <CardTitle className="text-xl">{item.mapTitle ?? "Available site details"}</CardTitle>
          <p className="text-sm text-muted-foreground">
            {item.mapDescription ?? "Select a site to inspect the active location details."}
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {item.mapPoints.map((point) => (
              <button
                key={point.id}
                type="button"
                onClick={() => onSelectPoint(point)}
                className={cn(
                  "rounded-xl border px-4 py-3 text-left transition",
                  point.id === selectedPoint.id
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card hover:border-primary/40 hover:bg-primary/5"
                )}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold">{point.name}</span>
                  <Badge variant="outline">{point.label}</Badge>
                </div>
                <div className="mt-1 text-xs text-muted-foreground">{point.summary}</div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-border bg-card">
        <CardHeader className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="secondary">{selectedPoint.category}</Badge>
            <Badge variant="outline">{selectedPoint.label}</Badge>
          </div>
          <CardTitle className="text-xl">{selectedPoint.name}</CardTitle>
          <p className="text-sm text-muted-foreground">{selectedPoint.summary}</p>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="overflow-hidden rounded-xl border border-border">
            <img src={selectedPoint.image} alt={selectedPoint.name} className="h-48 w-full object-cover" />
          </div>

          {selectedPoint.metrics?.length ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {selectedPoint.metrics.map((metric) => (
                <div key={metric.label} className="rounded-xl border border-border bg-primary/5 p-3">
                  <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{metric.label}</div>
                  <div className="mt-1 text-sm font-semibold text-foreground">{metric.value}</div>
                </div>
              ))}
            </div>
          ) : null}

          {selectedPoint.details?.length ? (
            <div className="space-y-3">
              {selectedPoint.details.map((detail) => (
                <div key={detail} className="flex gap-3 rounded-xl border border-border bg-card p-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                  <p className="text-sm text-muted-foreground">{detail}</p>
                </div>
              ))}
            </div>
          ) : null}

        </CardContent>
      </Card>
    </div>
  );
}

function OrderContactPanel({ productName }: { productName: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-primary/35 bg-gradient-to-br from-primary/20 via-primary/8 to-transparent p-5 shadow-[0_0_40px_-12px] shadow-primary/40">
      <div aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/15 blur-2xl" />
      <div className="relative flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
          <PhoneCall className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Order or check availability</p>
          <a href={CONTACT.telHref} className="mt-1 block text-2xl font-bold tracking-tight transition-colors hover:text-primary sm:text-3xl">
            {CONTACT.phoneDisplay}
          </a>
          <a
            href={emailLink(`Product enquiry: ${productName}`)}
            className="mt-0.5 block break-all text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            {CONTACT.email}
          </a>
        </div>
      </div>
      <div className="relative mt-5 grid grid-cols-2 gap-3">
        <FlipContactButton href={CONTACT.telHref} label="Call" icon={Phone} ariaLabel={`Call ${CONTACT.phoneDisplay}`} />
        <FlipContactButton
          href={whatsappLink(`Hello Prodigy Healthcare, I would like to order ${productName}.`)}
          label="WhatsApp"
          icon={FaWhatsapp}
          ariaLabel={`WhatsApp ${CONTACT.phoneDisplay} about ${productName}`}
          external
          backClassName="bg-[#25D366] text-white"
        />
      </div>
    </div>
  );
}

function OtherDealsPanel() {
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h3 className="text-2xl font-semibold">Continue Browsing?</h3>
      </div>
    </div>
  );
}

function HospitalCategoryRecommendations({ item }: { item: ShopItem }) {
  const teasers = React.useMemo(() => pickHospitalCategoryTeasers(item.id), [item.id]);

  return (
    <section className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        {teasers.map((teaser) => (
          <a
            key={teaser.value}
            href={`${getAppUrl(`/shop/hospital-services?category=${encodeURIComponent(teaser.value)}`)}#products-section`}
            className="group relative min-h-48 overflow-hidden rounded-lg p-5 text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
          >
            {teaser.image.endsWith(".mp4") ? (
              <video
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-500 group-hover:scale-105"
                autoPlay
                loop
                muted
                playsInline
                src={teaser.image}
              />
            ) : (
              <img
                src={teaser.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-65 transition duration-500 group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/82 via-sky-900/62 to-black/74" />
            <div className="relative flex min-h-36 flex-col justify-between gap-8">
              <Badge className="w-fit bg-white/16 text-white hover:bg-white/20">Featured</Badge>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">{teaser.label}</h3>
                <p className="text-sm leading-6 text-white/84">{teaser.description}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function ProductPage({
  item,
  onFavorite,
  onBack,
  isFavorite = false,
  className,
}: ProductPageProps) {
  const defaultVariant = item.variants?.[0];
  const [selectedVariant] = React.useState<string>(defaultVariant?.id ?? "");
  const [selectedPointId, setSelectedPointId] = React.useState<string>(item.mapPoints?.[0]?.id ?? "");
  const [highlightsOpen, setHighlightsOpen] = React.useState(true);
  const [detailsOpen, setDetailsOpen] = React.useState(false);

  const activeVariant = item.variants?.find((variant) => variant.id === selectedVariant) ?? defaultVariant;
  const selectedPoint =
    item.mapPoints?.find((point) => point.id === selectedPointId) ?? item.mapPoints?.[0] ?? null;
  const isSeedlingsItem = item.shop === "wellness-products";
  const seedlingVariantVisual = getSeedlingVariantVisual(activeVariant?.id);
  const retailerInfo = React.useMemo(() => getRetailerInfo(item.shop), [item.shop]);

  const activeUnitLabel =
    activeVariant?.unitLabel ??
    (activeVariant?.count ? `per ${activeVariant.count} units` : item.unitLabel);

  const images =
    item.imageGallery && item.imageGallery.length > 0 ? item.imageGallery : [{ url: item.image, title: item.name }];

  return (
    <div className={cn("space-y-6 p-4", className)}>
      <Button variant="ghost" onClick={onBack} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to products
      </Button>

      <div className="mx-auto grid max-w-6xl items-start gap-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(340px,0.85fr)] xl:gap-5">
        <div className="space-y-2 lg:max-w-[560px]">
          <ImageCarouselBasic images={images} showThumbs className="w-full" />
        </div>
        <div className="space-y-5">
          <div className="space-y-3">
            <div className="flex items-start justify-between">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center">
                  {item.featuredLabel ? <Badge className="bg-black text-white">{item.featuredLabel}</Badge> : null}
                  {item.subtitle ? <Badge variant="outline">{item.subtitle}</Badge> : null}
                </div>
                <h1 className="text-3xl font-bold">{item.name}</h1>
              </div>
              <div className="flex gap-2">
                <ContactMenu productName={item.name} variant="outline" />
                {onFavorite ? (
                  <Button variant="outline" size="icon" onClick={() => onFavorite(item.id)}>
                    <Heart className={cn("h-4 w-4", isFavorite ? "fill-red-500 text-red-500" : "")} />
                  </Button>
                ) : null}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={item.stockStatus === "in-stock" ? "default" : "secondary"}>
                {item.stockStatus === "quote" ? item.price > 0 ? "Contact for availability" : "Quote required" : item.stockStatus}
              </Badge>
              {item.tags.includes("featured") ? (
                <Badge variant="secondary" className="bg-primary text-primary-foreground animate-pulse opacity-100">
                  Featured
                </Badge>
              ) : null}
              {item.tags.includes("new") ? (
                <Badge className="bg-emerald-500 text-white hover:bg-emerald-600">New</Badge>
              ) : null}
            </div>

            <p className="text-base text-muted-foreground">{item.description}</p>

            <div
              className={cn(
                "rounded-2xl border p-5 transition-colors duration-300",
                isSeedlingsItem
                  ? cn(seedlingVariantVisual.priceCard, seedlingVariantVisual.priceText)
                  : "border-primary/20 bg-primary/5 text-foreground"
              )}
            >
              <div className="flex items-center gap-2 text-4xl font-bold">
                {item.stockStatus === "quote" && item.price <= 0
                  ? "Contact for a quote"
                  : formatCurrency(activeVariant?.price ?? item.price, item.currency)}
                <span className={cn("ml-2 text-sm font-normal", isSeedlingsItem ? "text-current/80" : "text-muted-foreground")}>{activeUnitLabel}</span>
              </div>
              {activeVariant?.secondaryPrice ? (
                <p className={cn("mt-2 text-sm", isSeedlingsItem ? "text-current/78" : "text-muted-foreground")}>
                  Maintenance {formatCurrency(activeVariant.secondaryPrice, item.currency)}{" "}
                  {activeVariant.secondaryUnitLabel}
                </p>
              ) : null}
              {item.minimumPriceLabel ? <p className={cn("mt-2 text-sm", isSeedlingsItem ? "text-current/78" : "text-muted-foreground")}>{item.minimumPriceLabel}</p> : null}
              {isSeedlingsItem ? (
                <p className={cn("mt-3 text-sm", isSeedlingsItem ? "text-current/80" : "text-muted-foreground")}>
                  <span className="font-medium">*</span> Price excludes delivery, which is agreed when you place your order.
                </p>
              ) : null}
            </div>
          </div>


          <Separator />

          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Truck className="h-4 w-4" />
            <span>{retailerInfo.fulfillment}</span>
          </div>

          <OrderContactPanel productName={item.name} />

          {item.standout || item.highlights?.length ? (
            <Collapsible open={highlightsOpen} onOpenChange={setHighlightsOpen}>
              <div className="theme-primary-border-hover rounded-2xl border border-transparent bg-transparent transition-shadow duration-300 hover:shadow-lg">
                <CollapsibleTrigger className="flex w-full items-center justify-between px-4 py-3 text-left">
                  <div>
                    <h3 className="font-semibold">Why this offer stands out</h3>
                    <p className="text-sm text-muted-foreground">What makes it worth choosing</p>
                  </div>
                  <ChevronDown className={cn("h-4 w-4 transition-transform", highlightsOpen && "rotate-180")} />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="space-y-3 border-t border-border px-4 py-4">
                    {item.standout ? (
                      <p className="border-l-2 border-primary pl-4 text-base leading-7 text-foreground/90">{item.standout}</p>
                    ) : (
                      item.highlights?.map((highlight, index) => (
                        <div key={index} className="flex gap-3 py-1">
                          <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                          <p className="text-sm text-muted-foreground">{highlight}</p>
                        </div>
                      ))
                    )}
                  </div>
                </CollapsibleContent>
              </div>
            </Collapsible>
          ) : null}

          {item.detailSections?.length ? (
            <Collapsible open={detailsOpen} onOpenChange={setDetailsOpen}>
              <div className="theme-primary-border-hover rounded-2xl border border-transparent bg-transparent transition-shadow duration-300 hover:shadow-lg">
                <CollapsibleTrigger className="flex w-full items-center justify-between px-4 py-3 text-left">
                  <div>
                    <h3 className="font-semibold">Product details</h3>
                    <p className="text-sm text-muted-foreground">What it is, key benefits and how to use it</p>
                  </div>
                  <ChevronDown className={cn("h-4 w-4 transition-transform", detailsOpen && "rotate-180")} />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="space-y-5 border-t border-border px-4 py-4">
                    {item.detailSections.map((section) => (
                      <section key={section.title} className="space-y-2">
                        <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">{section.title}</h4>
                        {section.items.length > 1 ? (
                          <ul className="space-y-1.5">
                            {section.items.map((detail, index) => (
                              <li key={index} className="flex gap-3 text-sm leading-6 text-foreground/80">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm leading-6 text-foreground/80">{section.items[0]}</p>
                        )}
                      </section>
                    ))}
                  </div>
                </CollapsibleContent>
              </div>
            </Collapsible>
          ) : null}

          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {selectedPoint ? <SiteMapPanel item={item} selectedPoint={selectedPoint} onSelectPoint={(point) => setSelectedPointId(point.id)} /> : null}


      {item.shop === "hospital-services" ? (
        <div className="space-y-6">
          <OtherDealsPanel />
          <HospitalCategoryRecommendations item={item} />
        </div>
      ) : null}

    </div>
  );
}
