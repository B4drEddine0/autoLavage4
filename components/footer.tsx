"use client"

import Link from "next/link"
import Image from "next/image"
import { Phone, Instagram, MessageCircle, Droplets } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function Footer() {
  const { t, language } = useLanguage()

  const socialLinks = [
    {
      icon: Instagram,
      href: "https://instagram.com/wash__g0",
      label: "Instagram",
      gradient: "from-pink-500 to-rose-400",
    },
    {
      icon: MessageCircle,
      href: "https://wa.me/212776630117",
      label: "WhatsApp",
      gradient: "from-green-500 to-emerald-400",
    },
    {
      icon: Phone,
      href: "tel:+212776630117",
      label: "Phone",
      gradient: "from-blue-500 to-cyan-400",
    },
  ]

  return (
    <footer className="bg-card border-t border-border relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid md:grid-cols-3 gap-12 items-center">
          {/* Logo & Brand */}
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center gap-4 mb-6 group">
              <Image
                src="/images/logo-white.png"
                alt="WASH & GO"
                width={60}
                height={60}
                className="w-14 h-14 object-contain group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight text-foreground leading-none">
                  WASH<span className="text-primary">&</span>GO
                </span>
                <span className="text-xs font-medium tracking-wider text-primary uppercase">
                  NADOR, MOROCCO
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground text-center md:text-left max-w-xs">
              {language === "ar" || language === "darija" 
                ? "خدمة غسيل احترافية وسريعة وصديقة للبيئة" 
                : language === "ber" 
                ? "ⵜⴰⵏⴰⴼⵓⵜ ⵏ ⵓⵙⵉⵔⴷ ⵜⴰⵎⵙⴽⴰⵔⵜ" 
                : "Professional, fast and eco-friendly laundry service"}
            </p>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center gap-4">
            <p className="text-sm font-bold tracking-wider text-foreground uppercase mb-2">
              {t.contact.phone}
            </p>
            <a
              href="tel:+212776630117"
              className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors"
            >
              +212 776 630 117
            </a>
            <a
              href="https://instagram.com/wash__g0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Instagram className="h-4 w-4" />
              @wash__g0
            </a>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center md:items-end">
            <p className="text-sm font-bold tracking-wider text-foreground mb-6 uppercase">
              {t.footer.followUs}
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${social.gradient} flex items-center justify-center shadow-lg hover:scale-110 transition-transform`}
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5 text-white" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} WASH & GO NADOR. {t.footer.rights}.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Droplets className="h-4 w-4 text-primary" />
              <span>
                {language === "ar" || language === "darija" 
                  ? "صُنع بحب في الناظور" 
                  : language === "ber" 
                  ? "ⵉⵜⵜⵓⵙⴽⴰⵔ ⵙ ⵜⴰⵢⵔⵉ ⴳ ⵏⵏⴰⴹⵓⵔ" 
                  : "Made with love in Nador"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
