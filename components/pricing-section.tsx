"use client"

import Image from "next/image"
import { Check, Sparkles, Zap, Calendar, Crown } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"

export function PricingSection() {
  const { t, language } = useLanguage()

  const pricingCards = [
    {
      icon: Zap,
      title: language === "ar" || language === "darija" ? "الغسيل" : language === "ber" ? "ⴰⵙⵉⵔⴷ" : "LAVAGE",
      price: "25",
      unit: "DH",
      period: language === "ar" || language === "darija" ? "/ غسلة" : language === "ber" ? "/ ⴰⵙⵉⵔⴷ" : "/ CYCLE",
      description: t.pricing.items[0].details,
      features: [
        language === "ar" || language === "darija" ? "غسيل 30 دقيقة" : language === "ber" ? "ⴰⵙⵉⵔⴷ 30 ⵜⵓⵙⴷⵉⴷⵉⵏ" : "Cycle de 30 minutes",
        t.pricing.items[3].service + " - " + t.pricing.items[3].price,
        t.pricing.items[4].service + " - " + t.pricing.items[4].price,
      ],
      popular: false,
      gradient: "from-blue-500 to-cyan-400",
    },
    {
      icon: Calendar,
      title: language === "ar" || language === "darija" ? "3 أشهر" : language === "ber" ? "3 ⵉⵢⵢⵉⵔⵏ" : "3 MOIS",
      price: "299",
      unit: "DH",
      period: language === "ar" || language === "darija" ? "/ 3 أشهر" : language === "ber" ? "/ 3 ⵉⵢⵢⵉⵔⵏ" : "/ 3 MOIS",
      description: t.pricing.items[1].details,
      features: [
        language === "ar" || language === "darija" ? "غسيل غير محدود" : language === "ber" ? "ⴰⵙⵉⵔⴷ ⵡⴰⵔ ⵜⵉⵍⴰⵙ" : "Lavages illimités",
        t.pricing.items[3].service + " - " + t.pricing.items[3].price,
        t.pricing.items[4].service + " - " + t.pricing.items[4].price,
        language === "ar" || language === "darija" ? "أولوية الخدمة" : language === "ber" ? "ⵜⴰⵏⴰⴼⵓⵜ ⵜⴰⵎⵣⵡⴰⵔⵓⵜ" : "Service prioritaire",
      ],
      popular: true,
      gradient: "from-primary to-accent",
    },
    {
      icon: Crown,
      title: language === "ar" || language === "darija" ? "6 أشهر" : language === "ber" ? "6 ⵉⵢⵢⵉⵔⵏ" : "6 MOIS",
      price: "700",
      unit: "DH",
      period: language === "ar" || language === "darija" ? "/ 6 أشهر" : language === "ber" ? "/ 6 ⵉⵢⵢⵉⵔⵏ" : "/ 6 MOIS",
      description: t.pricing.items[2].details,
      features: [
        language === "ar" || language === "darija" ? "غسيل غير محدود" : language === "ber" ? "ⴰⵙⵉⵔⴷ ⵡⴰⵔ ⵜⵉⵍⴰⵙ" : "Lavages illimités",
        t.pricing.items[3].service + " - " + t.pricing.items[3].price,
        t.pricing.items[4].service + " - " + t.pricing.items[4].price,
        language === "ar" || language === "darija" ? "أولوية الخدمة" : language === "ber" ? "ⵜⴰⵏⴰⴼⵓⵜ ⵜⴰⵎⵣⵡⴰⵔⵓⵜ" : "Service prioritaire",
        language === "ar" || language === "darija" ? "أفضل قيمة" : language === "ber" ? "ⴰⵃⵙⵏ ⴰⵣⴰⵍ" : "Meilleure valeur",
      ],
      popular: false,
      gradient: "from-amber-500 to-orange-400",
    },
  ]

  return (
    <section id="pricing" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-40 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold tracking-wider text-primary uppercase">
              {t.pricing.subtitle}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-6 uppercase">
            {t.pricing.title}
          </h2>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricingCards.map((card, index) => (
            <Card 
              key={index} 
              className={`relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                card.popular ? "border-primary shadow-lg shadow-primary/10 scale-105 md:scale-110 z-10" : "hover:border-primary/30"
              }`}
            >
              {card.popular && (
                <div className="absolute top-0 right-0 left-0">
                  <div className={`bg-gradient-to-r ${card.gradient} text-white text-xs font-bold tracking-wider uppercase text-center py-1.5`}>
                    {language === "ar" || language === "darija" ? "الأكثر طلبا" : language === "ber" ? "ⴰⵎⴰⵢⵏⵓ" : "POPULAIRE"}
                  </div>
                </div>
              )}
              
              <CardHeader className={`text-center ${card.popular ? "pt-10" : "pt-8"} pb-4`}>
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <card.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-bold tracking-wider text-foreground uppercase mb-2">
                  {card.title}
                </h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-foreground">{card.price}</span>
                  <span className="text-lg font-semibold text-muted-foreground">{card.unit}</span>
                </div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {card.period}
                </p>
                <p className="text-sm text-muted-foreground mt-3">
                  {card.description}
                </p>
              </CardHeader>
              
              <CardContent className="pb-8">
                <ul className="space-y-3 mb-6">
                  {card.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${card.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <Check className="h-3 w-3 text-white" />
                      </div>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  asChild 
                  className={`w-full h-12 font-bold tracking-wider uppercase rounded-full ${
                    card.popular 
                      ? "bg-gradient-to-r from-primary to-accent hover:opacity-90" 
                      : ""
                  }`}
                  variant={card.popular ? "default" : "outline"}
                >
                  <a href="tel:+212776630117">
                    {language === "ar" || language === "darija" ? "احجز الآن" : language === "ber" ? "ⵙⵙⵓⵜⵔ ⴷⵖⵉ" : "RÉSERVER"}
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional info */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-4 md:gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" />
              <span>{t.pricing.items[3].service} - <strong className="text-foreground">{t.pricing.items[3].price}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" />
              <span>{t.pricing.items[4].service} - <strong className="text-foreground">{t.pricing.items[4].price}</strong></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
