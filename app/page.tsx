import Image from "next/image"
import { Button } from "@/components/ui/button"

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "High-quality over-ear headphones with noise cancellation.",
    price: 129.99,
    imageUrl: "/images/headphones.png",
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "Track your health and stay connected in style.",
    price: 199.99,
    imageUrl: "/images/smartwatch.jpg",
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    description: "RGB backlit keyboard with tactile feedback.",
    price: 89.99,
    imageUrl: "/images/keyboard.webp",
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-b from-indigo-50 to-white dark:from-indigo-900/20">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Welcome to <span className="text-indigo-600">Simple Store</span>
        </h1>
        <p className="text-gray-600 dark:text-gray-300 max-w-lg mb-6">
          Discover modern gadgets and accessories that fit your lifestyle.
        </p>
        <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white">
          Shop Now
        </Button>
      </section>

      {/* Product Grid */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-10">Featured Products</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="products">
          {products.map((product) => (
            <div
              key={product.id}
              className="border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all bg-card"
            >
              <div className="relative w-full h-56">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover rounded-xl"
                />
              </div>
              <h3 className="font-semibold mt-4 text-lg">{product.name}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                {product.description}
              </p>
              <div className="flex items-center justify-between">
                <p className="text-indigo-600 font-semibold">${product.price.toFixed(2)}</p>
                <Button variant="outline">Add to Cart</Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-10 border-t mt-10 text-sm text-gray-500">
        © {new Date().getFullYear()} Simple Store — All rights reserved.
      </footer>
    </main>
  )
}
