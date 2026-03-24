import type { Preview } from "@storybook/nextjs"
import "src/app/globals.css"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import React from "react"
import { Figtree } from "next/font/google"

const figtree = Figtree({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
})

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className={`${figtree.variable} font-sans`}>
        <Story />
      </div>
    ),
  ],
}

export default preview
