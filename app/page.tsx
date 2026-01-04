import { Navbar } from "@/components/navbar"
import { WhatsAppCTA } from "@/components/whatsapp-cta"
import { Phone, Mail, MapPin, CheckCircle2, Star } from "lucide-react"
import Image from "next/image"

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 flex">
          <div className="w-1/3 relative h-full group">
            <Image
              src="/luxury-resort-nature-jaipur-1.jpg"
              alt="Luxury Nature Stay"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>
          <div className="w-1/3 relative h-full group border-x border-background/20">
            <Image
              src="/luxury-resort-nature-jaipur-2.jpg"
              alt="Jaipur Heritage Architecture"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>
          <div className="w-1/3 relative h-full group">
            <Image
              src="/luxury-resort-nature-jaipur-3.jpg"
              alt="Premium Retreat"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center text-white">
          <h1 className="text-5xl md:text-8xl font-serif mb-6 drop-shadow-lg animate-fade-in">
            Reconnect with <br />
            <span className="italic">Pure Nature</span>
          </h1>
          <p className="text-xl md:text-2xl mb-12 max-w-2xl mx-auto opacity-90 animate-fade-in delay-1 text-pretty">
            Leoasaretreat: Bespoke luxury stays nestled in the tranquil landscapes of Jaipur.
          </p>
          <div className="animate-fade-in delay-2">
            <WhatsAppCTA />
          </div>
        </div>

        {/* Decorative element inspired by artifact.co.nz */}
        <div className="absolute bottom-10 left-10 text-white/50 text-xs tracking-[0.3em] uppercase hidden md:block">
          Established in Jaipur • Rajasthan
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in">
              <span className="text-accent uppercase tracking-widest text-sm font-bold mb-4 block">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-8 text-primary leading-tight">
                A Sanctuary Designed for the Discerning Soul.
              </h2>
              <p className="text-lg leading-relaxed text-foreground/80 mb-6">
                Leoasaretreat isn't just a stay; it's a curated experience where Jaipur's rugged natural beauty meets
                modern architectural finesse. We believe that true luxury lies in silence, space, and the gentle rustle
                of leaves.
              </p>
              <p className="text-lg leading-relaxed text-foreground/80">
                Located on the outskirts of the Pink City, our retreats offer a private escape from the chaos, providing
                guests with the perfect environment to reset, rejuvenate, and reconnect with what matters most.
              </p>
            </div>
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl animate-fade-in delay-1">
              <Image src="/luxury-nature-retreat-detail.jpg" alt="About Leoasaretreat" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-accent uppercase tracking-widest text-sm font-bold mb-4 block">Top Services</span>
            <h2 className="text-4xl md:text-6xl font-serif text-primary">The Art of Living Well</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Eco-Luxe Villas",
                desc: "Sustainable architecture meets premium comfort with private decks and panoramic views.",
                image: "/luxury-eco-resort-villa-architecture.jpg",
              },
              {
                title: "Organic Fine Dining",
                desc: "Farm-to-table culinary experiences featuring traditional Rajasthani ingredients.",
                image: "/luxury-organic-fine-dining-nature.jpg",
              },
              {
                title: "Wellness Rituals",
                desc: "Traditional ayurvedic therapies and morning yoga overlooking the Aravalli hills.",
                image: "/yoga-wellness-retreat-mountains.jpg",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="bg-background p-8 rounded-3xl border border-border group hover:border-accent/50 transition-colors animate-fade-in"
                style={{ animationDelay: `${idx * 0.2}s` }}
              >
                <div className="relative h-64 mb-6 rounded-2xl overflow-hidden">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-2xl font-serif mb-4 text-primary">{service.title}</h3>
                <p className="text-foreground/70 leading-relaxed mb-6">{service.desc}</p>
                <div className="h-px w-full bg-border group-hover:bg-accent transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why-us" className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-square">
              <Image
                src="/nature-retreat-sunset.jpg"
                alt="Why Us"
                fill
                className="object-cover rounded-full border-[12px] border-white/10"
              />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-serif mb-12">Why Leoasaretreat?</h2>
              <ul className="space-y-8">
                {[
                  {
                    title: "Unmatched Privacy",
                    text: "Each stay is situated to ensure absolute seclusion and tranquility.",
                  },
                  { title: "Authentic Experience", text: "Deeply rooted in Jaipur's culture and natural ecosystem." },
                  {
                    title: "Concierge Excellence",
                    text: "Personalized service that anticipates your needs before you do.",
                  },
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-4 group">
                    <CheckCircle2 className="w-6 h-6 text-accent shrink-0 group-hover:scale-125 transition-transform" />
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-white/70">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        {/* Large background text inspired by CPF image */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-serif font-bold text-white/[0.03] pointer-events-none whitespace-nowrap">
          LEOASA
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-accent uppercase tracking-widest text-sm font-bold mb-4 block">Testimonials</span>
              <h2 className="text-4xl md:text-6xl font-serif text-primary">Voices of Calm</h2>
            </div>
            <p className="max-w-md text-foreground/60 italic">
              "The most profound luxury is the ability to stop time. Leoasaretreat does exactly that."
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                name: "Elena R.",
                role: "Creative Director",
                text: "An architectural masterpiece. The way the light hits the stone at sunset is something I'll never forget. A truly world-class experience right in the heart of nature.",
              },
              {
                name: "Vikram S.",
                role: "Architect",
                text: "The attention to detail is staggering. It's rare to find a place that respects the landscape so deeply while providing such high-end luxury. My new annual retreat.",
              },
            ].map((t, idx) => (
              <div
                key={idx}
                className="bg-secondary/20 p-10 rounded-3xl relative animate-fade-in"
                style={{ animationDelay: `${idx * 0.2}s` }}
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-xl mb-8 leading-relaxed font-serif text-primary">"{t.text}"</p>
                <div>
                  <p className="font-bold text-lg">{t.name}</p>
                  <p className="text-foreground/50 text-sm">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-secondary/40">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif mb-12 text-primary">
                Let's start <br /> planning your stay.
              </h2>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-primary p-3 rounded-xl">
                    <MapPin className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Our Location</h4>
                    <p className="text-foreground/70">Aravalli Hills Foot, Jaipur, Rajasthan 302001</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary p-3 rounded-xl">
                    <Phone className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Call Us</h4>
                    <p className="text-foreground/70">+91 000 000 0000</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary p-3 rounded-xl">
                    <Mail className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email</h4>
                    <p className="text-foreground/70">stay@leoasaretreat.com</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-8 bg-background rounded-3xl shadow-lg animate-fade-in delay-2">
                <p className="mb-6 font-medium text-lg">Prefer a quick chat?</p>
                <WhatsAppCTA className="w-full justify-center" />
              </div>
            </div>

            <div className="bg-background p-10 rounded-3xl shadow-xl border border-border">
              <h3 className="text-2xl font-serif mb-8 text-primary">Inquiry Form</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase font-bold tracking-widest mb-2 opacity-50">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full bg-transparent border-b border-border py-2 focus:border-accent outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase font-bold tracking-widest mb-2 opacity-50">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full bg-transparent border-b border-border py-2 focus:border-accent outline-none transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase font-bold tracking-widest mb-2 opacity-50">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full bg-transparent border-b border-border py-2 focus:border-accent outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-bold tracking-widest mb-2 opacity-50">
                    Your Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full bg-transparent border-b border-border py-2 focus:border-accent outline-none transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-white py-4 rounded-full font-bold hover:bg-primary/90 transition-colors"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 bg-background border-t border-border">
        <div className="container mx-auto px-6 text-center md:text-left">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
            <div className="text-4xl font-serif font-bold text-primary">Leoasaretreat</div>
            <div className="flex gap-8 text-sm uppercase tracking-widest font-bold">
              <a href="#" className="hover:text-accent transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Booking Policy
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-y border-border">
            <div>
              <h5 className="font-bold mb-4 uppercase text-xs tracking-widest opacity-40">Contact</h5>
              <p className="text-lg">+91 000 000 0000</p>
              <p className="text-foreground/60 italic">Jaipur, Rajasthan</p>
            </div>
            <div className="md:col-span-2">
              <h5 className="font-bold mb-4 uppercase text-xs tracking-widest opacity-40">The Experience</h5>
              <p className="text-2xl font-serif max-w-lg leading-relaxed">
                Dedicated to providing a bridge between architectural elegance and the untamed wild.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center mt-12 text-xs text-foreground/40 uppercase tracking-widest gap-4">
            <p>© 2026 Leoasaretreat. All rights reserved.</p>
            <p>Jaipur, India • Crafted for Tranquility</p>
          </div>
        </div>

        {/* Large logo inspired by CPF image */}
        <div className="container mx-auto px-6 mt-12 opacity-[0.05] pointer-events-none overflow-hidden select-none">
          <h1 className="text-[25vw] font-serif font-bold leading-none -mb-12">LEOASA</h1>
        </div>
      </footer>
    </main>
  )
}
