"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { productName } from "@/lib/products"
import { useI18n } from "@/lib/i18n"
import { useStore, FREE_SHIPPING_THRESHOLD } from "@/lib/store"

export default function CartPage() {
  const { t, locale } = useI18n()
  const { lines, subtotal, itemCount, setQuantity, removeItem, clearCart, hydrated } = useStore()

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 6
  const total = Math.round((subtotal + shipping) * 100) / 100
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-10">
        <div className="flex items-center justify-between gap-4 mb-8">
          <h1 className="text-3xl font-bold text-foreground">{t.cart.title}</h1>
          {hydrated && itemCount > 0 && (
            <Button variant="ghost" size="sm" onClick={clearCart} className="text-muted-foreground">
              <Trash2 className="w-4 h-4 me-2" />
              {t.cart.clear}
            </Button>
          )}
        </div>

        {!hydrated ? (
          <div className="h-40" />
        ) : lines.length === 0 ? (
          <Card className="bg-card border-border">
            <CardContent className="p-12 text-center space-y-4">
              <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto" />
              <p className="text-lg font-semibold text-foreground">{t.cart.empty}</p>
              <p className="text-muted-foreground">{t.cart.emptyHint}</p>
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/#featured">{t.cart.emptyCta}</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
            <div className="space-y-4">
              {lines.map((line) => (
                <Card key={line.slug} className="bg-card border-border">
                  <CardContent className="p-4 flex gap-4 items-center">
                    <Link
                      href={`/product/${line.product.slug}`}
                      className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden bg-muted shrink-0"
                    >
                      <Image
                        src={line.product.image}
                        alt={productName(line.product, locale)}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 space-y-2">
                      <Link href={`/product/${line.product.slug}`}>
                        <h2 className="font-semibold text-foreground truncate hover:text-primary transition-colors">
                          {productName(line.product, locale)}
                        </h2>
                      </Link>
                      <p className="text-sm text-muted-foreground">${line.product.price}</p>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center border border-border rounded-lg">
                          <Button
                            variant="ghost"
                            size="sm"
                            aria-label={t.a11y.decreaseQuantity}
                            onClick={() => setQuantity(line.slug, line.quantity - 1)}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="px-3 text-sm font-semibold">{line.quantity}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            aria-label={t.a11y.increaseQuantity}
                            onClick={() => setQuantity(line.slug, line.quantity + 1)}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(line.slug)}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4 me-1" />
                          {t.cart.remove}
                        </Button>
                      </div>
                    </div>

                    <div className="text-end font-bold text-foreground">${line.lineTotal.toFixed(2)}</div>
                  </CardContent>
                </Card>
              ))}

              <Button asChild variant="outline">
                <Link href="/#featured">
                  <ArrowLeft className="w-4 h-4 me-2" />
                  {t.cart.continue}
                </Link>
              </Button>
            </div>

            <Card className="bg-card border-border lg:sticky lg:top-32">
              <CardContent className="p-6 space-y-4">
                <h2 className="text-lg font-semibold text-foreground">{t.cart.summary}</h2>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t.cart.subtotal}</span>
                    <span className="font-medium">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t.cart.shipping}</span>
                    <span className="font-medium">{shipping === 0 ? t.cart.free : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between text-base">
                    <span className="font-semibold">{t.cart.total}</span>
                    <span className="font-bold text-primary">${total.toFixed(2)}</span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground">
                  {remaining > 0
                    ? t.cart.freeShippingHint.replace("{amount}", `$${remaining.toFixed(2)}`)
                    : t.cart.freeShippingReached}
                </p>

                <Button asChild size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link href="/checkout">{t.cart.checkout}</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
