import * as React from "react"
import { cn } from "@/lib/utils"
import { Facebook, Twitter, Instagram, Youtube, Mail, MapPin, Phone } from "lucide-react"

interface FooterProps {
  onLinkClick: (id: string) => void
  className?: string
}

export function Footer({ onLinkClick, className }: FooterProps) {
  const sections = [
    {
      title: "Navigation",
      links: [
        { label: "Explore Courts", id: "courts" },
        { label: "Pricing Plans", id: "pricing" },
        { label: "About Club", id: "about" },
        { label: "Contact Us", id: "contact" },
      ]
    },
    {
      title: "Support",
      links: [
        { label: "FAQs", id: "faq" },
        { label: "Terms of Service", id: "terms-of-service" },
        { label: "Privacy Policy", id: "privacy-policy" },
        { label: "Refund Policy", id: "refund-policy" },
      ]
    }
  ]

  return (
    <footer className={cn("bg-neutral-900 text-white py-24 px-8", className)}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {/* Brand */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-neutral-900 font-black text-2xl tracking-tighter shadow-2xl">D</div>
              <span className="font-black text-2xl tracking-tighter">DAYO'S KITCHEN</span>
            </div>
            <p className="text-neutral-400 font-medium leading-relaxed max-w-xs">
              Premier dedicated pickleball court facilities and community court reservations in Calauag, Quezon.
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <button key={i} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white hover:text-neutral-900 transition-all">
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {sections.map((section) => (
            <div key={section.title} className="space-y-8">
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-neutral-500">{section.title}</h4>
              <nav className="flex flex-col gap-4">
                {section.links.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => onLinkClick(link.id)}
                    className="text-left text-neutral-400 font-bold hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>
          ))}

          {/* Contact */}
          <div className="space-y-8">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-neutral-500">Find Us</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4 text-neutral-400">
                <MapPin className="w-5 h-5 shrink-0 text-white" />
                <span className="font-bold">Brgy. Mulay, Calauag, Quezon, Philippines</span>
              </div>
              <div className="flex items-center gap-4 text-neutral-400">
                <Phone className="w-5 h-5 shrink-0 text-white" />
                <span className="font-bold">+63 917 123 4567</span>
              </div>
              <div className="flex items-center gap-4 text-neutral-400">
                <Mail className="w-5 h-5 shrink-0 text-white" />
                <span className="font-bold">hello@dayoskitchen.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-neutral-500 text-sm font-bold">
          <p>© 2026 Dayo's Kitchen Pickleball Court. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <button className="hover:text-white transition-colors">Cookies</button>
            <button className="hover:text-white transition-colors">Accessibility</button>
            <button className="hover:text-white transition-colors">Sitemap</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
