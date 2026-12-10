"use client"

import Link from "next/link"
import { ArrowLeft, ChevronLeft } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useI18n } from "@/lib/i18n"
import { infoDocs, type InfoSlug } from "@/lib/info-content"

export default function InfoPage({ slug }: { slug: InfoSlug }) {
  const { locale, isRtl } = useI18n()
  const doc = infoDocs[slug]
  const Back = isRtl ? ChevronLeft : ArrowLeft

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12 max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors mb-6"
        >
          <Back className="w-4 h-4" />
          {locale === "ar" ? "الرئيسية" : "Home"}
        </Link>

        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">{doc.title[locale]}</h1>
        <p className="text-muted-foreground leading-relaxed mb-10 text-pretty">{doc.intro[locale]}</p>

        <div className="space-y-8">
          {doc.sections.map((section) => (
            <section key={section.heading.en} className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">{section.heading[locale]}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.en} className="text-muted-foreground leading-relaxed text-pretty">
                  {paragraph[locale]}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2 ps-1">
                  {section.bullets.map((bullet) => (
                    <li key={bullet.en} className="flex gap-2 text-muted-foreground leading-relaxed">
                      <span aria-hidden="true" className="text-primary mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span>{bullet[locale]}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-border bg-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {locale === "ar" ? "محتاجة مساعدة في حاجة تانية؟" : "Need help with something else?"}
          </p>
          <div className="flex gap-3">
            <Link
              href="/contact"
              className="text-sm font-medium px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              {locale === "ar" ? "اتصلي بنا" : "Contact us"}
            </Link>
            <Link
              href="/products"
              className="text-sm font-medium px-4 py-2 rounded-lg border border-border text-foreground hover:border-primary hover:text-primary transition-colors"
            >
              {locale === "ar" ? "تسوقي" : "Shop"}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
