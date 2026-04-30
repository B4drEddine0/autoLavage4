"use client"

import { Droplets, Clock, Users, Star } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function StatsSection() {
  const { language } = useLanguage()

  const stats = [
    {
      icon: Droplets,
      value: "30",
      unit: "MIN",
      label: language === "ar" || language === "darija" ? "دورة سريعة" : language === "ber" ? "ⴰⵙⵉⵔⴷ ⴰⵣⵣⵉⴳⵣ" : "EXPRESS CYCLE",
    },
    {
      icon: Clock,
      value: "7/7",
      unit: "DAYS",
      label: language === "ar" || language === "darija" ? "مفتوح كل يوم" : language === "ber" ? "ⵉⵍⴷⵉ ⴽⵓ ⴰⵙⵙ" : "OPEN DAILY",
    },
    {
      icon: Users,
      value: "500+",
      unit: "",
      label: language === "ar" || language === "darija" ? "عملاء سعداء" : language === "ber" ? "ⵉⵎⵙⴰⵖⵏ ⵉⴼⵔⵃⴰⵏⵏ" : "HAPPY CLIENTS",
    },
    {
      icon: Star,
      value: "5.0",
      unit: "",
      label: language === "ar" || language === "darija" ? "تقييم العملاء" : language === "ber" ? "ⵜⵉⵖⵔⵉ ⵏ ⵉⵎⵙⴰⵖⵏ" : "CUSTOMER RATING",
    },
  ]

  return (
    <section className="py-16 bg-primary relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/10 mb-4">
                <stat.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-primary-foreground mb-1">
                {stat.value}
                <span className="text-lg ml-1">{stat.unit}</span>
              </div>
              <p className="text-sm font-semibold tracking-wider text-primary-foreground/80 uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
