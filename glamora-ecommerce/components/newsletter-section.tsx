"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { useI18n } from "@/lib/i18n"

export default function NewsletterSection() {
  const { t } = useI18n()

  return (
    <section className="py-16 bg-gradient-to-br from-card to-accent">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto overflow-hidden shadow-2xl bg-background border-border">
          <CardContent className="p-0">
            <div className="grid md:grid-cols-2 items-center">
              <div className="relative overflow-hidden min-h-[240px] md:min-h-[320px]">
                <Image
                  src="/luxury-accessories-jewelry-watches-elegant.webp"
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                />
              </div>
              <div className="p-8 md:p-12">
                <div className="text-center">
                  <p className="text-primary font-semibold tracking-wider text-sm mb-2">{t.newsletter.eyebrow}</p>
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 text-balance">
                    {t.newsletter.title1}
                    <br />
                    {t.newsletter.title2}
                  </h3>
                  <p className="text-muted-foreground mb-6 text-pretty">{t.newsletter.body}</p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Input
                      type="email"
                      placeholder={t.newsletter.placeholder}
                      aria-label={t.newsletter.placeholder}
                      className="flex-1 bg-muted/50 border-border"
                    />
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6">
                      {t.newsletter.cta}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
