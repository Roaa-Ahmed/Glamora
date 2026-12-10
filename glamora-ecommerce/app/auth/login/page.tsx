"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, Mail, Lock, ArrowLeft, ChevronLeft } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useI18n } from "@/lib/i18n"
import { authCopy } from "@/lib/auth-copy"

export default function LoginPage() {
  const { locale, isRtl } = useI18n()
  const c = authCopy[locale]
  const text = c.login
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const Back = isRtl ? ChevronLeft : ArrowLeft

  const validateForm = () => {
    const next: { email?: string; password?: string } = {}
    if (!email) next.email = c.errors.emailRequired
    else if (!/\S+@\S+\.\S+/.test(email)) next.email = c.errors.emailInvalid
    if (!password) next.password = c.errors.passwordRequired
    else if (password.length < 6) next.password = c.errors.passwordShort
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!validateForm()) return
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      router.push("/")
    }, 1200)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="flex items-center justify-center min-h-[calc(100vh-200px)] py-12 px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6">
              <Back className="w-4 h-4" />
              {c.backHome}
            </Link>
            <h1 className="text-3xl font-bold text-foreground mb-2">{text.title}</h1>
            <p className="text-muted-foreground">{text.subtitle}</p>
          </div>

          <Card className="backdrop-blur-sm bg-card/80 border-border shadow-2xl">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-bold text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {text.cardTitle}
              </CardTitle>
              <CardDescription className="text-center">{text.cardDesc}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">{text.email}</Label>
                  <div className="relative">
                    <Mail className="absolute start-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder={text.emailPlaceholder}
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className={`ps-10 ${errors.email ? "border-red-500 focus:border-red-500" : "focus:border-primary"}`}
                    />
                  </div>
                  {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">{text.password}</Label>
                  <div className="relative">
                    <Lock className="absolute start-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder={text.passwordPlaceholder}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      className={`ps-10 pe-10 ${errors.password ? "border-red-500 focus:border-red-500" : "focus:border-primary"}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute end-3 top-3 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
                </div>

                <div className="flex items-center justify-between">
                  <Link href="/auth/forgot-password" className="text-sm text-primary hover:text-primary/80 transition-colors">
                    {text.forgot}
                  </Link>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-all duration-300"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                      {text.submitting}
                    </span>
                  ) : (
                    text.submit
                  )}
                </Button>
              </form>

              <p className="text-xs text-muted-foreground text-center leading-relaxed">{text.demo}</p>

              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  {text.noAccount}{" "}
                  <Link href="/auth/signup" className="text-primary hover:text-primary/80 transition-colors font-semibold">
                    {text.signup}
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
