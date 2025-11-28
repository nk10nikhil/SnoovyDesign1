import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Eye, Star } from "lucide-react"
import Link from "next/link"

const products = [
  {
    id: 1,
    name: "Vintage Wash T-Shirt",
    price: 29.99,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop&crop=focalpoint&auto=format&q=80",
    description: "Soft, comfortable, and stylish",
    link: "/products/vintage-wash-t-shirt",
  },
  {
    id: 2,
    name: "Slim-Fit Chinos",
    price: 49.99,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=500&fit=crop&crop=focalpoint&auto=format&q=80",
    description: "A modern take on a classic style",
    link: "/products/slim-fit-chinos",
  },
  {
    id: 3,
    name: "Linen Blend Shirt",
    price: 39.99,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1603217898818-44b41ac61463?w=500&h=500&fit=crop&crop=focalpoint&auto=format&q=80",
    description: "Lightweight and breathable for summer",
    link: "/products/linen-blend-shirt",
  },
  {
    id: 4,
    name: "Canvas Tote Bag",
    price: 24.99,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1544441893-675973e31985?w=500&h=500&fit=crop&crop=focalpoint&auto=format&q=80",
    description: "Your perfect everyday companion",
    link: "/products/canvas-tote-bag",
  },
  {
    id: 5,
    name: "Classic Denim Jacket",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1595950653106-60904f39b8f2?w=600&h=800&fit=crop&auto=format&q=80",
    link: "/products/classic-denim-jacket",
    rating: 4.9,
    description: "A timeless wardrobe staple"
  },
  {
    id: 6,
    name: "Striped Summer Dress",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=800&fit=crop&auto=format&q=80",
    link: "/products/striped-summer-dress",
    rating: 4.7,
    description: "Effortlessly chic and comfortable"
  },
  {
    id: 7,
    name: "Leather Ankle Boots",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1603569282821-2a2b3734e5a3?w=600&h=800&fit=crop&auto=format&q=80",
    link: "/products/leather-ankle-boots",
    rating: 4.8,
    description: "Versatile boots for any occasion"
  },
  {
    id: 8,
    name: "Knit Beanie",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1576871336423-74a66ab6d4a2?w=500&h=500&fit=crop&crop=focalpoint&auto=format&q=80",
    description: "Stay warm and stylish",
    link: "/products/knit-beanie",
    rating: 4.5
  },
]

export default function ProductGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
      {products.map((product) => (
        <div key={product.id} className="salon-card overflow-hidden group hover-lift">
          <div className="relative h-40 sm:h-64">
            <Link href={product.link}>
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>
          <div className="p-3 sm:p-6">
            <div className="flex items-center mb-1 sm:mb-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-3 h-3 sm:w-4 sm:h-4"
                    fill={i < Math.floor(product.rating) ? "currentColor" : "none"}
                  />
                ))}
              </div>
              <span className="text-xs sm:text-sm text-gray-500 ml-1 sm:ml-2">{product.rating}</span>
            </div>
            <h3 className="text-sm sm:text-lg font-bold mb-0.5 sm:mb-1 line-clamp-1">
              <Link href={product.link}>{product.name}</Link>
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm mb-2 sm:mb-3 line-clamp-2">{product.description}</p>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <span className="text-base sm:text-lg font-bold mb-2 sm:mb-0">${product.price}</span>
              <Button asChild size="sm" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 py-1 text-xs sm:text-sm w-full sm:w-auto">
                <Link href={product.link}>
                  <Eye className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  View Product
                </Link>
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
