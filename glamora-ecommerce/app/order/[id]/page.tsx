"use client"

import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { CheckCircle2, Package, Truck, CreditCard, Banknote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store"
import { getProduct, productName } from "@/lib/products"

export default function OrderPage() {
  const params = useParams<{ id: string }>()
  const { t, locale } = useI18n()
  const { getOrder, hydrated } = useStore()
  const order = hydrated ? getOrder(String(params.id)) : undefined

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12 max-w-3xl">
        {!hydrated ? (
          <div className="h-40" />
        ) : !order ? (
          <Card className="bg-card border-border">
            <CardContent className="p-12 text-center space-y-4">
              <Package className="w-12 h-12 text-muted-foreground mx-auto" />
              <h1 className="text-2xl font-bold text-foreground">{t.order.notFound}</h1>
              <p className="text-muted-foreground">{t.order.notFoundHint}</p>
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/">{t.order.backHome}</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            <div className="text-center space-y-3">
              <CheckCircle2 className="w-14 h-14 text-primary mx-auto" />
              <h1 className="text-3xl font-bold text-foreground">{t.order.confirmed}</h1>
              <p className="text-muted-foreground">
                {t.order.thanks.replace("{name}", order.customer.fullName.split(" ")[0])}
              </p>
            </div>

            <Card className="bg-card border-border">
              <CardContent className="p-6 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">{t.order.number}</p>
                    <p className="font-semibold text-foreground" dir="ltr">
                      {order.id}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">{t.order.date}</p>
                    <p className="font-semibold text-foreground">
                      {new Date(order.createdAt).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-GB", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Truck className="w-4 h-4 text-primary mt-0.5" />
                    <div>
                      <p className="text-muted-foreground">{t.cart.shipping}</p>
                      <p className="font-semibold text-foreground">
                        {order.shippingMethod === "express" ? t.checkout.express : t.checkout.standard}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    {order.paymentMethod === "card" ? (
                      <CreditCard className="w-4 h-4 text-primary mt-0.5" />
                    ) : (
                      <Banknote className="w-4 h-4 text-primary mt-0.5" />
                    )}
                    <div>
                      <p className="text-muted-foreground">{t.order.paymentLabel}</p>
                      <p className="font-semibold text-foreground">
                        {order.paymentMethod === "card" ? t.order.cardLabel : t.order.codLabel}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6 space-y-4">
                <h2 className="font-semibold text-foreground">{t.order.items}</h2>
                <div className="space-y-3">
                  {order.items.map((item) => {
                    const product = getProduct(item.slug)
                    const displayName = product ? productName(product, locale) : item.name
                    return (
                    <div key={item.slug} className="flex items-center gap-3">
                      <div className="relative w-14 h-14 rounded-md overflow-hidden bg-muted shrink-0">
                        <Image src={item.image} alt={displayName} fill sizes="56px" className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link href={`/product/${item.slug}`} className="text-sm font-medium hover:text-primary truncate block">
                          {displayName}
                        </Link>
                        <p className="text-xs text-muted-foreground">× {item.quantity}</p>
                      </div>
                      <span className="text-sm font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                    )
                  })}
                </div>

                <div className="border-t border-border pt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t.cart.subtotal}</span>
                    <span className="font-medium">${order.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t.cart.shipping}</span>
                    <span className="font-medium">
                      {order.shipping === 0 ? t.cart.free : `$${order.shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-base border-t border-border pt-3">
                    <span className="font-semibold">{t.cart.total}</span>
                    <span className="font-bold text-primary">${order.total.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6 space-y-1 text-sm">
                <h2 className="font-semibold text-foreground mb-2">{t.order.shipTo}</h2>
                <p className="text-foreground">{order.customer.fullName}</p>
                <p className="text-muted-foreground">{order.customer.address}</p>
                <p className="text-muted-foreground">
                  {order.customer.city}
                  {order.customer.postalCode ? `, ${order.customer.postalCode}` : ""} · {order.customer.country}
                </p>
                <p className="text-muted-foreground" dir="ltr">
                  {order.customer.phone}
                </p>
                <p className="text-xs text-muted-foreground pt-3">
                  {t.order.emailNote.replace("{email}", order.customer.email)}
                </p>
              </CardContent>
            </Card>

            <div className="text-center">
              <Button asChild variant="outline">
                <Link href="/#featured">{t.cart.continue}</Link>
              </Button>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
