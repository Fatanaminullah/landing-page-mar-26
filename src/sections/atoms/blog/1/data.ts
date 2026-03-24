import { imgDummy1, imgDummy2, imgDummy3 } from "@/assets"
import { ImageResponse } from "@/lib"

export const data = {
  status: true,
  title: "Latest Update",
  lists: [
    {
      img: {
        url: imgDummy1,
      } as ImageResponse,
      title: "Investment Guide",
      text: "Learn how to invest in the stock market.",
      button: {
        label: "Read More",
        link: "#",
      },
    },
    {
      img: {
        url: imgDummy2,
      } as ImageResponse,
      title: "Investment Guide",
      text: "Learn how to invest in the stock market.",
      button: {
        label: "Read More",
        link: "#",
      },
    },
    {
      img: {
        url: imgDummy3,
      } as ImageResponse,
      title: "Investment Guide",
      text: "Learn how to invest in the stock market.",
      button: {
        label: "Read More",
        link: "#",
      },
    },
  ],
}
