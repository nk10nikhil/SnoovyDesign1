import type { Metadata } from "next"
import CollectionsBanner from "@/components/collections/collections-banner"
import ProductGrid from "@/components/collections/product-grid"

export const metadata: Metadata = {
  title: "Our Collections - Snoovy",
  description:
    "Explore our curated collections of clothing and accessories for every occasion.",
}

export default function CollectionsPage() {
  return (
    <>
      <CollectionsBanner />
      <div className="py-16 bg-gray-50">
        <div className="container-custom">
          <ProductGrid />
        </div>
      </div>
    </>
  )
}
