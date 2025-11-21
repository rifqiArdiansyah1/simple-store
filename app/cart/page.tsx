"use client"

import { useCart } from "../context/cartContext"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

type CartItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
  imageUrl: string;
};

export default function CartPage() {
  const { cart, total, updateQty, removeItem } = useCart()

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-10">Your Cart</h1>

      {cart.length === 0 ? (
        <>
          <p className="text-gray-500 mb-6">Your cart is currently empty.</p>
          <Button asChild>
            <Link href="/#product">Go Shopping</Link>
          </Button>
        </>
      ) : (
        <div className="space-y-6">
          {cart.map((item: CartItem) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b pb-6"
            >
              {/* Product Info */}
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover rounded-md"
                  />
                </div>

                <div>
                  <h2 className="font-semibold text-lg">{item.name}</h2>
                  <p className="text-gray-600 text-sm">
                    ${item.price.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-3">
                <button
                  className="px-3 py-1 border rounded-md"
                  onClick={() =>
                    updateQty(item.id, Math.max(1, item.qty - 1))
                  }
                >
                  -
                </button>

                <span className="w-8 text-center">{item.qty}</span>

                <button
                  className="px-3 py-1 border rounded-md"
                  onClick={() => updateQty(item.id, item.qty + 1)}
                >
                  +
                </button>
              </div>

              <div className="flex items-center gap-6">
                <p className="font-semibold">
                  ${(item.price * item.qty).toFixed(2)}
                </p>

                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:underline text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* Total & Checkout */}
          <div className="text-right mt-10">
            <p className="text-2xl font-semibold mb-4">
              Total: ${total.toFixed(2)}
            </p>
            <Button size="lg" className="bg-indigo-600 text-white">
              Proceed to Checkout
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
