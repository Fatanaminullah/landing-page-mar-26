import { bgDefault3 } from "@/assets"
import { StaticImageData } from "next/image"

type ImageResponse = {
  fileId: string
  name: string
  url: string | StaticImageData
  alt: string
  caption: string
  description: string
}

export const data = {
  status: true,
  title: "Welcome to Antikode Playground",
  label: "Antikode Playground",
  description:
    "Explore the Antikode Playground, a space for experimentation and creativity.",
  bg: {
    fileId: "bg-default-3",
    name: "Background Default 3",
    url: bgDefault3,
    alt: "Default background image",
    caption: "Default background",
    description: "This is the default background image for the banner.",
  } as ImageResponse,
  bgMobile: {
    fileId: "bg-default-3-mobile",
    name: "Background Default 3 Mobile",
    url: bgDefault3,
    alt: "Default background image for mobile",
    caption: "Default mobile background",
    description: "This is the default background image for the mobile banner.",
  } as ImageResponse,
}
