"use client"

import Image from "next/image"
import { Phone, MapPin, Instagram, MessageCircle, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"

export function ContactSection() {
  const { t, language } = useLanguage()

  const contactCards = [
    {
      icon: Phone,
      title: t.contact.phone,
      value: "+212 776 630 117",
      description: language === "ar" || language === "darija" ? "اتصل بنا مباشرة" : language === "ber" ? "ⵙⵉⵡⵍ ⴰⵖ ⵓⵙⵔⵉⴷ" : "Call us directly",
      href: "tel:+212776630117",
      gradient: "from-blue-500 to-cyan-400",
      cta: language === "ar" || language === "darija" ? "اتصل الآن" : language === "ber" ? "ⵙⵉⵡⵍ ⴷⵖⵉ" : "CALL NOW",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: "+212 776 630 117",
      description: language === "ar" || language === "darija" ? "راسلنا على واتساب" : language === "ber" ? "ⴰⵔⵉ ⴰⵖ ⵙ WhatsApp" : "Message us on WhatsApp",
      href: "https://wa.me/212776630117",
      gradient: "from-green-500 to-emerald-400",
      cta: language === "ar" || language === "darija" ? "واتساب" : language === "ber" ? "WhatsApp" : "WHATSAPP",
    },
    {
      icon: Instagram,
      title: "Instagram",
      value: "@wash__g0",
      description: t.contact.instagramDesc,
      href: "https://instagram.com/wash__g0",
      gradient: "from-pink-500 to-rose-400",
      cta: language === "ar" || language === "darija" ? "تابعنا" : language === "ber" ? "ⴹⴼⴰⵕ ⴰⵖ" : "FOLLOW US",
    },
  ]

  return (
    <section id="contact" className="py-24 lg:py-32 bg-secondary/30 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <Image
              src="/images/logo-white.png"
              alt="WASH & GO"
              width={32}
              height={32}
              className="w-8 h-8 object-contain"
            />
            <span className="text-sm font-semibold tracking-wider text-primary uppercase">
              WASH & GO NADOR
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-6 uppercase">
            {t.contact.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
          {contactCards.map((card, index) => (
            <Card 
              key={index} 
              className="group relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/30"
            >
              <CardContent className="p-8 text-center">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <card.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-foreground mb-2 uppercase">
                  {card.title}
                </h3>
                <p className="text-xl font-bold text-primary mb-2">
                  {card.value}
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  {card.description}
                </p>
                <Button 
                  asChild 
                  className={`w-full h-11 font-bold tracking-wider uppercase rounded-full bg-gradient-to-r ${card.gradient} hover:opacity-90 border-0`}
                >
                  <a href={card.href} target={card.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    {card.cta}
                  </a>
                </Button>
              </CardContent>
              
              {/* Hover gradient line */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            </Card>
          ))}
        </div>

        {/* Location Card */}
        <Card className="max-w-4xl mx-auto overflow-hidden">
          <CardContent className="p-0">
            <div className="grid md:grid-cols-2">
              {/* Map placeholder / Info */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-400 flex items-center justify-center shadow-lg">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-foreground uppercase">
                    {t.contact.location}
                  </h3>
                </div>
                <p className="text-lg text-foreground font-semibold mb-2">
                  {t.contact.locationText}
                </p>
                <p className="text-muted-foreground mb-6">
                  {t.contact.locationDesc}
                </p>
                
                {/* Opening Hours */}
                <div className="flex items-center gap-3 p-4 bg-secondary/50 rounded-xl">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-bold text-foreground uppercase">
                      {language === "ar" || language === "darija" ? "أوقات العمل" : language === "ber" ? "ⵜⵉⵣⵉ ⵏ ⵜⵡⵓⵔⵉ" : "OPENING HOURS"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {language === "ar" || language === "darija" ? "كل يوم 7:00 - 22:00" : language === "ber" ? "ⴽⵓ ⴰⵙⵙ 7:00 - 22:00" : "Every day 7:00 - 22:00"}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Logo Section */}
              <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center p-12">
                <Image
                  src="/images/logo-white.png"
                  alt="WASH & GO"
                  width={220}
                  height={220}
                  className="drop-shadow-2xl"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
