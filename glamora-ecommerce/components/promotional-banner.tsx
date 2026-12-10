"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"

export default function PromotionalBanner() {
  const { t } = useI18n()

  return (
    <section className="py-20 bg-gradient-to-r from-card to-accent relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-primary font-semibold tracking-wider text-sm mb-4">{t.promoBanner.eyebrow}</p>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            {t.promoBanner.title1}
            <br />
            <span className="text-primary">{t.promoBanner.title2}</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto text-pretty">{t.promoBanner.body}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3">
              <Link href="/#categories">{t.promoBanner.primary}</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 bg-transparent"
            >
              <Link href="/#featured">{t.promoBanner.secondary}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
