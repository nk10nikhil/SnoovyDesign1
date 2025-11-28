"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const faqs = [
  {
    question: "What is your shipping policy?",
    answer:
      "We offer free standard shipping on all orders over $50. For orders under $50, a flat rate of $5 applies. Expedited shipping options are also available at checkout.",
  },
  {
    question: "How can I track my order?",
    answer:
      "Once your order has shipped, you will receive a confirmation email with a tracking number. You can use this number to track your order on the carrier's website.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We accept returns within 30 days of purchase for a full refund or exchange. Items must be in their original condition with tags attached. Please visit our returns page for more information.",
  },
  {
    question: "How do I know what size to order?",
    answer:
      "We have a size guide available on each product page to help you find the perfect fit. If you have any questions, our customer service team is happy to help.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit/debit cards, PayPal, and our store gift cards. All transactions are secure and encrypted.",
  },
  {
    question: "Do you sell gift cards?",
    answer:
      "Yes, we offer both digital and physical gift cards in various denominations. They make the perfect gift for any fashion lover.",
  },
]

export default function FAQSection() {
  return (
    <section className="section-padding bg-muted">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="heading-lg mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Find answers to common questions about our products, shipping, and returns.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="salon-card border-0 overflow-hidden">
                <AccordionTrigger className="px-6 py-4 text-left font-semibold hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4 text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Still have questions? We're here to help!</p>
          <Button asChild size="lg" className="bg-primary text-primary-foreground">
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
