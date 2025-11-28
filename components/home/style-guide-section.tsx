import Image from "next/image"
import Link from "next/link"
import { Calendar, Clock, ArrowRight } from "lucide-react"

const styleGuides = [
  {
    id: 1,
    title: "Summer Fashion Trends to Watch",
    excerpt: "Stay cool and stylish this summer with these must-have fashion trends.",
    image:
      "https://images.unsplash.com/photo-1492707892479-748685c241d2?w=800&h=500&fit=crop&crop=focalpoint&auto=format&q=80",
    date: "June 15, 2023",
    readTime: "5 min read",
    category: "Trends",
  },
  {
    id: 2,
    title: "How to Style Denim for Any Occasion",
    excerpt: "From casual outings to dressy events, here's how to style denim like a pro.",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3852491b?w=800&h=500&fit=crop&crop=focalpoint&auto=format&q=80",
    date: "May 22, 2023",
    readTime: "7 min read",
    category: "Styling",
  },
  {
    id: 3,
    title: "Accessorizing 101: The Finishing Touches",
    excerpt: "Learn how to elevate your outfit with the right accessories.",
    image:
      "https://images.unsplash.com/photo-1512384782994-67652c71f253?w=800&h=500&fit=crop&crop=focalpoint&auto=format&q=80",
    date: "April 10, 2023",
    readTime: "6 min read",
    category: "Accessories",
  },
]

export default function StyleGuideSection() {
  return (
    <section className="section-padding bg-muted">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="heading-lg mb-4">Style Guide</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get inspired and stay ahead of the curve with our expert fashion tips and style guides.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {styleGuides.map((post) => (
            <Link key={post.id} href={`/blog/${post.id}`} className="group">
              <div className="salon-card overflow-hidden hover-lift h-full flex flex-col">
                <div className="relative h-48">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    {post.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center text-muted-foreground text-sm mb-3">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{post.date}</span>
                    <span className="mx-2">•</span>
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-muted-foreground mb-4 flex-grow">{post.excerpt}</p>
                  <div className="flex items-center text-primary font-medium group-hover:translate-x-2 transition-transform">
                    <span>Read More</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/blog"
            className="inline-flex items-center text-primary font-semibold hover:text-primary/80 transition-colors"
          >
            View All Guides
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
