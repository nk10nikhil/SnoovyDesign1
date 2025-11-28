import type { Metadata } from "next"
import NewArrivalsBanner from "@/components/new-arrivals/new-arrivals-banner"
import ProductGrid from "@/components/new-arrivals/product-grid"

export const metadata: Metadata = {
  title: "New Arrivals - GlamourGrid",
  description:
    "Check out the latest additions to our collection. Fresh styles, just for you.",
}

export default function NewArrivalsPage() {
  return (
    <>
      <NewArrivalsBanner />
      <div className="py-16 bg-gray-50">
        <div className="container-custom">
          <ProductGrid />
        </div>
      </div>
    </>
  )
}
