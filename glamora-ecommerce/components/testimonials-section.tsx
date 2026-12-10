"use client"

import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useI18n } from "@/lib/i18n"

const people = [
  { id: 1, name: "Sarah Johnson", date: "18 Jan, 2024", dateAr: "١٨ يناير ٢٠٢٤", rating: 5 },
  { id: 2, name: "Michael Chen", date: "20 Feb, 2024", dateAr: "٢٠ فبراير ٢٠٢٤", rating: 5 },
  { id: 3, name: "Emily Rodriguez", date: "28 Jan, 2024", dateAr: "٢٨ يناير ٢٠٢٤", rating: 5 },
]

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

export default function TestimonialsSection() {
  const { t, locale } = useI18n()

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold tracking-wider text-sm mb-2">{t.testimonials.eyebrow}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">{t.testimonials.title}</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {people.map((person, index) => {
            const copy = t.testimonials.items[index]
            return (
              <Card key={person.id} className="bg-card border-border hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < person.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>

                  <h3 className="font-semibold text-card-foreground mb-3 text-balance">{copy.title}</h3>

                  <p className="text-muted-foreground mb-6 text-sm leading-relaxed text-pretty">{copy.review}</p>

                  <div className="flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center font-semibold text-sm shrink-0"
                    >
                      {initials(person.name)}
                    </div>
                    <div>
                      <p className="font-semibold text-card-foreground text-sm">{person.name}</p>
                      <p className="text-xs text-muted-foreground" dir="auto">
                        {locale === "ar" ? person.dateAr : person.date}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
