export type Category = "makeup" | "fashion" | "electronics"

export interface Product {
  id: number
  slug: string
  name: string
  nameAr: string
  price: number
  originalPrice?: number
  rating: number
  reviews?: number
  image: string
  images?: string[]
  badge?: string
  discount?: string
  category: Category
  categoryLabel: string
  /** appears in the "Best Sellers" strip on the category page */
  bestSeller?: boolean
  /** shown on the home page only, kept out of the category grid */
  featuredOnly?: boolean
  description?: string
  descriptionAr?: string
  features?: string[]
  featuresAr?: string[]
  specifications?: Record<string, string>
  specificationsAr?: Record<string, string>
}

export const categoryLabels: Record<Category, string> = {
  makeup: "Makeup & Beauty",
  fashion: "Fashion & Clothing",
  electronics: "Electronics",
}

export const makeupProducts: Product[] = [
  {
    id: 1,
    slug: "matte-liquid-lipstick",
    name: "Matte Liquid Lipstick",
    nameAr: "أحمر شفاه سائل مطفي",
    price: 24.99,
    originalPrice: 34.99,
    rating: 4.8,
    reviews: 156,
    image: "/matte-liquid-lipstick-red.webp",
    images: ["/matte-liquid-lipstick-red.webp", "/lipstick-collection-colors.webp", "/lipstick-application-demo.webp"],
    badge: "Best Seller",
    discount: "30%",
    category: "makeup",
    categoryLabel: "Makeup & Beauty",
    bestSeller: true,
    description:
      "Long-lasting matte liquid lipstick with intense color payoff. Formulated with nourishing ingredients for comfortable all-day wear.",
    features: [
      "16-hour long-lasting formula",
      "Highly pigmented colors",
      "Comfortable matte finish",
      "Cruelty-free and vegan",
      "Available in 12 stunning shades",
    ],
    specifications: {
      Brand: "Glamora Beauty",
      Volume: "3.5ml",
      Finish: "Matte",
      Coverage: "Full",
      "Skin Type": "All skin types",
    },
    descriptionAr:
      "أحمر شفاه سائل مطفي يدوم طويلاً وبلون قوي. بتركيبة غنية بمكونات مغذية لراحة طوال اليوم.",
    featuresAr: [
      "تركيبة تدوم ١٦ ساعة",
      "ألوان عالية التصبغ",
      "لمسة مطفية مريحة",
      "خالٍ من القسوة على الحيوانات ونباتي",
      "متوفر في ١٢ درجة",
    ],
    specificationsAr: {
      "العلامة": "جلوورا بيوتي",
      "الحجم": "٣.٥ مل",
      "اللمسة النهائية": "مطفي",
      "التغطية": "كاملة",
      "نوع البشرة": "جميع أنواع البشرة",
    },
  },
  {
    id: 2,
    slug: "eyeshadow-palette-pro",
    name: "Eyeshadow Palette Pro",
    nameAr: "باليت ظلال عيون احترافي",
    price: 45.99,
    originalPrice: 65.99,
    rating: 4.9,
    reviews: 203,
    image: "/eyeshadow-palette-colorful.webp",
    badge: "New",
    discount: "30%",
    category: "makeup",
    categoryLabel: "Makeup & Beauty",
    bestSeller: true,
  },
  {
    id: 3,
    slug: "foundation-perfect-match",
    name: "Foundation Perfect Match",
    nameAr: "كريم أساس بتغطية مثالية",
    price: 32.99,
    originalPrice: 42.99,
    rating: 4.7,
    reviews: 89,
    image: "/foundation-bottle-makeup.webp",
    badge: "Popular",
    discount: "23%",
    category: "makeup",
    categoryLabel: "Makeup & Beauty",
    bestSeller: true,
  },
  {
    id: 4,
    slug: "mascara-volume-max",
    name: "Mascara Volume Max",
    nameAr: "ماسكارا كثافة قصوى",
    price: 18.99,
    originalPrice: 28.99,
    rating: 4.6,
    reviews: 134,
    image: "/mascara-tube-black.webp",
    badge: "Sale",
    discount: "34%",
    category: "makeup",
    categoryLabel: "Makeup & Beauty",
    bestSeller: true,
  },
  {
    id: 5,
    slug: "blush-powder-natural",
    name: "Blush Powder Natural",
    nameAr: "بلاشر بودرة طبيعي",
    price: 22.99,
    originalPrice: 29.99,
    rating: 4.8,
    reviews: 78,
    image: "/blush-powder-compact-pink.webp",
    badge: "Trending",
    discount: "23%",
    category: "makeup",
    categoryLabel: "Makeup & Beauty",
    bestSeller: true,
  },
  {
    id: 6,
    slug: "concealer-full-coverage",
    name: "Concealer Full Coverage",
    nameAr: "كونسيلر تغطية كاملة",
    price: 26.99,
    originalPrice: 36.99,
    rating: 4.7,
    reviews: 112,
    image: "/concealer-tube-makeup.webp",
    badge: "Editor's Choice",
    discount: "27%",
    category: "makeup",
    categoryLabel: "Makeup & Beauty",
  },
  {
    id: 7,
    slug: "professional-brush-set",
    name: "Professional Brush Set",
    nameAr: "طقم فرش مكياج احترافي",
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.9,
    image: "/professional-makeup-brushes-set.webp",
    discount: "31%",
    category: "makeup",
    categoryLabel: "Makeup & Beauty",
    bestSeller: true,
  },
  {
    id: 8,
    slug: "luxury-skincare-set",
    name: "Luxury Skincare Set",
    nameAr: "طقم عناية بالبشرة فاخر",
    price: 199,
    originalPrice: 249,
    rating: 4.9,
    reviews: 156,
    image: "/skincare-serum-moisturizer.webp",
    discount: "20%",
    category: "makeup",
    categoryLabel: "Makeup & Beauty",
    featuredOnly: true,
  },
]

export const fashionProducts: Product[] = [
  {
    id: 1,
    slug: "designer-evening-dress",
    name: "Designer Evening Dress",
    nameAr: "فستان سواريه من تصميم مميز",
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.9,
    reviews: 87,
    image: "/elegant-evening-dress-black.webp",
    images: ["/elegant-evening-dress-black.webp", "/dress-detail-fabric.webp", "/dress-model-wearing.webp"],
    badge: "Best Seller",
    discount: "31%",
    category: "fashion",
    categoryLabel: "Fashion & Clothing",
    bestSeller: true,
    description:
      "Elegant designer evening dress perfect for special occasions. Made from premium fabric with exquisite attention to detail.",
    features: [
      "Premium quality fabric",
      "Elegant silhouette design",
      "Perfect for special occasions",
      "Available in multiple sizes",
      "Professional tailoring",
    ],
    specifications: {
      Brand: "Glamora Fashion",
      Material: "Premium Polyester Blend",
      Care: "Dry clean only",
      Fit: "Regular",
      Occasion: "Evening/Formal",
    },
    descriptionAr:
      "فستان سواريه أنيق مثالي للمناسبات الخاصة. مصنوع من قماش فاخر مع اهتمام كبير بالتفاصيل.",
    featuresAr: [
      "قماش فاخر عالي الجودة",
      "تصميم أنيق بقَصّة مميزة",
      "مثالي للمناسبات الخاصة",
      "متوفر بعدة مقاسات",
      "خياطة احترافية",
    ],
    specificationsAr: {
      "العلامة": "جلوورا فاشن",
      "الخامة": "مزيج بوليستر فاخر",
      "العناية": "تنظيف جاف فقط",
      "القَصّة": "عادية",
      "المناسبة": "مسائي / رسمي",
    },
  },
  {
    id: 2,
    slug: "casual-denim-jacket",
    name: "Casual Denim Jacket",
    nameAr: "جاكيت جينز كاجوال",
    price: 65.99,
    originalPrice: 89.99,
    rating: 4.7,
    reviews: 134,
    image: "/denim-jacket-casual-blue.webp",
    badge: "New",
    discount: "27%",
    category: "fashion",
    categoryLabel: "Fashion & Clothing",
    bestSeller: true,
  },
  {
    id: 3,
    slug: "summer-floral-dress",
    name: "Summer Floral Dress",
    nameAr: "فستان صيفي بالورود",
    price: 45.99,
    originalPrice: 69.99,
    rating: 4.8,
    reviews: 156,
    image: "/summer-floral-dress-colorful.webp",
    badge: "Popular",
    discount: "34%",
    category: "fashion",
    categoryLabel: "Fashion & Clothing",
    bestSeller: true,
  },
  {
    id: 4,
    slug: "business-suit-set",
    name: "Business Suit Set",
    nameAr: "طقم بدلة رسمية",
    price: 199.99,
    originalPrice: 299.99,
    rating: 4.6,
    reviews: 67,
    image: "/business-suit-professional-navy.webp",
    badge: "Premium",
    discount: "33%",
    category: "fashion",
    categoryLabel: "Fashion & Clothing",
    bestSeller: true,
  },
  {
    id: 5,
    slug: "casual-tshirt-pack",
    name: "Casual T-Shirt Pack",
    nameAr: "طقم تيشيرتات قطن",
    price: 29.99,
    originalPrice: 45.99,
    rating: 4.5,
    reviews: 203,
    image: "/casual-tshirt-pack-cotton.webp",
    badge: "Value Pack",
    discount: "35%",
    category: "fashion",
    categoryLabel: "Fashion & Clothing",
    bestSeller: true,
  },
  {
    id: 6,
    slug: "designer-handbag",
    name: "Designer Handbag",
    nameAr: "شنطة يد جلد فاخرة",
    price: 149.99,
    originalPrice: 199.99,
    rating: 4.8,
    reviews: 89,
    image: "/designer-handbag-leather-brown.webp",
    badge: "Luxury",
    discount: "25%",
    category: "fashion",
    categoryLabel: "Fashion & Clothing",
    bestSeller: true,
  },
]

export const electronicsProducts: Product[] = [
  {
    id: 1,
    slug: "wireless-bluetooth-headphones",
    name: "Wireless Bluetooth Headphones",
    nameAr: "سماعات بلوتوث لاسلكية",
    price: 129.99,
    originalPrice: 179.99,
    rating: 4.8,
    reviews: 245,
    image: "/wireless-bluetooth-headphones-black.webp",
    badge: "Best Seller",
    discount: "28%",
    category: "electronics",
    categoryLabel: "Electronics",
    bestSeller: true,
  },
  {
    id: 2,
    slug: "4k-smart-tv-55-inch",
    name: "4K Smart TV 55 inch",
    nameAr: "تلفزيون ذكي 4K مقاس ٥٥ بوصة",
    price: 599.99,
    originalPrice: 799.99,
    rating: 4.7,
    reviews: 156,
    image: "/4k-smart-tv-55-inch-display.webp",
    badge: "Popular",
    discount: "25%",
    category: "electronics",
    categoryLabel: "Electronics",
    bestSeller: true,
  },
  {
    id: 3,
    slug: "gaming-mechanical-keyboard",
    name: "Gaming Mechanical Keyboard",
    nameAr: "كيبورد ميكانيكي للألعاب",
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.9,
    reviews: 189,
    image: "/gaming-mechanical-keyboard-rgb.webp",
    badge: "Gaming",
    discount: "31%",
    category: "electronics",
    categoryLabel: "Electronics",
    bestSeller: true,
  },
  {
    id: 4,
    slug: "smartphone-pro-max",
    name: "Smartphone Pro Max",
    nameAr: "هاتف سمارت برو ماكس",
    price: 899.99,
    originalPrice: 1199.99,
    rating: 4.6,
    reviews: 334,
    image: "/smartphone-pro-max-latest.webp",
    badge: "Flagship",
    discount: "25%",
    category: "electronics",
    categoryLabel: "Electronics",
    bestSeller: true,
  },
  {
    id: 5,
    slug: "wireless-charging-pad",
    name: "Wireless Charging Pad",
    nameAr: "شاحن لاسلكي سريع",
    price: 39.99,
    originalPrice: 59.99,
    rating: 4.5,
    reviews: 123,
    image: "/wireless-charging-pad-fast.webp",
    badge: "Convenient",
    discount: "33%",
    category: "electronics",
    categoryLabel: "Electronics",
    bestSeller: true,
  },
  {
    id: 6,
    slug: "laptop-gaming-pro",
    name: "Laptop Gaming Pro",
    nameAr: "لابتوب للألعاب",
    price: 1299.99,
    originalPrice: 1699.99,
    rating: 4.8,
    reviews: 87,
    image: "/laptop-gaming-pro-performance.webp",
    badge: "High Performance",
    discount: "24%",
    category: "electronics",
    categoryLabel: "Electronics",
    bestSeller: true,
  },
  {
    id: 7,
    slug: "fitness-smartwatch",
    name: "Fitness Smartwatch",
    nameAr: "ساعة ذكية رياضية",
    price: 89,
    originalPrice: 119,
    rating: 4.6,
    reviews: 267,
    image: "/modern-fitness-smartwatch.webp",
    discount: "25%",
    category: "electronics",
    categoryLabel: "Electronics",
    featuredOnly: true,
  },
]

export const allProducts: Product[] = [...makeupProducts, ...fashionProducts, ...electronicsProducts]

export const productsByCategory: Record<Category, Product[]> = {
  makeup: makeupProducts,
  fashion: fashionProducts,
  electronics: electronicsProducts,
}

/** Products shown in a category page grid (featured-only items stay on the home page). */
export function gridProducts(category: Category): Product[] {
  return productsByCategory[category].filter((p) => !p.featuredOnly)
}

/** Products shown in the "Best Sellers" strip on a category page. */
export function bestSellerProducts(category: Category): Product[] {
  return productsByCategory[category].filter((p) => p.bestSeller)
}

export const featuredProductSlugs = [
  "luxury-skincare-set",
  "gaming-mechanical-keyboard",
  "designer-handbag",
  "fitness-smartwatch",
  "wireless-charging-pad",
]

export const featuredProducts: Product[] = featuredProductSlugs
  .map((slug) => allProducts.find((p) => p.slug === slug))
  .filter((p): p is Product => Boolean(p))

// The product page used to accept /product/1 and /product/2. Keep those working.
const legacyIds: Record<string, string> = {
  "1": "matte-liquid-lipstick",
  "2": "designer-evening-dress",
}

export function getProduct(slugOrId: string): Product | undefined {
  const key = decodeURIComponent(slugOrId)
  return allProducts.find((p) => p.slug === key) ?? allProducts.find((p) => p.slug === legacyIds[key])
}

export function getProductImages(product: Product): string[] {
  return product.images && product.images.length > 0 ? product.images : [product.image]
}

export const categoryLabelsAr: Record<Category, string> = {
  makeup: "مكياج وجمال",
  fashion: "أزياء وملابس",
  electronics: "إلكترونيات",
}

type LocaleLike = "en" | "ar"

export function productName(product: Product, locale: LocaleLike): string {
  return locale === "ar" ? product.nameAr : product.name
}

export function productDescription(product: Product, locale: LocaleLike): string | undefined {
  return locale === "ar" ? product.descriptionAr ?? product.description : product.description
}

export function productCategoryLabel(product: Product, locale: LocaleLike): string {
  return locale === "ar" ? categoryLabelsAr[product.category] : product.categoryLabel
}

export function productFeatures(product: Product, locale: LocaleLike): string[] | undefined {
  return locale === "ar" ? product.featuresAr ?? product.features : product.features
}

export function productSpecifications(
  product: Product,
  locale: LocaleLike,
): Record<string, string> | undefined {
  return locale === "ar" ? product.specificationsAr ?? product.specifications : product.specifications
}

const badgeLabelsAr: Record<string, string> = {
  "Best Seller": "الأكثر مبيعاً",
  New: "جديد",
  Sale: "تخفيض",
  Popular: "الأكثر رواجاً",
  Trending: "الأكثر طلباً",
  Premium: "متميز",
  Luxury: "فاخر",
  "Editor's Choice": "اختيار المحرر",
  Flagship: "الأفضل في فئته",
  Gaming: "للألعاب",
  "High Performance": "أداء عالي",
  Convenient: "عملي",
  "Value Pack": "باكج موفّر",
}

export function productBadge(product: Product, locale: LocaleLike): string | undefined {
  if (!product.badge) return undefined
  if (locale !== "ar") return product.badge
  return badgeLabelsAr[product.badge] ?? product.badge
}
