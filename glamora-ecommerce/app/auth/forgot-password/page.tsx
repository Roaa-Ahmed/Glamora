"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Mail, ArrowLeft, ChevronLeft, CheckCircle2 } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useI18n } from "@/lib/i18n"
import { authCopy } from "@/lib/auth-copy"

export default function ForgotPasswordPage() {
  const { locale, isRtl } = useI18n()
  const c = authCopy[locale]
  const text = c.forgot
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const Back = isRtl ? ChevronLeft : ArrowLeft

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!email) {
      setError(c.errors.emailRequired)
      return
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError(c.errors.emailInvalid)
      return
    }
    setError("")
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setSent(true)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="flex items-center justify-center min-h-[calc(100vh-200px)] py-12 px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link href="/auth/login" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6">
              <Back className="w-4 h-4" />
              {text.backToLogin}
            </Link>
            <h1 className="text-3xl font-bold text-foreground mb-2">{text.title}</h1>
            <p className="text-muted-foreground">{text.subtitle}</p>
          </div>

          <Card className="backdrop-blur-sm bg-card/80 border-border shadow-2xl">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-bold text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {sent ? text.sentTitle : text.title}
              </CardTitle>
              <CardDescription className="text-center">
                {sent ? text.sentBody.replace("{email}", email) : text.email}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {sent ? (
                <div className="flex flex-col items-center gap-4 py-4">
                  <CheckCircle2 className="w-12 h-12 text-primary" />
                  <Button asChild variant="outline" className="w-full">
                    <Link href="/auth/login">{text.backToLogin}</Link>
                  </Button>
                </div>
              ) : (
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
                        onChange={(event) => {
                          setEmail(event.target.value)
                          setError("")
                        }}
                        className={`ps-10 ${error ? "border-red-500 focus:border-red-500" : "focus:border-primary"}`}
                      />
                    </div>
                    {error && <p className="text-red-500 text-sm">{error}</p>}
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
              )}

              <p className="text-xs text-muted-foreground text-center leading-relaxed">{text.demo}</p>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
