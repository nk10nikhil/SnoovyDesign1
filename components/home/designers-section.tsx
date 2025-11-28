import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Instagram, Twitter, Linkedin } from "lucide-react"

const designers = [
  {
    name: "Priya Sharma",
    role: "Founder & Creative Director",
    bio: "Priya's vision for Snoovy is to create timeless pieces that empower individuals to express their unique style.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=faces&auto=format&q=80",
    specialties: ["Knitwear", "Sustainable Fashion", "Avant-Garde"],
    social: {
      instagram: "#",
      twitter: "#",
      linkedin: "#",
    },
  },
  {
    name: "Arjun Mehta",
    role: "Head of Design",
    bio: "Arjun brings a modern and edgy aesthetic to the brand, with a focus on innovative silhouettes and fabrications.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=faces&auto=format&q=80",
    specialties: ["Streetwear", "Technical Fabrics", "Minimalism"],
    social: {
      instagram: "#",
      twitter: "#",
      linkedin: "#",
    },
  },
  {
    name: "Neha Patel",
    role: "Lead Pattern Maker",
    bio: "Neha's expertise in pattern making and draping ensures that every garment has the perfect fit and silhouette.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=faces&auto=format&q=80",
    specialties: ["Pattern Making", "Draping", "Tailoring"],
    social: {
      instagram: "#",
      twitter: "#",
      linkedin: "#",
    },
  },
  {
    name: "Vikram Singh",
    role: "Textile Designer",
    bio: "Vikram creates the brand's signature prints and textiles, drawing inspiration from art, nature, and culture.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=faces&auto=format&q=80",
    specialties: ["Print Design", "Textile Development", "Color Theory"],
    social: {
      instagram: "#",
      twitter: "#",
      linkedin: "#",
    },
  },
]

export default function DesignersSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="heading-lg mb-4">Meet Our Designers</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            The creative minds behind our collections, dedicated to bringing you innovative and stylish designs.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-8">
          {designers.map((designer, index) => (
            <div key={index} className="salon-card overflow-hidden hover-lift">
              <div className="relative h-40 sm:h-72">
                <Image src={designer.image || "/placeholder.svg"} alt={designer.name} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              <div className="p-3 sm:p-6">
                <h3 className="text-base sm:text-xl font-bold mb-0 sm:mb-1 line-clamp-1">{designer.name}</h3>
                <p className="text-primary text-xs sm:text-base font-medium mb-1 sm:mb-3 line-clamp-1">{designer.role}</p>
                <p className="text-muted-foreground text-xs sm:text-sm mb-2 sm:mb-4 line-clamp-3 sm:line-clamp-none">{designer.bio}</p>

                <div className="hidden sm:block mb-4">
                  <p className="text-sm font-semibold mb-2">Focus:</p>
                  <div className="flex flex-wrap gap-2">
                    {designer.specialties.map((specialty, i) => (
                      <span key={i} className="bg-primary/10 text-primary text-xs px-3 py-1 rounded-full">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Mobile-only specialty badge */}
                <div className="block sm:hidden mb-2">
                  <span className="bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-full">
                    {designer.specialties[0]}
                  </span>
                </div>

                <div className="flex space-x-2 sm:space-x-3">
                  <a
                    href={designer.social.instagram}
                    className="bg-muted p-1.5 sm:p-2 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label={`${designer.name}'s Instagram`}
                  >
                    <Instagram className="h-3 w-3 sm:h-4 sm:w-4" />
                  </a>
                  <a
                    href={designer.social.twitter}
                    className="bg-muted p-1.5 sm:p-2 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label={`${designer.name}'s Twitter`}
                  >
                    <Twitter className="h-3 w-3 sm:h-4 sm:w-4" />
                  </a>
                  <a
                    href={designer.social.linkedin}
                    className="bg-muted p-1.5 sm:p-2 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label={`${designer.name}'s LinkedIn`}
                  >
                    <Linkedin className="h-3 w-3 sm:h-4 sm:w-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-6 sm:mt-12">
          <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
            <Link href="/about#designers">Meet the Whole Team</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
