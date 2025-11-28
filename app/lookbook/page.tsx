import type { Metadata } from "next"
import LookbookBanner from "@/components/lookbook/lookbook-banner"
import LookbookGrid from "@/components/lookbook/lookbook-grid"

export const metadata: Metadata = {
  title: "Lookbook - Snoovy",
  description: "Get inspired by our latest fashion looks and style combinations.",
}

export default function LookbookPage() {
  return (
    <>
      <LookbookBanner />
      <div className="py-16 bg-gray-50">
        <div className="container-custom">
          <LookbookGrid />
        </div>
      </div>
    </>
  )
}
