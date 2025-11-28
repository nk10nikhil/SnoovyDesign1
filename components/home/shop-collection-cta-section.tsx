import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function ShopCollectionCTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5 relative overflow-hidden">
      <div className="container-custom">
        <div className="text-center">
          <h2 className="heading-lg mb-6">Ready to Refresh Your Wardrobe?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8 text-lg">
            Explore our latest collection of must-have styles and find your new favorite outfit.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full shadow-md"
          >
            <Link href="/products">Shop the New Collection</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
