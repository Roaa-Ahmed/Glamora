"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { allProducts, type Product } from "@/lib/products"

export interface CartLine {
  slug: string
  quantity: number
}

export interface ResolvedLine extends CartLine {
  product: Product
  lineTotal: number
}

export interface OrderCustomer {
  fullName: string
  email: string
  phone: string
  address: string
  city: string
  postalCode: string
  country: string
  notes: string
}

export interface OrderItem {
  slug: string
  name: string
  price: number
  quantity: number
  image: string
}

export interface Order {
  id: string
  createdAt: string
  items: OrderItem[]
  subtotal: number
  shipping: number
  total: number
  shippingMethod: "standard" | "express"
  paymentMethod: "card" | "cod"
  customer: OrderCustomer
  status: "confirmed"
}

interface StoreState {
  cart: CartLine[]
  wishlist: string[]
  orders: Order[]
}

const EMPTY: StoreState = { cart: [], wishlist: [], orders: [] }
const STORAGE_KEY = "glamora-store-v1"
export const FREE_SHIPPING_THRESHOLD = 50
export const EXPRESS_SHIPPING = 12

interface StoreValue {
  hydrated: boolean
  cart: CartLine[]
  lines: ResolvedLine[]
  itemCount: number
  subtotal: number
  addItem: (slug: string, quantity?: number) => void
  setQuantity: (slug: string, quantity: number) => void
  removeItem: (slug: string) => void
  clearCart: () => void
  wishlist: string[]
  toggleWishlist: (slug: string) => void
  isWishlisted: (slug: string) => boolean
  wishlistProducts: Product[]
  orders: Order[]
  placeOrder: (input: {
    customer: OrderCustomer
    shippingMethod: Order["shippingMethod"]
    paymentMethod: Order["paymentMethod"]
    shipping: number
  }) => Order
  getOrder: (id: string) => Order | undefined
}

const StoreContext = createContext<StoreValue | null>(null)

function readState(): StoreState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw) as Partial<StoreState>
    return {
      cart: Array.isArray(parsed.cart) ? parsed.cart.filter((l) => l && typeof l.slug === "string") : [],
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist.filter((s) => typeof s === "string") : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
    }
  } catch {
    return EMPTY
  }
}

function newOrderId() {
  const random = Math.floor(Math.random() * 9000 + 1000)
  return `GLM-${new Date().getFullYear()}-${random}`
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoreState>(EMPTY)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setState(readState())
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state, hydrated])

  const addItem = useCallback((slug: string, quantity = 1) => {
    setState((current) => {
      const existing = current.cart.find((line) => line.slug === slug)
      const cart = existing
        ? current.cart.map((line) =>
            line.slug === slug ? { ...line, quantity: Math.min(99, line.quantity + quantity) } : line,
          )
        : [...current.cart, { slug, quantity: Math.max(1, Math.min(99, quantity)) }]
      return { ...current, cart }
    })
  }, [])

  const setQuantity = useCallback((slug: string, quantity: number) => {
    setState((current) => ({
      ...current,
      cart:
        quantity <= 0
          ? current.cart.filter((line) => line.slug !== slug)
          : current.cart.map((line) => (line.slug === slug ? { ...line, quantity: Math.min(99, quantity) } : line)),
    }))
  }, [])

  const removeItem = useCallback((slug: string) => {
    setState((current) => ({ ...current, cart: current.cart.filter((line) => line.slug !== slug) }))
  }, [])

  const clearCart = useCallback(() => setState((current) => ({ ...current, cart: [] })), [])

  const toggleWishlist = useCallback((slug: string) => {
    setState((current) => ({
      ...current,
      wishlist: current.wishlist.includes(slug)
        ? current.wishlist.filter((item) => item !== slug)
        : [...current.wishlist, slug],
    }))
  }, [])

  const lines = useMemo<ResolvedLine[]>(
    () =>
      state.cart
        .map((line) => {
          const product = allProducts.find((item) => item.slug === line.slug)
          if (!product) return null
          return { ...line, product, lineTotal: Math.round(product.price * line.quantity * 100) / 100 }
        })
        .filter((line): line is ResolvedLine => Boolean(line)),
    [state.cart],
  )

  const subtotal = useMemo(() => Math.round(lines.reduce((sum, line) => sum + line.lineTotal, 0) * 100) / 100, [lines])
  const itemCount = useMemo(() => lines.reduce((sum, line) => sum + line.quantity, 0), [lines])

  const placeOrder = useCallback<StoreValue["placeOrder"]>(
    ({ customer, shippingMethod, paymentMethod, shipping }) => {
      const order: Order = {
        id: newOrderId(),
        createdAt: new Date().toISOString(),
        items: lines.map((line) => ({
          slug: line.product.slug,
          name: line.product.name,
          price: line.product.price,
          quantity: line.quantity,
          image: line.product.image,
        })),
        subtotal,
        shipping,
        total: Math.round((subtotal + shipping) * 100) / 100,
        shippingMethod,
        paymentMethod,
        customer,
        status: "confirmed",
      }
      setState((current) => ({ ...current, cart: [], orders: [order, ...current.orders] }))
      return order
    },
    [lines, subtotal],
  )

  const value = useMemo<StoreValue>(
    () => ({
      hydrated,
      cart: state.cart,
      lines,
      itemCount,
      subtotal,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      wishlist: state.wishlist,
      toggleWishlist,
      isWishlisted: (slug: string) => state.wishlist.includes(slug),
      wishlistProducts: state.wishlist
        .map((slug) => allProducts.find((product) => product.slug === slug))
        .filter((product): product is Product => Boolean(product)),
      orders: state.orders,
      placeOrder,
      getOrder: (id: string) => state.orders.find((order) => order.id === id),
    }),
    [hydrated, state, lines, itemCount, subtotal, addItem, setQuantity, removeItem, clearCart, toggleWishlist, placeOrder],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error("useStore must be used inside StoreProvider")
  }
  return context
}
