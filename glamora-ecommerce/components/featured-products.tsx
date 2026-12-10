"use client"

import Image from "next/image"
import Link from "next/link"
import { Star, ShoppingCart, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { featuredProducts, productName } from "@/lib/products"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store"

export default function FeaturedProducts() {
  const { t, locale } = useI18n()
  const { addItem, toggleWishlist, isWishlisted } = useStore()

  return (
    <section id="featured" className="py-12 sm:py-16 bg-background scroll-mt-24">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-primary font-semibold tracking-wider text-sm mb-2">{t.featured.eyebrow}</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            {t.featured.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 sm:gap-6">
          {featuredProducts.map((product) => {
            const name = productName(product, locale)
            const saved = isWishlisted(product.slug)
            return (
              <Card
                key={product.slug}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-card border-border"
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden aspect-square">
                    <Link href={`/product/${product.slug}`} aria-label={name}>
                      <Image
                        src={product.image}
                        alt={name}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1280px) 45vw, 18vw"
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </Link>
                    {product.discount && (
                      <Badge className="absolute top-3 start-3 bg-primary text-primary-foreground">
                        -{product.discount}
                      </Badge>
                    )}
                    <div className="absolute bottom-3 end-3 flex gap-2">
                      <Button
                        size="icon"
                        variant={saved ? "default" : "secondary"}
                        aria-label={saved ? t.wishlist.remove : t.wishlist.add}
                        onClick={() => toggleWishlist(product.slug)}
                        className={saved ? "bg-destructive hover:bg-destructive/90 text-white" : ""}
                      >
                        <Heart className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
                      </Button>
                      <Button
                        size="icon"
                        aria-label={t.wishlist.addToCart}
                        onClick={() => addItem(product.slug)}
                        className="bg-primary hover:bg-primary/90"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="p-4">
                    <Link href={`/product/${product.slug}`}>
                      <h3 className="font-semibold text-card-foreground mb-2 text-sm text-balance hover:text-primary transition-colors">
                        {name}
                      </h3>
                    </Link>

                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                          }`}
                        />
                      ))}
                      {product.reviews !== undefined && (
                        <span className="text-xs text-muted-foreground ms-1">({product.reviews})</span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-bold text-primary">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
