import { imgDummy1, imgDummy2, imgDummy3 } from "@/assets"
import { ImageResponse } from "@/lib"

export const data = {
  status: true,
  title: "Latest News",
  text: "Stay updated with the latest news from around the world.",
  lists: [
    {
      img: {
        url: imgDummy2,
      } as ImageResponse,
      title: "Global Market Update",
      text: "The global stock markets have shown a significant increase today.",
    },
    {
      img: {
        url: imgDummy3,
      } as ImageResponse,
      title: "Tech Innovations",
      text: "A new breakthrough in AI technology is set to revolutionize the industry.",
    },
    {
      img: {
        url: imgDummy1,
      } as ImageResponse,
      title: "Health and Wellness",
      text: "Recent studies show the benefits of a balanced diet and regular exercise.",
    },
    {
      img: {
        url: imgDummy2,
      } as ImageResponse,
      title: "Environmental News",
      text: "Efforts to combat climate change are gaining momentum worldwide.",
    },
    {
      img: {
        url: imgDummy3,
      } as ImageResponse,
      title: "Political Insights",
      text: "The latest political developments are shaping the future of global relations.",
    },
    {
      img: {
        url: imgDummy1,
      } as ImageResponse,
      title: "Sports Highlights",
      text: "Catch up on the latest scores and highlights from your favorite sports.",
    },
  ],
}
