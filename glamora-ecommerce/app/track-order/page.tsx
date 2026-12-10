"use client"

import { useState } from "react"
import Link from "next/link"
import { Package, Search, Truck, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useI18n } from "@/lib/i18n"
import { useStore, type Order } from "@/lib/store"

const copy = {
  en: {
    title: "Track your order",
    intro: "Enter the order number from your confirmation page. It looks like GLM-2026-1234.",
    placeholder: "GLM-2026-1234",
    button: "Track",
    empty: "Enter an order number to see where it is.",
    notFound: "We could not find that order in this browser. Check the number, or open it from the confirmation page.",
    steps: ["Order placed", "Packed", "Out for delivery", "Delivered"],
    current: "Current status",
    viewOrder: "View order",
    hint: "Orders are stored in this browser, so a number from another device will not be found here.",
  },
  ar: {
    title: "تتبعي طلبك",
    intro: "دخلي رقم الأوردر اللي في صفحة التأكيد. شكله زي GLM-2026-1234.",
    placeholder: "GLM-2026-1234",
    button: "تتبع",
    empty: "دخلي رقم أوردر عشان تشوفي وصل لفين.",
    notFound: "مقدرناش نلاقي الأوردر ده في المتصفح. راجعي الرقم أو افتحيه من صفحة التأكيد.",
    steps: ["تم عمل الأوردر", "اتجهز", "مع المندوب", "اتسلم"],
    current: "الحالة الحالية",
    viewOrder: "شوف الأوردر",
    hint: "الأوردرات محفوظة في المتصفح ده، فلو الرقم من جهاز تاني مش هيتلاقي هنا.",
  },
}

export default function TrackOrderPage() {
  const { locale } = useI18n()
  const { orders, hydrated } = useStore()
  const [value, setValue] = useState("")
  const [searched, setSearched] = useState(false)
  const text = copy[locale]

  const found: Order | undefined = searched
    ? orders.find((order) => order.id.toLowerCase() === value.trim().toLowerCase())
    : undefined

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12 max-w-2xl">
        <h1 className="text-3xl font-bold text-foreground mb-3">{text.title}</h1>
        <p className="text-muted-foreground mb-8">{text.intro}</p>

        <form
          className="flex flex-col sm:flex-row gap-3 mb-8"
          onSubmit={(event) => {
            event.preventDefault()
            setSearched(true)
          }}
        >
          <Input
            value={value}
            onChange={(event) => {
              setValue(event.target.value)
              setSearched(false)
            }}
            placeholder={text.placeholder}
            aria-label={text.title}
            dir="ltr"
            className="flex-1"
          />
          <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Search className="w-4 h-4 me-2" />
            {text.button}
          </Button>
        </form>

        {!searched ? (
          <Card className="bg-card border-border">
            <CardContent className="p-8 text-center space-y-3">
              <Package className="w-10 h-10 text-muted-foreground mx-auto" />
              <p className="text-muted-foreground">{text.empty}</p>
              <p className="text-xs text-muted-foreground">{text.hint}</p>
            </CardContent>
          </Card>
        ) : !found ? (
          <Card className="bg-card border-border">
            <CardContent className="p-8 text-center space-y-3">
              <Package className="w-10 h-10 text-muted-foreground mx-auto" />
              <p className="text-foreground font-medium">{text.notFound}</p>
              <p className="text-xs text-muted-foreground">{text.hint}</p>
            </CardContent>
          </Card>
        ) : (
          <Card className="bg-card border-border">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">{text.current}</p>
                  <p className="font-semibold text-foreground flex items-center gap-2">
                    <Truck className="w-4 h-4 text-primary" />
                    {text.steps[1]}
                  </p>
                </div>
                <div className="text-end">
                  <p className="text-sm text-muted-foreground">{locale === "ar" ? "رقم الأوردر" : "Order number"}</p>
                  <p className="font-semibold text-foreground" dir="ltr">
                    {found.id}
                  </p>
                </div>
              </div>

              <ol className="space-y-4">
                {text.steps.map((step, index) => {
                  const done = index <= 1
                  return (
                    <li key={step} className="flex items-center gap-3">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                          done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                      <span className={done ? "text-foreground font-medium" : "text-muted-foreground"}>{step}</span>
                    </li>
                  )
                })}
              </ol>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <p className="text-sm text-muted-foreground">
                  {locale === "ar" ? "الإجمالي" : "Total"} ${found.total.toFixed(2)} · {found.items.length}{" "}
                  {locale === "ar" ? "منتج" : found.items.length === 1 ? "item" : "items"}
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link href={`/order/${found.id}`}>{text.viewOrder}</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
      <Footer />
    </div>
  )
}
