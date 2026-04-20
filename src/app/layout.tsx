import type { Metadata } from "next"
import { Manrope, IBM_Plex_Mono } from "next/font/google"
import "./globals.css"

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
})

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
})

export const metadata: Metadata = {
  title: "ConstructFlow",
  description: "ERP/CRM para construcciones electromecánicas y obras civiles",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${manrope.variable} ${ibmPlexMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}
