import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

const featuredProducts = [
  {
    name: "Classic Denim Jacket",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1595950653106-60904f39b8f2?w=600&h=800&fit=crop&auto=format&q=80",
    link: "/products/classic-denim-jacket",
  },
  {
    name: "Striped Summer Dress",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=800&fit=crop&auto=format&q=80",
    link: "/products/striped-summer-dress",
  },
  {
    name: "Leather Ankle Boots",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1603569282821-2a2b3734e5a3?w=600&h=800&fit=crop&auto=format&q=80",
    link: "/products/leather-ankle-boots",
  },
]

export default function FeaturedProductsSection() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container-custom">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="heading-lg mb-4">Featured Products</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover our handpicked selection of must-have items for this season.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {featuredProducts.map((product, index) => (
            <div
              key={index}
              className="salon-card p-4 sm:p-6 relative hover-lift text-center"
            >
              <div className="relative h-96 mb-4">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2">{product.name}</h3>
              <p className="text-lg sm:text-2xl font-bold text-primary mb-4">${product.price}</p>
              <Button
                asChild
                className="w-full"
              >
                <Link href={product.link}>View Product</Link>
              </Button>
            </div>
          ))}
        </div>
        <div className="text-center mt-8 sm:mt-16">
          <Button
            asChild
            size="lg"
            variant="outline"
          >
            <Link href="/products">View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
