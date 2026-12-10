"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useI18n } from "@/lib/i18n"

const cardImages = ["/dress-detail-fabric.webp", "/elegant-designer-handbag.webp"]
const cardHrefs = ["/categories/fashion-clothing", "/categories/fashion-clothing"]

export default function PromotionalCards() {
  const { t } = useI18n()

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {t.promoCards.map((copy, index) => (
            <Card
              key={copy.eyebrow}
              className={`overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300 border-border ${
                index === 0 ? "bg-gradient-to-br from-accent to-card" : "bg-gradient-to-br from-card to-accent"
              }`}
            >
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2 h-full">
                  <div className="p-8 flex flex-col justify-center">
                    <p className="text-primary font-semibold tracking-wider text-sm mb-2">{copy.eyebrow}</p>
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 text-balance">
                      {copy.title1}
                      <br />
                      {copy.title2}
                    </h3>
                    <p className="text-muted-foreground mb-6 text-pretty">{copy.body}</p>
                    <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground w-fit">
                      <Link href={cardHrefs[index]}>{copy.cta}</Link>
                    </Button>
                  </div>
                  <div className="relative overflow-hidden min-h-[220px]">
                    <Image
                      src={cardImages[index]}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
