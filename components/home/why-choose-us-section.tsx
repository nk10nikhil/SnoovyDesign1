import Image from "next/image"
import { Feather, Zap, Truck } from "lucide-react"

const features = [
  {
    icon: <Feather className="h-8 w-8 text-primary" />,
    title: "Quality Materials",
    description: "Our garments are crafted from the finest materials for a luxurious feel and long-lasting wear.",
    image:
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600&h=400&fit=crop&crop=focalpoint&auto=format&q=80",
  },
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: "Latest Trends",
    description: "Stay ahead of the fashion curve with our curated collection of the latest styles and trends.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&h=400&fit=crop&crop=focalpoint&auto=format&q=80",
  },
  {
    icon: <Truck className="h-8 w-8 text-primary" />,
    title: "Free Shipping",
    description: "Enjoy free shipping on all orders over $50. Shop from the comfort of your home.",
    image:
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&h=400&fit=crop&crop=focalpoint&auto=format&q=80",
  },
]

export default function WhyChooseUsSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="heading-lg mb-4">Why Choose Snoovy?</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience the difference with our commitment to quality, style, and customer satisfaction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="salon-card overflow-hidden group hover-lift">
              <div className="relative h-48">
                <Image
                  src={feature.image || "/placeholder.svg"}
                  alt={feature.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-background/90 rounded-full mr-3">{feature.icon}</div>
                    <h3 className="text-xl font-bold text-foreground">{feature.title}</h3>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="/about"
            className="inline-flex items-center text-primary font-semibold hover:text-primary/80 transition-colors"
          >
            Learn More About Us
            <svg
              className="ml-2 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
