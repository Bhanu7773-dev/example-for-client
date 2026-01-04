"use client"

import { useState, useEffect } from "react"
import { Menu, X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-background/80 backdrop-blur-md py-3 border-b border-border" : "bg-transparent py-6"}`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#" className="text-2xl font-serif font-bold tracking-tight text-primary">
          Leoasaretreat
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm font-medium hover:text-accent transition-colors">
            About
          </a>
          <a href="#services" className="text-sm font-medium hover:text-accent transition-colors">
            Services
          </a>
          <a href="#testimonials" className="text-sm font-medium hover:text-accent transition-colors">
            Testimonials
          </a>
          <a href="#contact" className="text-sm font-medium hover:text-accent transition-colors">
            Contact
          </a>
          <Button variant="default" className="bg-primary hover:bg-primary/90 text-white rounded-full px-6" asChild>
            <a href="tel:+910000000000">
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border p-6 flex flex-col gap-4 animate-fade-in">
          <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">
            About
          </a>
          <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">
            Services
          </a>
          <a href="#why-us" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">
            Why Us
          </a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">
            Contact
          </a>
          <Button className="w-full bg-primary" asChild>
            <a href="https://wa.me/910000000000?text=Hi!%20I'd%20like%20to%20know%20more%20about%20your%20services.">
              WhatsApp Inquiry
            </a>
          </Button>
        </div>
      )}
    </nav>
  )
}
