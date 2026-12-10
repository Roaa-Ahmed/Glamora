"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, ShoppingCart, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { allProducts, categoryLabels, categoryLabelsAr, productBadge, productName, type Category } from "@/lib/products"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store"

const filters: ("all" | Category)[] = ["all", "makeup", "fashion", "electronics"]

export default function ProductsPage() {
  const { locale, t } = useI18n()
  const { addItem, toggleWishlist, isWishlisted } = useStore()
  const [active, setActive] = useState<"all" | Category>("all")
  const [query, setQuery] = useState("")

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    return allProducts.filter((product) => {
      if (active !== "all" && product.category !== active) return false
      if (!term) return true
      return (
        product.name.toLowerCase().includes(term) ||
        (product.nameAr ?? "").toLowerCase().includes(term) ||
        product.slug.includes(term)
      )
    })
  }, [active, query])

  const label = (filter: "all" | Category) =>
    filter === "all"
      ? locale === "ar"
        ? "كل المنتجات"
        : "All products"
      : locale === "ar"
        ? categoryLabelsAr[filter]
        : categoryLabels[filter]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-foreground mb-2">{locale === "ar" ? "كل المنتجات" : "All products"}</h1>
        <p className="text-muted-foreground mb-8">
          {locale === "ar"
            ? `${allProducts.length} منتج في المكياج والأزياء والإلكترونيات.`
            : `${allProducts.length} products across makeup, fashion and electronics.`}
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                className={`text-sm px-4 py-2 rounded-full border transition-colors ${
                  active === filter
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {label(filter)}
              </button>
            ))}
          </div>
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={locale === "ar" ? "ابحثي في المنتجات..." : "Search products..."}
            aria-label={locale === "ar" ? "بحث" : "Search"}
            className="sm:max-w-xs"
          />
        </div>

        {visible.length === 0 ? (
          <Card className="bg-card border-border">
            <CardContent className="p-12 text-center space-y-3">
              <p className="text-lg font-semibold text-foreground">
                {locale === "ar" ? "مفيش نتايج" : "No results"}
              </p>
              <p className="text-muted-foreground">
                {locale === "ar" ? "جربي كلمة تانية أو قسم تاني." : "Try another word or another category."}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visible.map((product) => {
              const name = productName(product, locale)
              const badge = productBadge(product, locale)
              return (
                <Card key={product.slug} className="bg-card border-border group">
                  <CardContent className="p-0">
                    <div className="relative aspect-square">
                      <Link href={`/product/${product.slug}`} className="block relative w-full h-full">
                        <Image
                          src={product.image}
                          alt={name}
                          fill
                          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 22vw"
                          className="object-cover"
                        />
                      </Link>
                      {badge && (
                        <span className="absolute top-3 start-3 text-xs font-semibold px-2 py-1 rounded-full bg-primary text-primary-foreground">
                          {badge}
                        </span>
                      )}
                      <Button
                        size="icon"
                        variant="secondary"
                        aria-label={t.a11y.wishlist}
                        onClick={() => toggleWishlist(product.slug)}
                        className="absolute bottom-3 end-3"
                      >
                        <Heart className={`w-4 h-4 ${isWishlisted(product.slug) ? "fill-current text-destructive" : ""}`} />
                      </Button>
                    </div>
                    <div className="p-4 space-y-2">
                      <Link href={`/product/${product.slug}`}>
                        <h2 className="font-semibold text-foreground hover:text-primary transition-colors">{name}</h2>
                      </Link>
                      {(product.reviews ?? 0) > 0 ? (
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                              }`}
                            />
                          ))}
                          <span className="text-xs text-muted-foreground ms-1">({product.reviews})</span>
                        </div>
                      ) : (
                        <p className="text-xs text-muted-foreground">
                          {locale === "ar" ? "لسه مفيش تقييمات" : "No reviews yet"}
                        </p>
                      )}
                      <div className="flex items-baseline gap-2">
                        <p className="font-bold text-primary">${product.price}</p>
                        {(product.originalPrice ?? 0) > product.price && (
                          <p className="text-xs text-muted-foreground line-through">${product.originalPrice}</p>
                        )}
                      </div>
                      <Button
                        onClick={() => addItem(product.slug)}
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                        size="sm"
                      >
                        <ShoppingCart className="w-4 h-4 me-2" />
                        {t.product.addToCart}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
