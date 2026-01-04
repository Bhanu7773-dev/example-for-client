"use client"

import { MessageCircle } from "lucide-react"

export function WhatsAppCTA({ className }: { className?: string }) {
  const whatsappUrl = `https://wa.me/910000000000?text=${encodeURIComponent("Hi! I'd like to know more about your services.")}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform shadow-lg ${className}`}
    >
      <MessageCircle className="w-5 h-5" />
      Connect via WhatsApp
    </a>
  )
}
