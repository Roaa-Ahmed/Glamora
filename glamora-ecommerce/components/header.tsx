"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Search, ShoppingCart, User, Heart, Menu, X, Sun, Moon, Languages } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()
  const { t, locale, toggleLocale } = useI18n()
  const { itemCount, wishlist, hydrated } = useStore()

  useEffect(() => setMounted(true), [])

  const shopLinks = [
    { label: t.categories[0].name, href: "/categories/makeup-beauty" },
    { label: t.categories[1].name, href: "/categories/fashion-clothing" },
    { label: t.categories[2].name, href: "/categories/electronics" },
  ]

  const navLinks = [
    { label: t.nav.categories, href: "/#categories" },
    { label: t.nav.products, href: "/products" },
    { label: t.nav.topDeals, href: "/#featured" },
  ]

  return (
    <header className="bg-card/80 backdrop-blur-md border-b border-border/50 sticky top-0 z-50 shadow-lg">
      <div className="bg-gradient-to-r from-primary to-secondary text-primary-foreground py-2 px-3 text-center text-xs sm:text-sm font-medium">
        <span>{t.announcement}</span>
      </div>

      <div className="container mx-auto px-3 sm:px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg shrink-0">
              <span className="text-white font-bold text-lg sm:text-xl">G</span>
            </div>
            <span className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent truncate">
              Glamora
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            <Link
              href="/"
              className="text-foreground hover:text-primary transition-all duration-300 font-medium hover:scale-105"
            >
              {t.nav.home}
            </Link>
            <div className="relative group">
              <Link
                href="/#categories"
                className="text-foreground hover:text-primary transition-all duration-300 flex items-center gap-1 font-medium hover:scale-105"
              >
                {t.nav.shop}
                <span className="text-xs transition-transform group-hover:rotate-180">▼</span>
              </Link>
              <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 focus-within:visible focus-within:opacity-100 transition-all duration-200 absolute start-0 top-full pt-3">
                <div className="w-56 rounded-xl border border-border bg-popover p-2 shadow-2xl">
                  {shopLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block rounded-lg px-3 py-2 text-sm text-popover-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-foreground hover:text-primary transition-all duration-300 font-medium hover:scale-105"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center flex-1 max-w-lg mx-4 lg:mx-6">
            <div className="relative w-full">
              <Search className="absolute start-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder={t.nav.search}
                aria-label={t.nav.search}
                className="ps-12 pe-4 py-3 bg-muted/30 border-border/50 rounded-xl focus:bg-card focus:border-primary/50 transition-all duration-300"
              />
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={t.a11y.toggleTheme}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="hover:bg-primary/10 hover:text-primary transition-all duration-300 rounded-xl"
            >
              {mounted && theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-label={t.a11y.toggleLanguage}
              onClick={toggleLocale}
              className="gap-2 hover:bg-primary/10 hover:text-primary transition-all duration-300 rounded-xl px-2"
            >
              <Languages className="w-5 h-5" />
              <span className="text-xs font-semibold uppercase">{locale === "ar" ? "EN" : "ع"}</span>
            </Button>

            <Button
              asChild
              variant="ghost"
              size="icon"
              className="hidden sm:flex hover:bg-primary/10 hover:text-primary transition-all duration-300 rounded-xl"
            >
              <Link href="/auth/login" aria-label={t.a11y.signIn}>
                <User className="w-5 h-5" />
              </Link>
            </Button>

            <Button
              asChild
              variant="ghost"
              size="icon"
              aria-label={t.a11y.wishlist}
              className="relative hover:bg-primary/10 hover:text-primary transition-all duration-300 rounded-xl"
            >
              <Link href="/wishlist">
                <Heart className="w-5 h-5" />
                {hydrated && wishlist.length > 0 && (
                  <span className="absolute -top-1 -end-1 bg-gradient-to-r from-secondary to-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg">
                    {wishlist.length}
                  </span>
                )}
              </Link>
            </Button>

            <Button
              asChild
              variant="ghost"
              size="icon"
              aria-label={t.a11y.cart}
              className="relative hover:bg-primary/10 hover:text-primary transition-all duration-300 rounded-xl"
            >
              <Link href="/cart">
                <ShoppingCart className="w-5 h-5" />
                {hydrated && itemCount > 0 && (
                  <span className="absolute -top-1 -end-1 bg-gradient-to-r from-primary to-secondary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg">
                    {itemCount}
                  </span>
                )}
              </Link>
            </Button>

            {/* Mobile menu button */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={t.a11y.menu}
              aria-expanded={isMenuOpen}
              className="lg:hidden hover:bg-primary/10 hover:text-primary transition-all duration-300 rounded-xl"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-border/50 pt-4 bg-card/50 rounded-xl backdrop-blur-sm">
            <div className="flex flex-col gap-4 p-4">
              <div className="relative">
                <Search className="absolute start-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  placeholder={t.nav.search}
                  aria-label={t.nav.search}
                  className="ps-12 bg-muted/30 border-border/50 rounded-xl"
                />
              </div>
              <nav className="flex flex-col gap-3">
                <Link
                  href="/"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-foreground hover:text-primary transition-all duration-300 font-medium py-2 px-3 rounded-lg hover:bg-primary/10"
                >
                  {t.nav.home}
                </Link>
                {shopLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-foreground hover:text-primary transition-all duration-300 font-medium py-2 px-3 rounded-lg hover:bg-primary/10"
                  >
                    {link.label}
                  </Link>
                ))}
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-foreground hover:text-primary transition-all duration-300 font-medium py-2 px-3 rounded-lg hover:bg-primary/10"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/cart"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-foreground hover:text-primary transition-all duration-300 font-medium py-2 px-3 rounded-lg hover:bg-primary/10"
                >
                  {t.cart.title}
                </Link>
                <Link
                  href="/wishlist"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-foreground hover:text-primary transition-all duration-300 font-medium py-2 px-3 rounded-lg hover:bg-primary/10"
                >
                  {t.wishlist.title}
                </Link>
                <Link
                  href="/auth/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-foreground hover:text-primary transition-all duration-300 font-medium py-2 px-3 rounded-lg hover:bg-primary/10"
                >
                  {t.nav.signIn}
                </Link>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
