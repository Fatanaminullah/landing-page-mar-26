import { bgDefault3 } from "@/assets"
import { ImageResponse } from "@/lib"

export const data = {
  status: true,
  lists: [
    {
      label: "Label 1",
      title: "Welcome to Antiplayground",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      button: {
        label: "Learn More",
        link: "/learn-more",
      },
      img: {
        url: bgDefault3,
      } as ImageResponse,
    },
    {
      label: "Label 2",
      title: "Explore Our Features",
      description:
        "Discover the amazing features we offer to make your experience unforgettable.",
      button: {
        label: "Get Started",
        link: "/get-started",
      },
      img: {
        url: bgDefault3,
      } as ImageResponse,
    },
    {
      label: "Label 3",
      title: "Join Our Community",
      description:
        "Be a part of our growing community and enjoy exclusive benefits.",
      button: {
        label: "Sign Up",
        link: "/sign-up",
      },
      img: {
        url: bgDefault3,
      } as ImageResponse,
    },
  ],
}
