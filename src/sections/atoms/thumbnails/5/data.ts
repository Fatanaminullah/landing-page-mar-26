import { imgDummy1 } from "@/assets"
import { ImageResponse } from "@/lib"

export const data = {
  status: true,
  title: "Latest News",
  text: "Stay updated with the latest news from around the world.",
  button: {
    label: "View All News",
    link: "#",
  },
  lists: [
    {
      img: { url: imgDummy1, fileId: "", name: "" } as ImageResponse,
      title: "Breaking News 1",
      text: "The stock market saw a significant increase today, with major indices closing at record highs.",
      button: {
        label: "Read More",
        link: "#",
      },
    },
    {
      img: { url: imgDummy1, fileId: "", name: "" } as ImageResponse,
      title: "Breaking News 2",
      text: "A new technological breakthrough promises to revolutionize the way we interact with our devices.",
      button: {
        label: "Read More",
        link: "#",
      },
    },
    {
      img: { url: imgDummy1, fileId: "", name: "" } as ImageResponse,
      title: "Breaking News 3",
      text: "Scientists have discovered a new species of bird in the Amazon rainforest.",
      button: {
        label: "Read More",
        link: "#",
      },
    },
  ],
}
