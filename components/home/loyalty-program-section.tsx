import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Star, Gift, Truck, Zap } from "lucide-react"

const loyaltyBenefits = [
  {
    icon: <Zap className="h-10 w-10 text-primary" />,
    title: "Early Access to Sales",
    description: "Be the first to shop our seasonal sales and special promotions.",
  },
  {
    icon: <Truck className="h-10 w-10 text-primary" />,
    title: "Free Shipping on All Orders",
    description: "Get your favorite styles delivered to your doorstep with no extra cost.",
  },
  {
    icon: <Gift className="h-10 w-10 text-primary" />,
    title: "Birthday Rewards",
    description: "Celebrate your special day with an exclusive discount or a gift from us.",
  },
  {
    icon: <Star className="h-10 w-10 text-primary" />,
    title: "Earn Points on Every Purchase",
    description: "Collect points with every purchase and redeem them for exciting rewards.",
  },
]

export default function LoyaltyProgramSection() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary/10 to-secondary/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full -ml-32 -mb-32"></div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-4">
            <Star className="h-8 w-8 text-primary" />
          </div>
          <h2 className="heading-lg mb-4">Snoovy Loyalty Program</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join our exclusive loyalty program and enjoy premium benefits, special discounts, and VIP treatment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {loyaltyBenefits.map((benefit, index) => (
            <div key={index} className="salon-card p-6 text-center hover-lift">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="salon-card p-8 max-w-3xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Join?</h3>
          <p className="text-muted-foreground mb-6">
            Sign up for our loyalty program today and start enjoying exclusive benefits with your very first purchase.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg" className="bg-primary text-primary-foreground">
              <Link href="/loyalty">Join Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/loyalty#perks">View All Perks</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
