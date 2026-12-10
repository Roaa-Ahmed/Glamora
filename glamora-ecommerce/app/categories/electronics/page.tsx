"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Star, ShoppingCart, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Header from "@/components/header"
import Footer from "@/components/footer"
import AnimatedBestSellers from "@/components/animated-best-sellers"
import { bestSellerProducts, gridProducts, productName, type Category, productBadge } from "@/lib/products"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store"

const CATEGORY: Category = "electronics"
const heroImages = [
  "/modern-electronics-gadgets-technology-devices.webp",
  "/smart-home-devices-technology.webp",
  "/gaming-equipment-setup-rgb.webp",
]

export default function ElectronicsPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const { t, locale, isRtl } = useI18n()
  const { addItem, toggleWishlist, isWishlisted } = useStore()

  const hero = t.categoryPage.hero[CATEGORY]
  const products = gridProducts(CATEGORY)
  const bestSellers = bestSellerProducts(CATEGORY)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % hero.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [hero.length])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % hero.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + hero.length) % hero.length)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative grid min-h-[440px] content-center overflow-hidden bg-gradient-to-br from-card to-background sm:min-h-[60vh]">
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-transparent" />

        {hero.map((copy, index) => (
          <div
            key={copy.title}
            aria-hidden={index !== currentSlide}
            className={`col-start-1 row-start-1 transition-all duration-1000 ease-in-out ${
              index === currentSlide
                ? "opacity-100 transform translate-x-0"
                : index < currentSlide
                  ? "opacity-0 transform -translate-x-full"
                  : "opacity-0 transform translate-x-full"
            }`}
          >
            <div className="container mx-auto px-4 h-full flex items-center pt-8 pb-16 sm:py-0">
              <div className="grid md:grid-cols-2 gap-12 items-center w-full">
                <div className="space-y-6 z-10 relative">
                  <div className="space-y-2">
                    <p className="text-primary font-semibold tracking-wider text-sm">{copy.subtitle}</p>
                    <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight text-balance">
                      {copy.title}
                    </h1>
                    <p className="text-muted-foreground text-lg max-w-md text-pretty">{copy.description}</p>
                  </div>
                  <Button
                    asChild
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg"
                  >
                    <Link href="#products">{copy.cta}</Link>
                  </Button>
                </div>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur-3xl" />
                  <div className="relative w-full h-[240px] sm:h-[300px] md:h-[350px] rounded-2xl overflow-hidden shadow-2xl">
                    <Image
                      src={heroImages[index]}
                      alt={copy.title}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 768px) 92vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation */}
        <Button
          variant="outline"
          size="icon"
          aria-label={t.a11y.previousSlide}
          className="absolute start-4 bottom-4 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 bg-background/80 backdrop-blur-sm"
          onClick={isRtl ? nextSlide : prevSlide}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label={t.a11y.nextSlide}
          className="absolute end-4 bottom-4 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 bg-background/80 backdrop-blur-sm"
          onClick={isRtl ? prevSlide : nextSlide}
        >
          <ChevronRight className="w-5 h-5" />
        </Button>

        {/* Indicators */}
        <div className="absolute bottom-6 start-1/2 transform -translate-x-1/2 flex gap-2">
          {hero.map((_, index) => (
            <button
              key={index}
              aria-label={`${t.a11y.goToSlide} ${index + 1}`}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-primary scale-125" : "bg-background/50 hover:bg-background/70"
              }`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <AnimatedBestSellers products={bestSellers} title={t.categoryPage.bestTitle[CATEGORY]} />

      {/* Products Grid */}
      <section id="products" className="py-16 bg-background scroll-mt-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t.categoryPage.productsTitle[CATEGORY]}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t.categoryPage.productsSubtitle[CATEGORY]}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => {
              const name = productName(product, locale)
              const saved = isWishlisted(product.slug)
              return (
                <Card
                  key={product.slug}
                  className="group hover:shadow-xl transition-all duration-300 overflow-hidden bg-card border-border"
                >
                  <div className="relative">
                    <Link href={`/product/${product.slug}`} aria-label={name} className="block relative h-64">
                      <Image
                        src={product.image}
                        alt={name}
                        fill
                        sizes="(max-width: 768px) 92vw, (max-width: 1024px) 45vw, 30vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                    {productBadge(product, locale) && (
                      <Badge className="absolute top-3 start-3 bg-primary text-primary-foreground">{productBadge(product, locale)}</Badge>
                    )}
                    {product.discount && (
                      <Badge variant="destructive" className="absolute top-3 end-3">
                        -{product.discount}
                      </Badge>
                    )}
                    <Button
                      size="icon"
                      variant={saved ? "default" : "outline"}
                      aria-label={saved ? t.wishlist.remove : t.wishlist.add}
                      onClick={() => toggleWishlist(product.slug)}
                      className={`absolute bottom-3 end-3 ${
                        saved ? "bg-destructive hover:bg-destructive/90 text-white" : "bg-background/80 backdrop-blur-sm"
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
                    </Button>
                  </div>

                  <CardContent className="p-6">
                    <Link href={`/product/${product.slug}`}>
                      <h3 className="font-semibold text-lg mb-2 text-balance hover:text-primary transition-colors">
                        {name}
                      </h3>
                    </Link>

                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      {product.reviews !== undefined && (
                        <span className="text-sm text-muted-foreground">({product.reviews})</span>
                      )}
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-primary">${product.price}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button asChild variant="outline" className="flex-1">
                        <Link href={`/product/${product.slug}`}>{t.featured.view}</Link>
                      </Button>
                      <Button
                        onClick={() => addItem(product.slug)}
                        aria-label={t.wishlist.addToCart}
                        className="bg-primary hover:bg-primary/90 text-primary-foreground"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
