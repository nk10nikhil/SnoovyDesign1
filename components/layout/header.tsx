"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X, ShoppingBag } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Collections", href: "/collections" },
  { name: "New Arrivals", href: "/new-arrivals" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg py-3 animate-fadeInDown"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center space-x-3 transition-all duration-300 hover:scale-105 group"
          >
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-3 shadow-lg shadow-neutral-400/20">
              <ShoppingBag className="h-6 w-6 text-primary-foreground" />
            </div>
            <span
              className={`text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary transition-all duration-500 ${
                isScrolled
                  ? "opacity-100"
                  : "opacity-90 group-hover:opacity-100"
              }`}
            >
              Snoovy
            </span>
          </Link>

          <nav className="hidden lg:flex items-center space-x-2">
            {navItems.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 transform ${
                  pathname === item.href
                    ? "text-primary-foreground bg-primary shadow-md"
                    : isScrolled
                    ? "text-foreground hover:text-primary-foreground hover:bg-primary"
                    : "text-foreground hover:text-primary-foreground hover:bg-primary"
                }`}
                style={{ animationDelay: `${0.1 * index}s` }}
              >
                {item.name}
              </Link>
            ))}
            <Button
              className="ml-8 relative overflow-hidden bg-primary text-primary-foreground shadow-md hover:shadow-lg rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 hover:scale-105 group"
              style={{ animationDelay: "0.5s" }}
            >
              <span className="relative z-10 flex items-center">
                <ShoppingBag className="w-4 h-4 mr-2" />
                <Link href="/products">Shop Now</Link>
                <span className="sr-only">Shop Now</span>
              </span>
              <span className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </Button>
            <div className="ml-4">
              <ThemeToggle />
            </div>
          </nav>

          <div className="lg:hidden flex items-center">
            <ThemeToggle />
            <Button
              size="icon"
              className={`ml-4 bg-primary text-primary-foreground hover:shadow-md transition-all duration-300 rounded-full w-12 h-12 flex items-center justify-center ${
                isMobileMenuOpen ? "rotate-90" : "rotate-0"
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 bg-background/98 backdrop-blur-md rounded-2xl shadow-xl p-5 animate-fadeInDown border">
            <div className="space-y-1">
              {navItems.map((item, index) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-5 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                    pathname === item.href
                      ? "text-primary-foreground bg-primary shadow-sm"
                      : "text-foreground hover:text-primary-foreground hover:bg-primary"
                  }`}
                  style={{ animationDelay: `${0.1 * index}s` }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t">
              <Button
                asChild
                className="w-full bg-primary hover:bg-secondary text-primary-foreground shadow-md hover:shadow-lg rounded-xl py-3 transition-all duration-300"
              >
                <Link
                  href="/products"
                  className="flex items-center justify-center group"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  <span>Shop Now</span>
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
