import Link from "next/link";
import {
  Facebook,
  Instagram,
  Twitter,
  MapPin,
  Phone,
  Mail,
  Clock,
  Scissors,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-background to-card text-foreground pt-24 pb-12 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary filter blur-[120px]"></div>
        <div className="absolute bottom-40 right-10 w-80 h-80 rounded-full bg-secondary filter blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* About Snoovy */}
          <div className="animate-fadeInUp" style={{ animationDelay: "0.1s" }}>
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mr-3 shadow-lg shadow-primary/20">
                <ShoppingBag className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-500 to-secondary">
                Snoovy
              </span>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Your one-stop shop for the latest trends in fashion. Discover our
              collection of apparel for men and women.
            </p>
            <div className="flex space-x-5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-secondary transition-all duration-300 hover:scale-125"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-125"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-125"
                aria-label="Twitter"
              >
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
            <h3 className="text-xl font-semibold mb-6 flex items-center">
              <span className="w-10 h-0.5 bg-gradient-to-r from-primary to-secondary mr-3"></span>
              Quick Links
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/collections"
                  className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:translate-x-2 inline-flex items-center group"
                >
                  <ArrowRight className="h-4 w-0 mr-0 text-secondary opacity-0 group-hover:opacity-100 group-hover:w-4 group-hover:mr-2 transition-all duration-300" />
                  Collections
                </Link>
              </li>
              <li>
                <Link
                  href="/new-arrivals"
                  className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:translate-x-2 inline-flex items-center group"
                >
                  <ArrowRight className="h-4 w-0 mr-0 text-secondary opacity-0 group-hover:opacity-100 group-hover:w-4 group-hover:mr-2 transition-all duration-300" />
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:translate-x-2 inline-flex items-center group"
                >
                  <ArrowRight className="h-4 w-0 mr-0 text-secondary opacity-0 group-hover:opacity-100 group-hover:w-4 group-hover:mr-2 transition-all duration-300" />
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:translate-x-2 inline-flex items-center group"
                >
                  <ArrowRight className="h-4 w-0 mr-0 text-secondary opacity-0 group-hover:opacity-100 group-hover:w-4 group-hover:mr-2 transition-all duration-300" />
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:translate-x-2 inline-flex items-center group"
                >
                  <ArrowRight className="h-4 w-0 mr-0 text-secondary opacity-0 group-hover:opacity-100 group-hover:w-4 group-hover:mr-2 transition-all duration-300" />
                  Shop Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="animate-fadeInUp" style={{ animationDelay: "0.3s" }}>
            <h3 className="text-xl font-semibold mb-6 flex items-center">
              <span className="w-10 h-0.5 bg-gradient-to-r from-primary to-secondary mr-3"></span>
              Contact Us
            </h3>
            <ul className="space-y-5">
              <li className="flex items-start group">
                <div className="h-10 w-10 rounded-full bg-card flex items-center justify-center shrink-0 mr-4 group-hover:bg-primary/30 transition-all duration-300">
                  <MapPin className="h-5 w-5 text-secondary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300 mt-1.5">
                  GCET, Greater Noida, India
                </span>
              </li>
              <li className="flex items-start group">
                <div className="h-10 w-10 rounded-full bg-card flex items-center justify-center shrink-0 mr-4 group-hover:bg-primary/30 transition-all duration-300">
                  <Phone className="h-5 w-5 text-secondary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300 mt-1.5">
                  +91 7777048666
                </span>
              </li>
              <li className="flex items-start group">
                <div className="h-10 w-10 rounded-full bg-card flex items-center justify-center shrink-0 mr-4 group-hover:bg-primary/30 transition-all duration-300">
                  <Mail className="h-5 w-5 text-secondary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300 mt-1.5">
                  nk10nikhil@gmail.com
                </span>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div className="animate-fadeInUp" style={{ animationDelay: "0.4s" }}>
            <h3 className="text-xl font-semibold mb-6 flex items-center">
              <span className="w-10 h-0.5 bg-gradient-to-r from-primary to-secondary mr-3"></span>
              Business Hours
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start hover:bg-card/40 p-3 rounded-xl transition-all duration-300 group">
                <div className="h-10 w-10 rounded-full bg-card flex items-center justify-center shrink-0 mr-4 group-hover:bg-primary/30 transition-all duration-300">
                  <Clock className="h-5 w-5 text-secondary transition-transform duration-300 group-hover:rotate-12" />
                </div>
                <div>
                  <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                    Monday - Saturday:
                  </p>
                  <p className="font-semibold text-foreground">10:00 AM - 8:00 PM</p>
                </div>
              </li>
              <li className="flex items-start hover:bg-card/40 p-3 rounded-xl transition-all duration-300 group">
                <div className="h-10 w-10 rounded-full bg-card flex items-center justify-center shrink-0 mr-4 group-hover:bg-primary/30 transition-all duration-300">
                  <Clock className="h-5 w-5 text-secondary transition-transform duration-300 group-hover:rotate-12" />
                </div>
                <div>
                  <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                    Sunday:
                  </p>
                  <p className="font-semibold text-foreground">11:00 AM - 6:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div
          className="border-t border-border pt-12 pb-10 mb-10 animate-fadeInUp"
          style={{ animationDelay: "0.5s" }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-500 to-secondary">
              Subscribe to Our Newsletter
            </h3>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Stay updated with our latest offers, style tips, and exclusive
              promotions delivered directly to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-grow px-5 py-3.5 rounded-full bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary focus:bg-card/70 transition-all duration-300"
              />
              <Button
                type="submit"
                className="bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-primary-foreground px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-secondary/30"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div
          className="text-center text-muted-foreground text-sm animate-fadeInUp border-t border-border pt-8"
          style={{ animationDelay: "0.6s" }}
        >
          <p>&copy; {new Date().getFullYear()} Snoovy. All rights reserved.</p>
          <p className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-2">
            <span className="inline-block">
              Made with <span className="text-secondary animate-pulse">❤️</span>{" "}
              in India
            </span>
            <span className="hidden sm:inline-block">|</span>
            <span className="inline-block">Style for All</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
