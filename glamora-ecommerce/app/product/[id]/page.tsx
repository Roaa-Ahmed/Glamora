"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { Star, ShoppingCart, Heart, Minus, Plus, ArrowLeft, Shield, Truck, RotateCcw, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { getProduct, getProductImages, productCategoryLabel, productDescription, productFeatures, productName, productSpecifications, type Product, productBadge } from "@/lib/products"
import { useI18n } from "@/lib/i18n"
import { useStore } from "@/lib/store"

const categorySlugs: Record<string, string> = {
  makeup: "makeup-beauty",
  fashion: "fashion-clothing",
  electronics: "electronics",
}

function ProductDetails({ product }: { product: Product }) {
  const router = useRouter()
  const { t, locale } = useI18n()
  const { addItem, toggleWishlist, isWishlisted } = useStore()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [added, setAdded] = useState(false)

  const name = productName(product, locale)
  const description = productDescription(product, locale)
  const features = productFeatures(product, locale)
  const specifications = productSpecifications(product, locale)
  const images = getProductImages(product)
  const saved = isWishlisted(product.slug)
  const stockCount = 45

  const changeQuantity = (change: number) => {
    setQuantity((current) => Math.max(1, Math.min(stockCount, current + change)))
  }

  const handleAddToCart = () => {
    addItem(product.slug, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleBuyNow = () => {
    addItem(product.slug, quantity)
    router.push("/checkout")
  }

  const hasDetails = Boolean(specifications || features || description)

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-primary transition-colors">
          {t.product.home}
        </Link>
        <span>/</span>
        <Link href={`/categories/${categorySlugs[product.category]}`} className="hover:text-primary transition-colors">
          {productCategoryLabel(product, locale)}
        </Link>
        <span>/</span>
        <span className="text-foreground">{name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 mb-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden rounded-2xl bg-muted relative">
            <Image
              src={images[selectedImage]}
              alt={name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="grid grid-cols-3 gap-4">
              {images.map((image, index) => (
                <button
                  key={image}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`${name} ${index + 1}`}
                  className={`aspect-square overflow-hidden rounded-lg border-2 transition-colors relative ${
                    selectedImage === index ? "border-primary" : "border-border hover:border-primary/50"
                  }`}
                >
                  <Image src={image} alt="" fill sizes="120px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              {productBadge(product, locale) && <Badge className="bg-primary text-primary-foreground">{productBadge(product, locale)}</Badge>}
              {product.discount && <Badge variant="destructive">-{product.discount}</Badge>}
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">{name}</h1>
            <p className="text-muted-foreground">{productCategoryLabel(product, locale)}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                  }`}
                />
              ))}
              <span className="font-semibold ms-2">{product.rating}</span>
            </div>
            {product.reviews !== undefined && (
              <span className="text-muted-foreground">
                ({t.product.reviewsLabel.replace("{count}", String(product.reviews))})
              </span>
            )}
          </div>

          {/* Price */}
          <div className="flex items-center gap-4">
            <span className="text-4xl font-bold text-primary">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xl text-muted-foreground line-through">${product.originalPrice}</span>
            )}
          </div>

          {description && <p className="text-muted-foreground leading-relaxed">{description}</p>}

          {/* Quantity & Add to Cart */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="font-semibold">{t.product.quantity}</span>
              <div className="flex items-center border border-border rounded-lg">
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label={t.a11y.decreaseQuantity}
                  onClick={() => changeQuantity(-1)}
                  disabled={quantity <= 1}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="px-4 py-2 font-semibold">{quantity}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label={t.a11y.increaseQuantity}
                  onClick={() => changeQuantity(1)}
                  disabled={quantity >= stockCount}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <span className="text-sm text-muted-foreground">
                {t.product.inStock.replace("{count}", String(stockCount))}
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button size="lg" className="flex-1 bg-primary hover:bg-primary/90 min-w-[180px]" onClick={handleAddToCart}>
                <ShoppingCart className="w-5 h-5 me-2" />
                {added ? t.product.addedToCart : t.product.addToCart}
              </Button>
              <Button size="lg" variant="secondary" className="flex-1 min-w-[150px]" onClick={handleBuyNow}>
                <Zap className="w-5 h-5 me-2" />
                {t.checkout.title}
              </Button>
              <Button
                variant="outline"
                size="lg"
                aria-label={saved ? t.wishlist.remove : t.wishlist.add}
                onClick={() => toggleWishlist(product.slug)}
                className={saved ? "text-red-500 border-red-500" : ""}
              >
                <Heart className={`w-5 h-5 ${saved ? "fill-current" : ""}`} />
              </Button>
            </div>
          </div>

          {/* Features */}
          {features && (
            <div className="space-y-3">
              <h3 className="font-semibold">{t.product.keyFeatures}</h3>
              <ul className="space-y-2">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
            <div className="flex items-center gap-2 text-sm">
              <Shield className="w-5 h-5 text-primary shrink-0" />
              <span>{t.product.securePayment}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Truck className="w-5 h-5 text-primary shrink-0" />
              <span>{t.product.freeShipping}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <RotateCcw className="w-5 h-5 text-primary shrink-0" />
              <span>{t.product.easyReturns}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      {hasDetails && (
        <Tabs defaultValue="specifications" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="specifications">{t.product.tabSpecifications}</TabsTrigger>
            <TabsTrigger value="reviews">{t.product.tabReviews}</TabsTrigger>
            <TabsTrigger value="shipping">{t.product.tabShipping}</TabsTrigger>
          </TabsList>

          <TabsContent value="specifications" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">{t.product.productSpecs}</h3>
                <div className="grid gap-3">
                  {specifications ? (
                    Object.entries(specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-border last:border-0">
                        <span className="font-medium">{key}:</span>
                        <span className="text-muted-foreground">{value}</span>
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="flex justify-between py-2 border-b border-border">
                        <span className="font-medium">{t.product.category}</span>
                        <span className="text-muted-foreground">{productCategoryLabel(product, locale)}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-border">
                        <span className="font-medium">{t.product.rating}</span>
                        <span className="text-muted-foreground">{product.rating} / 5</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="font-medium">{t.product.availability}</span>
                        <span className="text-muted-foreground">{t.product.inStockLabel}</span>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">{t.product.customerReviews}</h3>
                <p className="text-muted-foreground">{t.product.reviewsSoon}</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="shipping" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">{t.product.shippingTitle}</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <h4 className="font-medium mb-2">{t.product.shippingInfo}</h4>
                    <p className="text-muted-foreground">{t.product.shippingInfoBody}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">{t.product.returnPolicy}</h4>
                    <p className="text-muted-foreground">{t.product.returnPolicyBody}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </main>
  )
}

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>()
  const router = useRouter()
  const { t } = useI18n()
  const product = getProduct(String(params.id))

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center py-32">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">{t.product.notFound}</h1>
            <Button onClick={() => router.push("/")} variant="outline">
              <ArrowLeft className="w-4 h-4 me-2" />
              {t.product.backHome}
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ProductDetails product={product} />
      <Footer />
    </div>
  )
}
