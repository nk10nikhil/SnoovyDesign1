import Image from "next/image"

const looks = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=1200&fit=crop&auto=format&q=80",
    title: "Street Style",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&h=1200&fit=crop&auto=format&q=80",
    title: "Summer Vibes",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=1200&fit=crop&auto=format&q=80",
    title: "Evening Glam",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1581044777550-4cfa6ce24868?w=800&h=1200&fit=crop&auto=format&q=80",
    title: "Casual Chic",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&h=1200&fit=crop&auto=format&q=80",
    title: "Vacation Mode",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1492707892479-748685c241d2?w=800&h=1200&fit=crop&auto=format&q=80",
    title: "Workwear",
  },
]

export default function LookbookGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {looks.map((look) => (
        <div key={look.id} className="relative aspect-[2/3] overflow-hidden rounded-lg group">
          <Image
            src={look.image}
            alt={look.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <h3 className="text-xl font-bold">{look.title}</h3>
          </div>
        </div>
      ))}
    </div>
  )
}
