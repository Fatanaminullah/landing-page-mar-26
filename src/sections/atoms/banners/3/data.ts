import { bgDefault2 } from "@/assets"
import { ImageResponse } from "@/lib"

export const data = {
  status: true,
  title: "Welcome to Antikode",
  description:
    "We create beautiful and functional digital experiences for your business.",
  button: {
    label: "Learn More",
    link: "/about",
  },
  img: {
    url: bgDefault2,
  } as ImageResponse,
}
