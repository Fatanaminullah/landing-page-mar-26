import { imgDummy1 } from "@/assets"
import { ImageResponse } from "@/lib"

export const data = {
  status: true,
  title: "Latest News",
  text: "Stay updated with the latest news and updates.",
  tabs: [
    {
      value: "tab1",
      label: "Technology",
      lists: [
        {
          img: {
            url: imgDummy1,
          } as ImageResponse,
          title: "Tech News 1",
        },
        {
          img: {
            url: imgDummy1,
          } as ImageResponse,
          title: "Tech News 2",
        },
        {
          img: {
            url: imgDummy1,
          } as ImageResponse,
          title: "Tech News 3",
        },
        {
          img: {
            url: imgDummy1,
          } as ImageResponse,
          title: "Tech News 4",
        },
      ],
    },
    {
      value: "tab2",
      label: "Business",
      lists: [
        {
          img: {
            url: imgDummy1,
          } as ImageResponse,
          title: "Business News 1",
        },
        {
          img: {
            url: imgDummy1,
          } as ImageResponse,
          title: "Business News 2",
        },
        {
          img: {
            url: imgDummy1,
          } as ImageResponse,
          title: "Business News 3",
        },
        {
          img: {
            url: imgDummy1,
          } as ImageResponse,
          title: "Business News 4",
        },
      ],
    },
    {
      value: "tab3",
      label: "Entertainment",
      lists: [
        {
          img: {
            url: imgDummy1,
          } as ImageResponse,
          title: "Entertainment News 1",
        },
        {
          img: {
            url: imgDummy1,
          } as ImageResponse,
          title: "Entertainment News 2",
        },
        {
          img: {
            url: imgDummy1,
          } as ImageResponse,
          title: "Entertainment News 3",
        },
        {
          img: {
            url: imgDummy1,
          } as ImageResponse,
          title: "Entertainment News 4",
        },
      ],
    },
    {
      value: "tab4",
      label: "Sports",
      lists: [
        {
          img: {
            url: imgDummy1,
          } as ImageResponse,
          title: "Sports News 1",
        },
        {
          img: {
            url: imgDummy1,
          } as ImageResponse,
          title: "Sports News 2",
        },
        {
          img: {
            url: imgDummy1,
          } as ImageResponse,
          title: "Sports News 3",
        },
        {
          img: {
            url: imgDummy1,
          } as ImageResponse,
          title: "Sports News 4",
        },
      ],
    },
  ],
}
