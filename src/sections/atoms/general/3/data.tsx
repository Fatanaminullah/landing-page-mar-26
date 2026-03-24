import { Blocks, Infinity, Laptop, ListEnd, Zap, ZoomIn } from "lucide-react"

export const data = {
  status: true,
  title: "Build your own website with our UI blocks",
  list: [
    {
      title: "Quality",
      text: "Our UI blocks are designed with quality in mind. We make sure that every block is pixel perfect and visually appealing.",
      icon: <ZoomIn className="size-6" />,
      button: {
        link: "#",
        label: "Learn More",
      },
    },
    {
      title: "Customizable",
      text: "You can easily customize our UI blocks to fit your needs. Change colors, fonts, and more with our easy-to-use interface.",
      icon: <Blocks className="size-6" />,
      button: {
        link: "#",
        label: "Learn More",
      },
    },
    {
      title: "Responsive",
      text: "Our UI blocks are fully responsive and look great on any device. No matter the screen size, your website will look amazing.",
      icon: <Laptop className="size-6" />,
      button: {
        link: "#",
        label: "Learn More",
      },
    },
    {
      title: "Easy to Use",
      text: "Our UI blocks are easy to use and require no coding knowledge. Simply drag and drop the blocks you want and you are good to go.",
      icon: <ListEnd className="size-6" />,
      button: {
        link: "#",
        label: "Learn More",
      },
    },
    {
      title: "Fast",
      text: "Our UI blocks are optimized for speed and performance. Your website will load fast and provide a great user experience.",
      icon: <Zap className="size-6" />,
      button: {
        link: "#",
        label: "Learn More",
      },
    },
    {
      title: "Modern",
      text: "Our UI blocks are designed with modern trends in mind. Your website will look fresh and up-to-date with our blocks.",
      icon: <Infinity className="size-6" />,
      button: {
        link: "#",
        label: "Learn More",
      },
    },
  ],
}
