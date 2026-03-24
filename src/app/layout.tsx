import type { Metadata } from "next"
import "./globals.css"
import "swiper/css"
import { baseMetadata } from "@/lib/metadata"
import { ThemeProvider } from "@/components/theme-provider"
import AbTestingProvider from "@/components/abtesting-provider"
import { Figtree } from "next/font/google"

const figtree = Figtree({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
})

export const metadata: Metadata = baseMetadata

export const viewport = {
  maximumScale: 1, // Disable auto-zoom on mobile Safari
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${figtree.variable} min-h-screen bg-background font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <AbTestingProvider>{children}</AbTestingProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
