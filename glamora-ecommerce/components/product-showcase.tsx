"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useI18n } from "@/lib/i18n"

const showcaseProducts = [
  { id: 1, image: "/luxury-makeup-collection-with-lipsticks-and-eyesha.webp", href: "/categories/makeup-beauty" },
  { id: 2, image: "/elegant-designer-dress-collection.webp", href: "/categories/fashion-clothing" },
  { id: 3, image: "/modern-electronics-and-gadgets-display-with-smartp.webp", href: "/categories/electronics" },
  { id: 4, image: "/sports-equipment-and-fitness-gear-display-with-sne.webp", href: "/#categories" },
]

export default function ProductShowcase() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const { t, isRtl } = useI18n()

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % showcaseProducts.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % showcaseProducts.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + showcaseProducts.length) % showcaseProducts.length)
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-card to-background">
      {/* Slides share one grid cell so the section is always as tall as the tallest slide
          (previously they were absolutely positioned, so the section stayed at 70vh and
          clipped the eyebrow, heading and image on short/phone viewports). */}
      <div className="grid min-h-[70vh] content-center sm:min-h-[75vh]">
        {showcaseProducts.map((product, index) => {
          const copy = t.hero[index]
          return (
            <div
              key={product.id}
              aria-hidden={index !== currentSlide}
              className={`col-start-1 row-start-1 transition-all duration-1000 ease-in-out ${
                index === currentSlide
                  ? "opacity-100 transform translate-x-0"
                  : index < currentSlide
                    ? "opacity-0 transform -translate-x-full"
                    : "opacity-0 transform translate-x-full"
              }`}
            >
              <div className="container mx-auto px-3 sm:px-4 h-full flex items-center pt-8 pb-16 sm:py-10">
                <div className="grid gap-8 md:grid-cols-2 md:gap-10 lg:gap-12 items-center w-full">
                  <div className="space-y-5 sm:space-y-6 animate-fade-in text-center md:text-start">
                    <div className="space-y-2">
                      <p className="text-primary font-semibold tracking-wider text-sm">{copy.subtitle}</p>
                      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                        {copy.title}
                      </h2>
                      <p className="text-muted-foreground text-base sm:text-lg max-w-md mx-auto md:mx-0 text-pretty">
                        {copy.description}
                      </p>
                    </div>
                    <Button
                      asChild
                      size="lg"
                      className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 sm:px-8 py-3 text-base sm:text-lg"
                    >
                      <Link href={product.href}>{copy.cta}</Link>
                    </Button>
                  </div>
                  <div className="relative mx-auto w-full max-w-xl md:mx-0">
                    <Card className="overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
                      <div className="relative h-[260px] sm:h-[320px] md:h-[360px] lg:h-[400px]">
                        <Image
                          src={product.image}
                          alt={copy.title}
                          fill
                          priority={index === 0}
                          sizes="(max-width: 768px) 92vw, (max-width: 1280px) 45vw, 576px"
                          className="object-cover"
                        />
                      </div>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Navigation arrows */}
      <Button
        variant="outline"
        size="icon"
        aria-label={t.a11y.previousSlide}
        className="absolute start-4 bottom-4 transform bg-background/80 backdrop-blur-sm border-border hover:bg-background sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
        onClick={isRtl ? nextSlide : prevSlide}
      >
        <ChevronLeft className="w-5 h-5" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        aria-label={t.a11y.nextSlide}
        className="absolute end-4 bottom-4 transform bg-background/80 backdrop-blur-sm border-border hover:bg-background sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
        onClick={isRtl ? prevSlide : nextSlide}
      >
        <ChevronRight className="w-5 h-5" />
      </Button>

      {/* Slide indicators */}
      <div className="absolute bottom-6 start-1/2 transform -translate-x-1/2 flex gap-2">
        {showcaseProducts.map((_, index) => (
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
  )
}
