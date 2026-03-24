import { imgDummy1 } from "@/assets"
import { ImageResponse } from "@/lib"

export const data = {
  status: true,
  title: "Latest Update",
  text: "Every step covered—simplify your investments.",
  lists: [
    {
      img: { url: imgDummy1, fileId: "", name: "" } as ImageResponse,
      title: "Investment Guide",
      text: "Learn how to invest in the stock market.",
      button: {
        label: "Read More",
        link: "#",
      },
    },
    {
      img: { url: imgDummy1, fileId: "", name: "" } as ImageResponse,
      title: "Investment Guide",
      text: "Learn how to invest in the stock market.",
      button: {
        label: "Read More",
        link: "#",
      },
    },
    {
      img: { url: imgDummy1, fileId: "", name: "" } as ImageResponse,
      title: "Investment Guide",
      text: "Learn how to invest in the stock market.",
      button: {
        label: "Read More",
        link: "#",
      },
    },
  ],
}
