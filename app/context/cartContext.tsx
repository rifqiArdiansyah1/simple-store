"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export const CartContext = createContext<any>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<any[]>([])

  // Add product to cart
  const addToCart = (product: any) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id)
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  // Update quantity
  const updateQty = (productId: any, qty: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, qty } : item
      )
    )
  }

  // Remove item
  const removeItem = (productId: any) => {
    setCart((prev) => prev.filter((item) => item.id !== productId))
  }

  // Total price
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQty,
        removeItem,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
