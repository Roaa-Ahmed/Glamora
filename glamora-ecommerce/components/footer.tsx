"use client"

import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useI18n } from "@/lib/i18n"

const quickLinkHrefs = [
  "/about",
  "/contact",
  "/faq",
  "/shipping",
  "/returns",
  "/size-guide",
  "/track-order",
  "/gift-cards",
]

const categoryHrefs = ["/categories/makeup-beauty", "/categories/fashion-clothing", "/categories/electronics", "/products"]

const legalHrefs = ["/privacy", "/terms", "/cookies"]

export default function Footer() {
  const { t } = useI18n()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-3 sm:px-4 py-10 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">G</span>
              </div>
              <h3 className="text-2xl font-bold text-foreground">Glamora</h3>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">{t.footer.about}</p>
            <div className="flex gap-3">
              <Button size="icon" variant="outline" aria-label="Facebook" className="hover:bg-primary hover:text-primary-foreground bg-transparent">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" aria-label="Instagram" className="hover:bg-primary hover:text-primary-foreground bg-transparent">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" aria-label="Twitter" className="hover:bg-primary hover:text-primary-foreground bg-transparent">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" aria-label="YouTube" className="hover:bg-primary hover:text-primary-foreground bg-transparent">
                <Youtube className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">{t.footer.quickLinksTitle}</h4>
            <ul className="space-y-2">
              {t.footer.quickLinks.map((link, index) => (
                <li key={link}>
                  <Link
                    href={quickLinkHrefs[index] ?? "/products"}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">{t.footer.categoriesTitle}</h4>
            <ul className="space-y-2">
              {t.footer.categories.map((label, index) => (
                <li key={label}>
                  <Link
                    href={categoryHrefs[index] ?? "/products"}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">{t.footer.stayConnected}</h4>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 text-primary" />
                <a href="mailto:support@glamora.com" className="hover:text-primary transition-colors">
                  support@glamora.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-primary" />
                <a href="tel:+15551234567" className="hover:text-primary transition-colors" dir="ltr">
                  +1 (555) 123-4567
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span>New York, NY 10001</span>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-medium text-foreground">{t.footer.newsletterLabel}</p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder={t.footer.newsletterPlaceholder}
                  aria-label={t.footer.newsletterPlaceholder}
                  className="flex-1 text-sm"
                />
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  {t.footer.newsletterCta}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-10 sm:mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-start">
            <p className="text-sm text-muted-foreground">{t.footer.rights.replace("{year}", String(year))}</p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              {[t.footer.privacy, t.footer.terms, t.footer.cookies].map((label, index) => (
                <Link key={label} href={legalHrefs[index]} className="hover:text-primary transition-colors">
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
