import type { Metadata } from "next";
import HeroSection from "@/components/home/hero-section";
import ServicesOverview from "@/components/home/services-overview";
import WhyChooseUsSection from "@/components/home/why-choose-us-section";
import FeaturedProductsSection from "@/components/home/featured-products-section";
import NewArrivalsSection from "@/components/home/new-arrivals-section";
import TestimonialsSection from "@/components/home/testimonials-section";
import StyleGuideSection from "@/components/home/style-guide-section";
import DesignersSection from "@/components/home/designers-section";
import LoyaltyProgramSection from "@/components/home/loyalty-program-section";
import GiftCardSection from "@/components/home/gift-card-section";
import FAQSection from "@/components/home/faq-section";
import InstagramSection from "@/components/home/instagram-section";
import ShopCollectionCTASection from "@/components/home/shop-collection-cta-section";

export const metadata: Metadata = {
  title: "GlamourGrid - Style for All",
  description:
    "Your one-stop shop for the latest trends in fashion. Discover our collection of apparel for men and women.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <WhyChooseUsSection />
      <FeaturedProductsSection />
      <TestimonialsSection />
      <NewArrivalsSection />
      <StyleGuideSection />
      <DesignersSection />
      <LoyaltyProgramSection />
      <GiftCardSection />
      <FAQSection />
      <InstagramSection />
      <ShopCollectionCTASection />
    </>
  );
}
