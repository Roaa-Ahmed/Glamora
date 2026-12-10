"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, CreditCard, Banknote, ShieldCheck, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { productName } from "@/lib/products"
import { useI18n } from "@/lib/i18n"
import { useStore, EXPRESS_SHIPPING, FREE_SHIPPING_THRESHOLD, type OrderCustomer } from "@/lib/store"

type ShippingMethod = "standard" | "express"
type PaymentMethod = "card" | "cod"

const emptyCustomer: OrderCustomer = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  postalCode: "",
  country: "",
  notes: "",
}

export default function CheckoutPage() {
  const router = useRouter()
  const { t, locale } = useI18n()
  const { lines, subtotal, placeOrder, hydrated, itemCount } = useStore()

  const [customer, setCustomer] = useState<OrderCustomer>(emptyCustomer)
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>("standard")
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card")
  const [card, setCard] = useState({ name: "", number: "", expiry: "", cvc: "" })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  const standardCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 6
  const shipping = shippingMethod === "express" ? EXPRESS_SHIPPING : standardCost
  const total = Math.round((subtotal + shipping) * 100) / 100

  const update = (key: keyof OrderCustomer, value: string) => {
    setCustomer((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: "" }))
  }

  const validate = () => {
    const next: Record<string, string> = {}
    const required: (keyof OrderCustomer)[] = ["fullName", "email", "phone", "address", "city", "country"]
    required.forEach((key) => {
      if (!customer[key].trim()) next[key] = t.checkout.required
    })
    if (customer.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) next.email = t.checkout.invalidEmail
    if (customer.phone && customer.phone.replace(/\D/g, "").length < 7) next.phone = t.checkout.invalidPhone

    if (paymentMethod === "card") {
      if (!card.name.trim()) next.cardName = t.checkout.required
      if (card.number.replace(/\s/g, "").length !== 16) next.cardNumber = t.checkout.invalidCard
      if (!/^\d{2}\/\d{2}$/.test(card.expiry)) next.expiry = t.checkout.required
      if (!/^\d{3,4}$/.test(card.cvc)) next.cvc = t.checkout.required
    }

    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    const order = placeOrder({ customer, shippingMethod, paymentMethod, shipping })
    router.push(`/order/${order.id}`)
  }

  const formatCardNumber = (value: string) =>
    value
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim()

  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 4)
    return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-10">
        <Button asChild variant="ghost" size="sm" className="mb-6 text-muted-foreground">
          <Link href="/cart">
            <ArrowLeft className="w-4 h-4 me-2" />
            {t.checkout.backToCart}
          </Link>
        </Button>

        <h1 className="text-3xl font-bold text-foreground mb-8">{t.checkout.title}</h1>

        {!hydrated ? (
          <div className="h-40" />
        ) : itemCount === 0 ? (
          <Card className="bg-card border-border">
            <CardContent className="p-12 text-center space-y-4">
              <p className="text-lg font-semibold text-foreground">{t.cart.empty}</p>
              <p className="text-muted-foreground">{t.checkout.emptyCart}</p>
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/#featured">{t.cart.emptyCta}</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <form onSubmit={handleSubmit} className="grid lg:grid-cols-[1fr_380px] gap-8 items-start">
            <div className="space-y-6">
              {/* Contact */}
              <Card className="bg-card border-border">
                <CardContent className="p-6 space-y-4">
                  <h2 className="text-lg font-semibold text-foreground">{t.checkout.contact}</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">{t.checkout.fullName}</Label>
                      <Input
                        id="fullName"
                        value={customer.fullName}
                        onChange={(e) => update("fullName", e.target.value)}
                        className={errors.fullName ? "border-destructive" : ""}
                      />
                      {errors.fullName && <p className="text-destructive text-xs">{errors.fullName}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">{t.checkout.email}</Label>
                      <Input
                        id="email"
                        type="email"
                        dir="ltr"
                        value={customer.email}
                        onChange={(e) => update("email", e.target.value)}
                        className={errors.email ? "border-destructive" : ""}
                      />
                      {errors.email && <p className="text-destructive text-xs">{errors.email}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">{t.checkout.phone}</Label>
                      <Input
                        id="phone"
                        dir="ltr"
                        value={customer.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        className={errors.phone ? "border-destructive" : ""}
                      />
                      {errors.phone && <p className="text-destructive text-xs">{errors.phone}</p>}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping address */}
              <Card className="bg-card border-border">
                <CardContent className="p-6 space-y-4">
                  <h2 className="text-lg font-semibold text-foreground">{t.checkout.shippingTitle}</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="address">{t.checkout.address}</Label>
                      <Input
                        id="address"
                        value={customer.address}
                        onChange={(e) => update("address", e.target.value)}
                        className={errors.address ? "border-destructive" : ""}
                      />
                      {errors.address && <p className="text-destructive text-xs">{errors.address}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city">{t.checkout.city}</Label>
                      <Input
                        id="city"
                        value={customer.city}
                        onChange={(e) => update("city", e.target.value)}
                        className={errors.city ? "border-destructive" : ""}
                      />
                      {errors.city && <p className="text-destructive text-xs">{errors.city}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="postalCode">{t.checkout.postalCode}</Label>
                      <Input
                        id="postalCode"
                        dir="ltr"
                        value={customer.postalCode}
                        onChange={(e) => update("postalCode", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="country">{t.checkout.country}</Label>
                      <Input
                        id="country"
                        value={customer.country}
                        onChange={(e) => update("country", e.target.value)}
                        className={errors.country ? "border-destructive" : ""}
                      />
                      {errors.country && <p className="text-destructive text-xs">{errors.country}</p>}
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="notes">{t.checkout.notes}</Label>
                      <Input
                        id="notes"
                        value={customer.notes}
                        onChange={(e) => update("notes", e.target.value)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping method */}
              <Card className="bg-card border-border">
                <CardContent className="p-6 space-y-3">
                  <h2 className="text-lg font-semibold text-foreground">{t.cart.shipping}</h2>
                  {[
                    { id: "standard" as ShippingMethod, label: t.checkout.standard, eta: t.checkout.standardEta, cost: standardCost },
                    { id: "express" as ShippingMethod, label: t.checkout.express, eta: t.checkout.expressEta, cost: EXPRESS_SHIPPING },
                  ].map((option) => (
                    <label
                      key={option.id}
                      className={`flex items-center justify-between gap-4 rounded-lg border p-4 cursor-pointer transition-colors ${
                        shippingMethod === option.id ? "border-primary bg-primary/5" : "border-border"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping"
                          checked={shippingMethod === option.id}
                          onChange={() => setShippingMethod(option.id)}
                          className="accent-primary w-4 h-4"
                        />
                        <span>
                          <span className="block font-medium text-foreground">{option.label}</span>
                          <span className="block text-xs text-muted-foreground">{option.eta}</span>
                        </span>
                      </span>
                      <span className="font-semibold text-foreground">
                        {option.cost === 0 ? t.cart.free : `$${option.cost.toFixed(2)}`}
                      </span>
                    </label>
                  ))}
                </CardContent>
              </Card>

              {/* Payment */}
              <Card className="bg-card border-border">
                <CardContent className="p-6 space-y-4">
                  <h2 className="text-lg font-semibold text-foreground">{t.checkout.payment}</h2>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <label
                      className={`flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-colors ${
                        paymentMethod === "card" ? "border-primary bg-primary/5" : "border-border"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === "card"}
                        onChange={() => setPaymentMethod("card")}
                        className="accent-primary w-4 h-4"
                      />
                      <CreditCard className="w-5 h-5 text-primary" />
                      <span className="font-medium text-foreground">{t.checkout.card}</span>
                    </label>
                    <label
                      className={`flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-colors ${
                        paymentMethod === "cod" ? "border-primary bg-primary/5" : "border-border"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === "cod"}
                        onChange={() => setPaymentMethod("cod")}
                        className="accent-primary w-4 h-4"
                      />
                      <Banknote className="w-5 h-5 text-primary" />
                      <span className="font-medium text-foreground">{t.checkout.cod}</span>
                    </label>
                  </div>

                  {paymentMethod === "card" && (
                    <div className="grid sm:grid-cols-2 gap-4 pt-2">
                      <div className="space-y-2 sm:col-span-2">
                        <Label htmlFor="cardName">{t.checkout.cardName}</Label>
                        <Input
                          id="cardName"
                          value={card.name}
                          onChange={(e) => setCard({ ...card, name: e.target.value })}
                          className={errors.cardName ? "border-destructive" : ""}
                        />
                        {errors.cardName && <p className="text-destructive text-xs">{errors.cardName}</p>}
                      </div>
                      <div className="space-y-2 sm:col-span-2">
                        <Label htmlFor="cardNumber">{t.checkout.cardNumber}</Label>
                        <Input
                          id="cardNumber"
                          dir="ltr"
                          inputMode="numeric"
                          placeholder="4242 4242 4242 4242"
                          value={card.number}
                          onChange={(e) => setCard({ ...card, number: formatCardNumber(e.target.value) })}
                          className={errors.cardNumber ? "border-destructive" : ""}
                        />
                        {errors.cardNumber && <p className="text-destructive text-xs">{errors.cardNumber}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="expiry">{t.checkout.expiry}</Label>
                        <Input
                          id="expiry"
                          dir="ltr"
                          inputMode="numeric"
                          placeholder="12/28"
                          value={card.expiry}
                          onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })}
                          className={errors.expiry ? "border-destructive" : ""}
                        />
                        {errors.expiry && <p className="text-destructive text-xs">{errors.expiry}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvc">{t.checkout.cvc}</Label>
                        <Input
                          id="cvc"
                          dir="ltr"
                          inputMode="numeric"
                          placeholder="123"
                          value={card.cvc}
                          onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                          className={errors.cvc ? "border-destructive" : ""}
                        />
                        {errors.cvc && <p className="text-destructive text-xs">{errors.cvc}</p>}
                      </div>
                    </div>
                  )}

                  <p className="flex items-start gap-2 text-xs text-muted-foreground rounded-lg bg-muted/50 p-3">
                    <Lock className="w-4 h-4 shrink-0 mt-0.5" />
                    {t.checkout.demoNotice}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Summary */}
            <Card className="bg-card border-border lg:sticky lg:top-32">
              <CardContent className="p-6 space-y-4">
                <h2 className="text-lg font-semibold text-foreground">{t.checkout.orderSummary}</h2>

                <div className="space-y-3 max-h-64 overflow-auto pe-1">
                  {lines.map((line) => (
                    <div key={line.slug} className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-md overflow-hidden bg-muted shrink-0">
                        <Image
                          src={line.product.image}
                          alt={productName(line.product, locale)}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{productName(line.product, locale)}</p>
                        <p className="text-xs text-muted-foreground">× {line.quantity}</p>
                      </div>
                      <span className="text-sm font-semibold">${line.lineTotal.toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t.cart.subtotal}</span>
                    <span className="font-medium">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t.cart.shipping}</span>
                    <span className="font-medium">{shipping === 0 ? t.cart.free : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-base border-t border-border pt-3">
                    <span className="font-semibold">{t.cart.total}</span>
                    <span className="font-bold text-primary">${total.toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <ShieldCheck className="w-5 h-5 me-2" />
                  {t.checkout.placeOrder}
                </Button>
              </CardContent>
            </Card>
          </form>
        )}
      </main>
      <Footer />
    </div>
  )
}
