"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-indigo-600">
          Simple<span className="text-gray-900 dark:text-white">Store</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          <Link href="/" className="hover:text-indigo-600 transition-colors">
            Home
          </Link>
          <Link href="#products" className="hover:text-indigo-600 transition-colors">
            Products
          </Link>
          <Link href="/about" className="hover:text-indigo-600 transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-indigo-600 transition-colors">
            Contact
          </Link>
          <Link href="/cart" className="hover:text-indigo-600 transition-colors">
            <Button>
              <ShoppingCart className="h-5 w-5" />
            </Button>
          </Link>
          {/* <Button variant="outline" size="icon">
            
          </Button> */}
        </div>
        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center space-y-1"
        >
          <span className="block w-6 h-0.5 bg-gray-800 dark:bg-gray-200"></span>
          <span className="block w-6 h-0.5 bg-gray-800 dark:bg-gray-200"></span>
          <span className="block w-6 h-0.5 bg-gray-800 dark:bg-gray-200"></span>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t">
          <div className="flex flex-col p-4 space-y-3 text-sm">
            <Link href="/" className="hover:text-indigo-600" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link href="/products" className="hover:text-indigo-600" onClick={() => setIsOpen(false)}>
              Products
            </Link>
            <Link href="/about" className="hover:text-indigo-600" onClick={() => setIsOpen(false)}>
              About
            </Link>
            <Link href="/contact" className="hover:text-indigo-600" onClick={() => setIsOpen(false)}>
              Contact
            </Link>
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
              onClick={() => setIsOpen(false)}
            >
              <ShoppingCart className="h-4 w-4" /> Cart
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}
