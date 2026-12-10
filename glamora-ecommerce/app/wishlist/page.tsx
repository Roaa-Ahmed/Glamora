"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart, ShoppingCart, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { productName } from "@/lib/products"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store"

export default function WishlistPage() {
  const { t, locale } = useI18n()
  const { wishlistProducts, toggleWishlist, addItem, hydrated } = useStore()

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-foreground mb-8">{t.wishlist.title}</h1>

        {!hydrated ? (
          <div className="h-40" />
        ) : wishlistProducts.length === 0 ? (
          <Card className="bg-card border-border">
            <CardContent className="p-12 text-center space-y-4">
              <Heart className="w-12 h-12 text-muted-foreground mx-auto" />
              <p className="text-lg font-semibold text-foreground">{t.wishlist.empty}</p>
              <p className="text-muted-foreground">{t.wishlist.emptyHint}</p>
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/#featured">{t.cart.emptyCta}</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistProducts.map((product) => {
              const name = productName(product, locale)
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
                      <Button
                        size="icon"
                        variant="secondary"
                        aria-label={t.wishlist.remove}
                        onClick={() => toggleWishlist(product.slug)}
                        className="absolute top-3 end-3"
                      >
                        <Heart className="w-4 h-4 fill-current text-destructive" />
                      </Button>
                    </div>
                    <div className="p-4 space-y-2">
                      <Link href={`/product/${product.slug}`}>
                        <h2 className="font-semibold text-foreground hover:text-primary transition-colors">{name}</h2>
                      </Link>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="font-bold text-primary">${product.price}</p>
                      <Button
                        onClick={() => addItem(product.slug)}
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                        size="sm"
                      >
                        <ShoppingCart className="w-4 h-4 me-2" />
                        {t.wishlist.addToCart}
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
