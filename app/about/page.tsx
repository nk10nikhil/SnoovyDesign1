import type { Metadata } from "next"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "About Us - GlamourGrid",
  description: "Learn about GlamourGrid's story, our passion for fashion, and our team of talented designers.",
}

export default function AboutPage() {
  return (
    <>
      <div className="bg-gradient-to-r from-primary to-primary-light py-20 mb-12">
        <div className="container-custom">
          <h1 className="heading-xl text-white text-center mb-4">About GlamourGrid</h1>
          <p className="text-xl text-white/90 text-center max-w-2xl mx-auto">
            Discover our story, our passion for fashion, and our commitment to quality and style.
          </p>
        </div>
      </div>
      <div className="container-custom mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="heading-lg mb-6">Our Story</h2>
            <p className="text-gray-600 mb-4">
              Founded in 2020, GlamourGrid was born from a desire to create high-quality, stylish clothing that is both accessible and sustainable. Our journey began with a simple vision: to empower individuals to express themselves through fashion.
            </p>
            <p className="text-gray-600 mb-4">
              Over the years, we've grown from a small online boutique to a renowned fashion brand, thanks to our commitment to quality, our loyal customers, and our talented team of designers.
            </p>
            <Button asChild className="mt-4">
              <Link href="/products">Shop Our Collection</Link>
            </Button>
          </div>
          <div className="relative h-[400px] rounded-lg overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&h=600&fit=crop&crop=focalpoint&auto=format&q=80"
              alt="GlamourGrid Store"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="text-center mb-20">
          <h2 className="heading-lg mb-6">Our Mission</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            At GlamourGrid, our mission is to create clothing that not only looks good but also feels good. We are committed to using sustainable materials and ethical manufacturing practices to create a better future for fashion.
          </p>
        </div>

        <div className="mb-20">
          <h2 className="heading-lg text-center mb-12">Meet Our Designers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=faces&auto=format&q=80",
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=faces&auto=format&q=80",
              "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=faces&auto=format&q=80",
            ].map((image, index) => (
              <div key={index} className="salon-card text-center p-6">
                <div className="relative w-40 h-40 rounded-full overflow-hidden mx-auto mb-4">
                  <Image src={image || "/placeholder.svg"} alt={`Designer ${index + 1}`} fill className="object-cover" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Designer Name</h3>
                <p className="text-gray-600 mb-4">Lead Designer</p>
                <Link href="/collections" className="text-primary hover:text-primary-dark transition-colors">
                  View Collections
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <h2 className="heading-lg mb-6">Experience the GlamourGrid Difference</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            We invite you to explore our collections and experience our commitment to quality, style, and sustainability firsthand.
          </p>
          <Button asChild size="lg">
            <Link href="/products">Shop Now</Link>
          </Button>
        </div>
      </div>
    </>
  )
}
