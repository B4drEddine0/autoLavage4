"use client"

import Image from "next/image"
import { Clock, Wifi, Leaf, Sparkles, Wind, CreditCard, Droplets, Zap, Shield, Coffee } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function ServicesSection() {
  const { t } = useLanguage()

  const services = [
    {
      icon: Zap,
      title: t.services.speed.title,
      subtitle: t.services.speed.subtitle,
      description: t.services.speed.description,
      gradient: "from-blue-500 to-cyan-400",
    },
    {
      icon: Coffee,
      title: t.services.lounge.title,
      subtitle: t.services.lounge.subtitle,
      description: t.services.lounge.description,
      gradient: "from-amber-500 to-orange-400",
    },
    {
      icon: Leaf,
      title: t.services.eco.title,
      subtitle: t.services.eco.subtitle,
      description: t.services.eco.description,
      gradient: "from-green-500 to-emerald-400",
    },
    {
      icon: Shield,
      title: t.services.quality.title,
      subtitle: t.services.quality.subtitle,
      description: t.services.quality.description,
      gradient: "from-violet-500 to-purple-400",
    },
    {
      icon: Sparkles,
      title: t.services.environment.title,
      subtitle: t.services.environment.subtitle,
      description: t.services.environment.description,
      gradient: "from-pink-500 to-rose-400",
    },
    {
      icon: CreditCard,
      title: t.services.payment.title,
      subtitle: t.services.payment.subtitle,
      description: t.services.payment.description,
      gradient: "from-teal-500 to-cyan-400",
    },
  ]

  return (
    <section id="services" className="py-24 lg:py-32 bg-secondary/30 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <Droplets className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold tracking-wider text-primary uppercase">
              WASH & GO
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-6 uppercase">
            {t.services.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        {/* Services Grid - Bento Style */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-2xl p-8 border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
            >
              {/* Icon Container */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="h-7 w-7 text-white" />
              </div>
              
              {/* Content */}
              <h3 className="text-lg font-bold tracking-tight text-foreground mb-2 uppercase">
                {service.title}
              </h3>
              <p className="text-sm font-semibold text-primary mb-3">
                {service.subtitle}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>

              {/* Hover gradient line */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient} rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            </div>
          ))}
        </div>

        {/* Feature Showcase with Images */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Main Feature */}
          <div className="relative group rounded-3xl overflow-hidden h-96 lg:h-auto">
            <Image
              src="/images/washing-machine-2.jpg"
              alt="Modern washing equipment"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <Zap className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xs font-bold tracking-widest text-primary uppercase">
                  PROFESSIONAL EQUIPMENT
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground uppercase mb-2">
                {t.services.quality.subtitle}
              </h3>
              <p className="text-muted-foreground max-w-md">
                {t.services.quality.description}
              </p>
            </div>
          </div>

          {/* Secondary Features */}
          <div className="grid gap-8">
            <div className="relative group rounded-3xl overflow-hidden h-44">
              <Image
                src="/images/lounge.jpg"
                alt="Relaxation lounge"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
              <div className="absolute inset-0 flex items-center p-8">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center">
                      <Coffee className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-amber-500 uppercase">
                      LOUNGE AREA
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground uppercase">
                    {t.services.lounge.subtitle}
                  </h3>
                </div>
              </div>
            </div>

            <div className="relative group rounded-3xl overflow-hidden h-44">
              <Image
                src="/images/washing-machine-1.jpg"
                alt="Modern laundromat"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
              <div className="absolute inset-0 flex items-center p-8">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                      <Leaf className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-green-500 uppercase">
                      ECO-FRIENDLY
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground uppercase">
                    {t.services.eco.subtitle}
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
