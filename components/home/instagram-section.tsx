import { Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const instagramPosts = [
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop&crop=focalpoint&auto=format&q=80",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=300&h=300&fit=crop&crop=focalpoint&auto=format&q=80",
  "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&h=300&fit=crop&crop=focalpoint&auto=format&q=80",
  "https://images.unsplash.com/photo-1581044777550-4cfa6ce24868?w=300&h=300&fit=crop&crop=focalpoint&auto=format&q=80",
]

export default function InstagramSection() {
  return (
    <section className="section-padding bg-gradient-to-r from-primary/5 to-primary/10">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-6">Join Our Instagram Community</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Follow us on Instagram for daily style inspiration, new arrivals, and exclusive offers.
          </p>
          <div className="flex items-center justify-center mb-8">
            <Instagram className="w-12 h-12 text-primary mr-4" />
            <span className="text-4xl font-bold gradient-text">100K+ Followers</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {instagramPosts.map((post, index) => (
            <div key={index} className="relative aspect-square overflow-hidden rounded-lg">
              <Image
                src={post || "/placeholder.svg"}
                alt={`Instagram post ${index + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg">
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              Follow Us on Instagram
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
