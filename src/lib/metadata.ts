import { Metadata } from "next"
import { SITE_URL } from "./constants"

// setup SEO here
const title = ""
const description = ""

export const baseMetadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}`),
  // use this format if the title is dynamic
  // title: {
  //   default: `${title}`,
  //   template: `${title} | %s`,
  // },
  title: `${title}`,
  openGraph: {
    type: "website",
    title: `${title}`,
    description: `${description}`,
    siteName: `${title}`,
    images: [
      {
        url: `/icons/richlink.jpg`,
      },
    ],
  },

  // use this format if the logo has light and dark
  // icons: {
  //   icon: [
  //     {
  //       media: "(prefers-color-scheme: light)",
  //       url: "/icons/",
  //       href: "/icons/",
  //     },
  //     {
  //       media: "(prefers-color-scheme: dark)",
  //       url: "/icons/",
  //       href: "/icons/",
  //     },
  //   ],
  // },

  // use this format if the logo has only one variant
  icons: [
    { rel: "icon", url: "/icons/favicon-32x32.png" },
    { rel: "apple-touch-icon", url: "/icons/apple-touch-icon.png" },
  ],
  twitter: {
    card: "summary_large_image",
    site: `${title}`,
    creator: "Antikode",
    images: `/icons/richlink.jpg`,
  },
  description: `${description}`,
  authors: [{ name: "Antikode Team", url: "https://antikode.com" }],
  robots: "index, follow",
}
