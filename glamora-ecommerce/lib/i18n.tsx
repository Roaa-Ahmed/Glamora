"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

export type Locale = "en" | "ar"

export interface HeroSlideCopy {
  subtitle: string
  title: string
  description: string
  cta: string
}

export interface CategoryCopy {
  name: string
  description: string
  count: string
}

export interface TestimonialCopy {
  title: string
  review: string
}

export interface PromoCardCopy {
  eyebrow: string
  title1: string
  title2: string
  body: string
  cta: string
}

const en = {
  langLabel: "English",
  announcement: "✨ Free shipping on orders over $50 • 30-day returns • New arrivals daily!",
  nav: {
    home: "Home",
    shop: "Shop",
    categories: "Categories",
    products: "Products",
    topDeals: "Top Deals",
    search: "Search products...",
    signIn: "Sign in",
  },
  a11y: {
    wishlist: "Wishlist",
    cart: "Cart",
    menu: "Menu",
    signIn: "Sign in",
    previousSlide: "Previous slide",
    nextSlide: "Next slide",
    goToSlide: "Go to slide",
    toggleTheme: "Toggle dark mode",
    toggleLanguage: "Switch to Arabic",
    decreaseQuantity: "Decrease quantity",
    increaseQuantity: "Increase quantity",
    addToWishlist: "Add to wishlist",
  },
  hero: [
    {
      subtitle: "BEAUTY ESSENTIALS",
      title: "Premium Makeup Collection",
      description: "Discover our curated selection of premium cosmetics",
      cta: "Shop Beauty",
    },
    {
      subtitle: "STYLE & FASHION",
      title: "Latest Fashion Trends",
      description: "Elevate your wardrobe with our trending pieces",
      cta: "Shop Fashion",
    },
    {
      subtitle: "TECH INNOVATION",
      title: "Smart Electronics",
      description: "Experience the future with our cutting-edge devices",
      cta: "Shop Tech",
    },
    {
      subtitle: "ACTIVE LIFESTYLE",
      title: "Sports & Fitness",
      description: "Gear up for your fitness journey",
      cta: "Shop Sports",
    },
  ] as HeroSlideCopy[],
  categoriesSection: { eyebrow: "OUR STORE", title: "Shop by Categories" },
  categories: [
    {
      name: "Makeup & Beauty",
      description: "Discover premium cosmetics and beauty essentials",
      count: "150+ Products",
    },
    {
      name: "Fashion & Clothing",
      description: "Trendy fashion for every style and occasion",
      count: "300+ Products",
    },
    {
      name: "Electronics",
      description: "Latest tech gadgets and electronic devices",
      count: "200+ Products",
    },
  ] as CategoryCopy[],
  featured: { eyebrow: "FEATURED", title: "Featured Products", view: "View product" },
  bestSellers: { eyebrow: "TRENDING NOW", view: "View product" },
  promoBanner: {
    eyebrow: "HURRY! LIMITED TIME OFFER",
    title1: "Unique Collections",
    title2: "Made with Care",
    body: "Discover our exclusive range of premium products crafted with attention to detail and designed to elevate your lifestyle",
    primary: "Discover Now",
    secondary: "View Collection",
  },
  promoCards: [
    {
      eyebrow: "SAVE MORE, SHOP NOW!",
      title1: "Premium Quality,",
      title2: "Made With Love",
      body: "Handcrafted with care, made with love, for you and your loved ones",
      cta: "Discover Now",
    },
    {
      eyebrow: "LIMITED TIME OFFER",
      title1: "Perfect Gift",
      title2: "Ideas for Friends",
      body: "Unique handmade, perfect for friends you love",
      cta: "Discover Now",
    },
  ] as PromoCardCopy[],
  newsletter: {
    eyebrow: "HANDMADE ART",
    title1: "Get The Special Gift in",
    title2: "Your Side Pocket",
    body: "Subscribe to our newsletter and get exclusive offers, new product updates, and special discounts delivered to your inbox.",
    placeholder: "Your email address",
    cta: "Subscribe",
  },
  testimonials: {
    eyebrow: "TESTIMONIALS",
    title: "What Clients Say",
    items: [
      {
        title: "Great For Quick Shopping",
        review:
          "Absolutely loved my Glamora experience! Beautiful products, unique designs, and high-quality. It's a perfect addition to my daily routine.",
      },
      {
        title: "Ideal For Premium Quality",
        review:
          "Ordering took two minutes and the packaging arrived in perfect condition. The quality is a step above what I expected for the price.",
      },
      {
        title: "Quick And Easy Shopping",
        review:
          "I found exactly what I was looking for, checkout was simple, and delivery was faster than promised. I'll be back for gifts.",
      },
    ] as TestimonialCopy[],
  },
  footer: {
    about:
      "Your ultimate destination for premium products across makeup, fashion, electronics, and sports. Discover quality and style in every purchase.",
    quickLinksTitle: "Quick Links",
    quickLinks: [
      "About Us",
      "Contact",
      "FAQ",
      "Shipping Info",
      "Returns",
      "Size Guide",
      "Track Order",
      "Gift Cards",
    ],
    categoriesTitle: "Categories",
    categories: ["Makeup & Beauty", "Fashion & Clothing", "Electronics", "All products"],
    stayConnected: "Stay Connected",
    newsletterLabel: "Subscribe to our newsletter",
    newsletterPlaceholder: "Enter your email",
    newsletterCta: "Subscribe",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    cookies: "Cookie Policy",
    rights: "© {year} Glamora. All rights reserved.",
  },
  product: {
    home: "Home",
    quantity: "Quantity:",
    inStock: "{count} in stock",
    addToCart: "Add to Cart",
    addedToCart: "Added to cart",
    keyFeatures: "Key Features:",
    securePayment: "Secure Payment",
    freeShipping: "Free Shipping",
    easyReturns: "Easy Returns",
    tabSpecifications: "Specifications",
    tabReviews: "Reviews",
    tabShipping: "Shipping & Returns",
    productSpecs: "Product Specifications",
    customerReviews: "Customer Reviews",
    reviewsSoon: "Reviews feature coming soon...",
    shippingTitle: "Shipping & Returns",
    shippingInfo: "Shipping Information",
    shippingInfoBody: "Free standard shipping on orders over $50. Express shipping available.",
    returnPolicy: "Return Policy",
    returnPolicyBody: "30-day return policy. Items must be in original condition.",
    notFound: "Product Not Found",
    backHome: "Back to Home",
    category: "Category:",
    rating: "Rating:",
    availability: "Availability:",
    inStockLabel: "In stock",
    reviewsLabel: "{count} reviews",
  },
  categoryPage: {
    shopNow: "Shop Now",
    productsTitle: {
      makeup: "Makeup & Beauty Products",
      fashion: "Fashion & Clothing Products",
      electronics: "Electronics Products",
    },
    productsSubtitle: {
      makeup: "Discover our premium collection of makeup and beauty products for every occasion",
      fashion: "Discover our premium collection of fashion pieces for every occasion",
      electronics: "Discover our latest tech gadgets and devices for work, play and everything between",
    },
    bestTitle: {
      makeup: "Best Sellers in Makeup & Beauty",
      fashion: "Best Sellers in Fashion & Clothing",
      electronics: "Best Sellers in Electronics",
    },
    hero: {
      makeup: [
        {
          subtitle: "LUXURY BEAUTY",
          title: "Premium Lipstick Collection",
          description: "Discover our exclusive range of long-lasting lipsticks",
          cta: "Shop Now",
        },
        {
          subtitle: "BEAUTY TOOLS",
          title: "Professional Makeup Brushes",
          description: "Professional-grade brushes for flawless application",
          cta: "Shop Now",
        },
        {
          subtitle: "GLOWING SKIN",
          title: "Skincare Essentials",
          description: "Complete skincare routine for radiant skin",
          cta: "Shop Now",
        },
      ] as HeroSlideCopy[],
      fashion: [
        {
          subtitle: "TRENDY STYLES",
          title: "Summer Fashion Collection",
          description: "Discover the latest fashion trends for every season",
          cta: "Shop Now",
        },
        {
          subtitle: "ELEGANT WEAR",
          title: "Designer Dresses",
          description: "Premium designer dresses for special occasions",
          cta: "Shop Now",
        },
        {
          subtitle: "URBAN STYLE",
          title: "Casual Streetwear",
          description: "Comfortable and stylish everyday clothing",
          cta: "Shop Now",
        },
      ] as HeroSlideCopy[],
      electronics: [
        {
          subtitle: "CUTTING EDGE",
          title: "Latest Tech Gadgets",
          description: "Discover the newest technology and electronic devices",
          cta: "Shop Now",
        },
        {
          subtitle: "CONNECTED LIVING",
          title: "Smart Home Solutions",
          description: "Transform your home with smart technology",
          cta: "Shop Now",
        },
        {
          subtitle: "GAMING ZONE",
          title: "Gaming Equipment",
          description: "Professional gaming gear for ultimate performance",
          cta: "Shop Now",
        },
      ] as HeroSlideCopy[],
    },
  },
  cart: {
    title: "Your Cart",
    empty: "Your cart is empty.",
    emptyHint: "Add a few pieces and they will show up here.",
    emptyCta: "Start shopping",
    quantity: "Quantity",
    remove: "Remove",
    subtotal: "Subtotal",
    shipping: "Shipping",
    free: "Free",
    total: "Total",
    checkout: "Checkout",
    continue: "Continue shopping",
    clear: "Clear cart",
    freeShippingHint: "Add {amount} more for free shipping",
    freeShippingReached: "You unlocked free shipping",
    items: "{count} items",
    item: "{count} item",
    summary: "Order summary",
  },
  wishlist: {
    title: "Wishlist",
    empty: "Nothing saved yet.",
    emptyHint: "Tap the heart on any product to keep it here.",
    add: "Save to wishlist",
    remove: "Remove from wishlist",
    view: "View product",
    addToCart: "Add to cart",
  },
  checkout: {
    title: "Checkout",
    contact: "Contact details",
    shippingTitle: "Shipping address",
    payment: "Payment",
    fullName: "Full name",
    email: "Email",
    phone: "Phone",
    address: "Address",
    city: "City",
    postalCode: "Postal code",
    country: "Country",
    notes: "Order notes (optional)",
    standard: "Standard shipping",
    standardEta: "3-5 business days",
    express: "Express shipping",
    expressEta: "1-2 business days",
    card: "Credit / debit card",
    cod: "Cash on delivery",
    cardName: "Name on card",
    cardNumber: "Card number",
    expiry: "MM/YY",
    cvc: "CVC",
    demoNotice:
      "Demo checkout: no payment is processed and no card is charged. Card fields only check the format.",
    placeOrder: "Place order",
    orderSummary: "Order summary",
    backToCart: "Back to cart",
    required: "This field is required",
    invalidEmail: "Enter a valid email address",
    invalidPhone: "Enter a valid phone number",
    invalidCard: "Enter a 16 digit card number",
    emptyCart: "Your cart is empty, add something before checking out.",
  },
  order: {
    confirmed: "Order confirmed",
    thanks: "Thank you {name}, your order is confirmed.",
    number: "Order number",
    date: "Date",
    items: "Items",
    shipTo: "Ship to",
    paymentLabel: "Payment",
    cardLabel: "Card (demo)",
    codLabel: "Cash on delivery",
    backHome: "Back to home",
    notFound: "Order not found",
    notFoundHint: "We could not find this order in this browser.",
    emailNote: "A confirmation email would go to {email} once email is connected.",
  },
}

type Dict = typeof en

const ar: Dict = {
  langLabel: "العربية",
  announcement: "✨ شحن مجاني للطلبات فوق ٥٠ دولار • إرجاع خلال ٣٠ يوم • وصل حديثاً كل يوم!",
  nav: {
    home: "الرئيسية",
    shop: "المتجر",
    categories: "الأقسام",
    products: "المنتجات",
    topDeals: "أفضل العروض",
    search: "ابحثي عن منتجات...",
    signIn: "تسجيل الدخول",
  },
  a11y: {
    wishlist: "المفضلة",
    cart: "السلة",
    menu: "القائمة",
    signIn: "تسجيل الدخول",
    previousSlide: "الشريحة السابقة",
    nextSlide: "الشريحة التالية",
    goToSlide: "اذهبي إلى الشريحة",
    toggleTheme: "تبديل الوضع الليلي",
    toggleLanguage: "التبديل إلى الإنجليزية",
    decreaseQuantity: "تقليل الكمية",
    increaseQuantity: "زيادة الكمية",
    addToWishlist: "أضيفي إلى المفضلة",
  },
  hero: [
    {
      subtitle: "أساسيات الجمال",
      title: "مجموعة مكياج فاخرة",
      description: "اكتشفي تشكيلتنا المختارة من مستحضرات التجميل الفاخرة",
      cta: "تسوقي الجمال",
    },
    {
      subtitle: "الأناقة والموضة",
      title: "أحدث صيحات الموضة",
      description: "ارقي خزانتك بقطعنا الرائجة",
      cta: "تسوقي الموضة",
    },
    {
      subtitle: "ابتكار تقني",
      title: "إلكترونيات ذكية",
      description: "جرّبي المستقبل مع أجهزتنا المتطورة",
      cta: "تسوقي التقنية",
    },
    {
      subtitle: "حياة نشطة",
      title: "الرياضة واللياقة",
      description: "تجهيزي لرحلتك الرياضية",
      cta: "تسوقي الرياضة",
    },
  ],
  categoriesSection: { eyebrow: "متجرنا", title: "تسوقي حسب القسم" },
  categories: [
    {
      name: "مكياج وجمال",
      description: "اكتشفي مستحضرات تجميل وأساسيات جمال فاخرة",
      count: "+١٥٠ منتج",
    },
    {
      name: "أزياء وملابس",
      description: "أزياء عصرية لكل ستايل ومناسبة",
      count: "+٣٠٠ منتج",
    },
    {
      name: "إلكترونيات",
      description: "أحدث الأجهزة والأدوات الإلكترونية",
      count: "+٢٠٠ منتج",
    },
  ],
  featured: { eyebrow: "مميزة", title: "منتجات مميزة", view: "عرض المنتج" },
  bestSellers: { eyebrow: "الأكثر رواجاً", view: "عرض المنتج" },
  promoBanner: {
    eyebrow: "عرض لفترة محدودة",
    title1: "تشكيلات فريدة",
    title2: "مصنوعة بعناية",
    body: "اكتشفي مجموعتنا الحصرية من المنتجات الفاخرة المصنوعة باهتمام بالتفاصيل، والمصممة لترتقي بأسلوب حياتك",
    primary: "اكتشفي الآن",
    secondary: "شاهدي المجموعة",
  },
  promoCards: [
    {
      eyebrow: "وفري أكثر، تسوقي الآن!",
      title1: "جودة عالية،",
      title2: "مصنوعة بحب",
      body: "مصنوعة يدوياً بعناية، لك ولمن تحبين",
      cta: "اكتشفي الآن",
    },
    {
      eyebrow: "عرض لفترة محدودة",
      title1: "أفكار هدايا",
      title2: "مثالية لأصدقائك",
      body: "قطعة فريدة مصنوعة يدوياً، مثالية لمن تحبين",
      cta: "اكتشفي الآن",
    },
  ],
  newsletter: {
    eyebrow: "فن مصنوع يدوياً",
    title1: "خلي الهدية المميزة",
    title2: "في متناول يدك",
    body: "اشتركي في نشرتنا واحصلي على عروض حصرية وتحديثات المنتجات الجديدة وخصومات خاصة في بريدك.",
    placeholder: "بريدك الإلكتروني",
    cta: "اشتراك",
  },
  testimonials: {
    eyebrow: "آراء العملاء",
    title: "ماذا يقول عملاؤنا",
    items: [
      {
        title: "رائعة للتسوق السريع",
        review: "تجربة جلوورا كانت ممتازة! منتجات جميلة وتصاميم فريدة وجودة عالية. أصبحت جزءاً من روتيني اليومي.",
      },
      {
        title: "مثالية للجودة العالية",
        review: "الطلب أخذ دقيقتين والتغليف وصل بحالة ممتازة. الجودة أعلى مما توقعت مقابل السعر.",
      },
      {
        title: "تسوق سريع وسهل",
        review: "وجدت بالضبط ما كنت أبحث عنه، والدفع كان بسيطاً، والتوصيل أسرع من المتوقع. سأعود للهدايا.",
      },
    ],
  },
  footer: {
    about: "وجهتك الأولى للمنتجات الفاخرة في المكياج والأزياء والإلكترونيات والرياضة. اكتشفي الجودة والأناقة في كل عملية شراء.",
    quickLinksTitle: "روابط سريعة",
    quickLinks: [
      "من نحن",
      "اتصلي بنا",
      "الأسئلة الشائعة",
      "معلومات الشحن",
      "الإرجاع",
      "دليل المقاسات",
      "تتبع الطلب",
      "بطاقات الهدايا",
    ],
    categoriesTitle: "الأقسام",
    categories: ["مكياج وجمال", "أزياء وملابس", "إلكترونيات", "كل المنتجات"],
    stayConnected: "تواصلي معنا",
    newsletterLabel: "اشتركي في نشرتنا",
    newsletterPlaceholder: "أدخلي بريدك الإلكتروني",
    newsletterCta: "اشتراك",
    privacy: "سياسة الخصوصية",
    terms: "شروط الخدمة",
    cookies: "سياسة الكوكيز",
    rights: "© {year} جلوورا. جميع الحقوق محفوظة.",
  },
  product: {
    home: "الرئيسية",
    quantity: "الكمية:",
    inStock: "{count} متوفر",
    addToCart: "أضيفي إلى السلة",
    addedToCart: "تمت الإضافة",
    keyFeatures: "المميزات الرئيسية:",
    securePayment: "دفع آمن",
    freeShipping: "شحن مجاني",
    easyReturns: "إرجاع سهل",
    tabSpecifications: "المواصفات",
    tabReviews: "التقييمات",
    tabShipping: "الشحن والإرجاع",
    productSpecs: "مواصفات المنتج",
    customerReviews: "تقييمات العملاء",
    reviewsSoon: "خاصية التقييمات قريباً...",
    shippingTitle: "الشحن والإرجاع",
    shippingInfo: "معلومات الشحن",
    shippingInfoBody: "شحن قياسي مجاني للطلبات فوق ٥٠ دولار. يتوفر شحن سريع.",
    returnPolicy: "سياسة الإرجاع",
    returnPolicyBody: "إرجاع خلال ٣٠ يوم. يجب أن تكون المنتجات بحالتها الأصلية.",
    notFound: "المنتج غير موجود",
    backHome: "العودة للرئيسية",
    category: "القسم:",
    rating: "التقييم:",
    availability: "التوفر:",
    inStockLabel: "متوفر",
    reviewsLabel: "{count} تقييم",
  },
  categoryPage: {
    shopNow: "تسوقي الآن",
    productsTitle: {
      makeup: "منتجات المكياج والجمال",
      fashion: "منتجات الأزياء والملابس",
      electronics: "المنتجات الإلكترونية",
    },
    productsSubtitle: {
      makeup: "اكتشفي مجموعتنا الفاخرة من منتجات المكياج والجمال لكل مناسبة",
      fashion: "اكتشفي مجموعتنا الفاخرة من قطع الأزياء لكل مناسبة",
      electronics: "اكتشفي أحدث الأجهزة والأدوات الإلكترونية للعمل واللعب وكل ما بينهما",
    },
    bestTitle: {
      makeup: "الأكثر مبيعاً في المكياج والجمال",
      fashion: "الأكثر مبيعاً في الأزياء والملابس",
      electronics: "الأكثر مبيعاً في الإلكترونيات",
    },
    hero: {
      makeup: [
        {
          subtitle: "جمال فاخر",
          title: "مجموعة أحمر شفاه فاخرة",
          description: "اكتشفي تشكيلتنا الحصرية من أحمر الشفاه طويل الثبات",
          cta: "تسوقي الآن",
        },
        {
          subtitle: "أدوات تجميل",
          title: "فرش مكياج احترافية",
          description: "فرش بمستوى احترافي لتطبيق مثالي",
          cta: "تسوقي الآن",
        },
        {
          subtitle: "بشرة متوهجة",
          title: "أساسيات العناية بالبشرة",
          description: "روتين عناية كامل لبشرة مشرقة",
          cta: "تسوقي الآن",
        },
      ],
      fashion: [
        {
          subtitle: "ستايل عصري",
          title: "تشكيلة صيفية",
          description: "اكتشفي أحدث صيحات الموضة لكل موسم",
          cta: "تسوقي الآن",
        },
        {
          subtitle: "أناقة راقية",
          title: "فساتين مصممين",
          description: "فساتين فاخرة من تصميم مميز للمناسبات الخاصة",
          cta: "تسوقي الآن",
        },
        {
          subtitle: "ستايل الشارع",
          title: "ملابس كاجوال",
          description: "ملابس يومية مريحة وأنيقة",
          cta: "تسوقي الآن",
        },
      ],
      electronics: [
        {
          subtitle: "أحدث التقنيات",
          title: "أحدث الأجهزة",
          description: "اكتشفي أحدث التقنيات والأجهزة الإلكترونية",
          cta: "تسوقي الآن",
        },
        {
          subtitle: "منزل متصل",
          title: "حلول المنزل الذكي",
          description: "حوّلي منزلك بتقنيات ذكية",
          cta: "تسوقي الآن",
        },
        {
          subtitle: "عالم الألعاب",
          title: "تجهيزات الألعاب",
          description: "معدات ألعاب احترافية لأفضل أداء",
          cta: "تسوقي الآن",
        },
      ],
    },
  },
  cart: {
    title: "سلة التسوق",
    empty: "سلتك فاضية.",
    emptyHint: "أضيفي كم قطعة وهتظهر هنا.",
    emptyCta: "ابدئي التسوق",
    quantity: "الكمية",
    remove: "حذف",
    subtotal: "المجموع الفرعي",
    shipping: "الشحن",
    free: "مجاني",
    total: "الإجمالي",
    checkout: "إتمام الشراء",
    continue: "متابعة التسوق",
    clear: "تفريغ السلة",
    freeShippingHint: "أضيفي {amount} للحصول على شحن مجاني",
    freeShippingReached: "حصلتي على شحن مجاني",
    items: "{count} منتج",
    item: "{count} منتج",
    summary: "ملخص الطلب",
  },
  wishlist: {
    title: "المفضلة",
    empty: "لا يوجد شيء محفوظ بعد.",
    emptyHint: "اضغطي على القلب في أي منتج ليظهر هنا.",
    add: "أضيفي إلى المفضلة",
    remove: "إزالة من المفضلة",
    view: "عرض المنتج",
    addToCart: "أضيفي إلى السلة",
  },
  checkout: {
    title: "إتمام الشراء",
    contact: "بيانات التواصل",
    shippingTitle: "عنوان الشحن",
    payment: "الدفع",
    fullName: "الاسم الكامل",
    email: "البريد الإلكتروني",
    phone: "رقم الهاتف",
    address: "العنوان",
    city: "المدينة",
    postalCode: "الرمز البريدي",
    country: "الدولة",
    notes: "ملاحظات على الطلب (اختياري)",
    standard: "شحن قياسي",
    standardEta: "٣-٥ أيام عمل",
    express: "شحن سريع",
    expressEta: "١-٢ يوم عمل",
    card: "بطاقة ائتمان / خصم",
    cod: "الدفع عند الاستلام",
    cardName: "الاسم على البطاقة",
    cardNumber: "رقم البطاقة",
    expiry: "شهر/سنة",
    cvc: "CVC",
    demoNotice: "نسخة تجريبية: مفيش أي عملية دفع حقيقية ومفيش بطاقة بتتخصم. حقول البطاقة بتتحقق من الصيغة بس.",
    placeOrder: "تأكيد الطلب",
    orderSummary: "ملخص الطلب",
    backToCart: "العودة للسلة",
    required: "هذا الحقل مطلوب",
    invalidEmail: "أدخلي بريداً إلكترونياً صحيحاً",
    invalidPhone: "أدخلي رقم هاتف صحيح",
    invalidCard: "أدخلي رقم بطاقة مكون من ١٦ رقماً",
    emptyCart: "سلتك فاضية، أضيفي منتجات قبل إتمام الشراء.",
  },
  order: {
    confirmed: "تم تأكيد الطلب",
    thanks: "شكراً {name}، طلبك اتأكد.",
    number: "رقم الطلب",
    date: "التاريخ",
    items: "المنتجات",
    shipTo: "الشحن إلى",
    paymentLabel: "طريقة الدفع",
    cardLabel: "بطاقة (تجريبي)",
    codLabel: "الدفع عند الاستلام",
    backHome: "العودة للرئيسية",
    notFound: "الطلب غير موجود",
    notFoundHint: "مش لاقيين الطلب ده في المتصفح.",
    emailNote: "هيتبعت إيميل تأكيد على {email} بعد ربط البريد.",
  },
}

const dictionaries: Record<Locale, Dict> = { en, ar }

interface I18nValue {
  locale: Locale
  dir: "ltr" | "rtl"
  isRtl: boolean
  t: Dict
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
}

const I18nContext = createContext<I18nValue>({
  locale: "en",
  dir: "ltr",
  isRtl: false,
  t: en,
  setLocale: () => {},
  toggleLocale: () => {},
})

const STORAGE_KEY = "glamora-locale"

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en")

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === "ar" || saved === "en") {
      setLocaleState(saved)
    }
  }, [])

  useEffect(() => {
    const dir = locale === "ar" ? "rtl" : "ltr"
    document.documentElement.lang = locale
    document.documentElement.dir = dir
    window.localStorage.setItem(STORAGE_KEY, locale)
  }, [locale])

  const setLocale = useCallback((next: Locale) => setLocaleState(next), [])
  const toggleLocale = useCallback(
    () => setLocaleState((current) => (current === "ar" ? "en" : "ar")),
    [],
  )

  const value = useMemo<I18nValue>(
    () => ({
      locale,
      dir: locale === "ar" ? "rtl" : "ltr",
      isRtl: locale === "ar",
      t: dictionaries[locale],
      setLocale,
      toggleLocale,
    }),
    [locale, setLocale, toggleLocale],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}
