"use client"

import { useI18n } from "@/lib/i18n"

export default function BrandLogos() {
  // Text wordmarks on purpose: the previous version pointed every logo at a
  // placeholder image, which rendered as empty grey boxes.
  const brands = ["GLAMORA BEAUTY", "TECH GALLERY", "FASHION & CO.", "MODERN STORE", "SPORTS ZONE", "HOME GALLERY"]
  const { locale } = useI18n()

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {brands.map((brand) => (
            <div key={brand} className="flex justify-center">
              <span
                dir="ltr"
                className={`text-center text-sm sm:text-base font-semibold tracking-[0.18em] text-muted-foreground hover:text-foreground transition-colors duration-300 ${
                  locale === "ar" ? "font-mono" : ""
                }`}
              >
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
