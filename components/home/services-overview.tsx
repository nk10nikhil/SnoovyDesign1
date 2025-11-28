import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

const categories = [
  {
    icon: (
      <Image
        src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&h=100&fit=crop&crop=faces&auto=format&q=60"
        alt="Men's Collection"
        width={32}
        height={32}
        className="rounded-full object-cover"
      />
    ),
    title: "Men's Collection",
    description: "Discover the latest trends in men's fashion.",
    link: "/collections#men",
  },
  {
    icon: (
      <Image
        src="https://images.unsplash.com/photo-1492707892479-748685c241d2?w=100&h=100&fit=crop&crop=faces&auto=format&q=60"
        alt="Women's Collection"
        width={32}
        height={32}
        className="rounded-full object-cover"
      />
    ),
    title: "Women's Collection",
    description: "Explore our chic and stylish women's wear.",
    link: "/collections#women",
  },
  {
    icon: (
      <Image
        src="https://images.unsplash.com/photo-1572804013427-4d7ca726b655?w=100&h=100&fit=crop&crop=faces&auto=format&q=60"
        alt="Accessories"
        width={32}
        height={32}
        className="rounded-full object-cover"
      />
    ),
    title: "Accessories",
    description: "Complete your look with our trendy accessories.",
    link: "/collections#accessories",
  },
]

export default function ServicesOverview() {
  return (
    <section className="section-padding bg-muted">
      <div className="container-custom">
        <div className="text-center mb-8 sm:mb-16 animate-fadeInUp">
          <h2 className="heading-lg mb-4">Our Collections</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our curated collections of clothing and accessories for every occasion.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="salon-card p-3 sm:p-8 text-center transition-all duration-500 hover:shadow-xl hover:bg-primary/5 animate-fadeInUp"
              style={{ animationDelay: `${0.15 * (index + 1)}s` }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-primary/10 mb-3 sm:mb-6 animate-scaleIn hover:animate-float transition-all duration-300">
                {category.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">{category.title}</h3>
              <p className="text-muted-foreground text-sm sm:text-base mb-3 sm:mb-6">{category.description}</p>
              <Link
                href={category.link}
                className="text-primary font-medium hover:text-primary/80 transition-colors inline-flex items-center group text-sm sm:text-base"
              >
                Learn More
                <svg
                  className="ml-2 w-3 h-3 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  ></path>
                </svg>
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-16 animate-fadeInUp" style={{ animationDelay: "0.6s" }}>
          <Button
            asChild
            size="lg"
            className="btn-primary transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <Link href="/collections">View All Collections</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
