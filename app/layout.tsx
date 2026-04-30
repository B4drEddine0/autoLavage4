import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { LanguageProvider } from "@/contexts/language-context"
import { ThemeProvider } from "@/contexts/theme-context"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "WASH & GO NADOR - Solutions de Lavage Modernes",
  description:
    "WASH & GO NADOR offre des solutions de lavage professionnelles, rapides et écologiques. Services de laverie automatique avec Wi-Fi gratuit, café et espace détente.",
  keywords: [
    "laverie",
    "nador",
    "wash and go",
    "lavage",
    "pressing",
    "laundromat",
    "morocco",
    "maroc",
  ],
  authors: [{ name: "WASH & GO NADOR" }],
  creator: "WASH & GO NADOR",
  openGraph: {
    title: "WASH & GO NADOR - Solutions de Lavage Modernes",
    description:
      "Lavage professionnel, rapide et écologique pour tous vos besoins",
    type: "website",
    locale: "fr_MA",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a14" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${inter.variable} bg-background`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
