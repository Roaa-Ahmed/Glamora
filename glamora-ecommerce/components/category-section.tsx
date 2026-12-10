"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { useI18n } from "@/lib/i18n"

const categories = [
  {
    icon: "/makeup-brush-and-lipstick-icon.webp",
    backgroundImage: "/makeup-cosmetics-beauty-products-colorful.webp",
    link: "/categories/makeup-beauty",
  },
  {
    icon: "/fashion-dress-and-shirt-icon.webp",
    backgroundImage: "/fashion-clothing-trendy-outfits-stylish.webp",
    link: "/categories/fashion-clothing",
  },
  {
    icon: "/smartphone-and-laptop-icon.webp",
    backgroundImage: "/modern-electronics-gadgets-technology-devices.webp",
    link: "/categories/electronics",
  },
]

export default function CategorySection() {
  const router = useRouter()
  const { t } = useI18n()

  return (
    <section id="categories" className="py-12 sm:py-16 bg-background scroll-mt-24">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-primary font-semibold tracking-wider text-sm mb-2">{t.categoriesSection.eyebrow}</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            {t.categoriesSection.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
          {categories.map((category, index) => {
            const copy = t.categories[index]
            return (
              <Card
                key={category.link}
                onClick={() => router.push(category.link)}
                className="group cursor-pointer hover:shadow-xl transition-all duration-500 hover:-translate-y-2 bg-card border-border overflow-hidden relative h-64 sm:h-72"
              >
                <Image
                  src={category.backgroundImage}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />

                <CardContent className="relative z-10 p-6 h-full flex flex-col justify-end text-white">
                  <div className="mb-4 flex justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center overflow-hidden group-hover:bg-white transition-colors">
                      <Image
                        src={category.icon}
                        alt=""
                        width={48}
                        height={48}
                        sizes="48px"
                        className="w-10 h-10 object-contain"
                      />
                    </div>
                  </div>
                  <h3 className="font-bold text-white text-xl mb-2 text-balance">{copy.name}</h3>
                  <p className="text-white/90 text-sm mb-2">{copy.description}</p>
                  <p className="text-xs text-white/70">{copy.count}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
