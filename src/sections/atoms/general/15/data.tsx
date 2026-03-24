import { Blocks, PieChart, Layout, Target } from "lucide-react"

export const data = {
  status: true,
  list: [
    {
      id: 1,
      header: "Task Coordination",
      excerpt:
        "Easily manage and organize tasks to improve your workflow efficiency.",
      icon: <Target className="h-auto w-5" />,
      title: "Master Task Coordination",
      text: "Learn to easily manage and organize tasks to improve workflow efficiency. Explore how this simplifies task coordination for better results.",
      img: "https://shadcnblocks.com/images/block/placeholder-1.svg",
    },
    {
      id: 2,
      header: "Team Collaboration",
      excerpt:
        "Boost teamwork with intuitive communication and collaboration tools.",
      icon: <Layout className="h-auto w-5" />,
      title: "Effective Team Collaboration",
      text: "Improve team collaboration and communication with intuitive tools. Learn how to streamline teamwork and achieve project success with ease.",
      img: "https://shadcnblocks.com/images/block/placeholder-2.svg",
    },
    {
      id: 3,
      header: "Resource Management",
      excerpt:
        "Maximize resource use for greater efficiency and project success.",
      icon: <Blocks className="h-auto w-5" />,
      title: "Efficient Resource Management",
      text: "Maximize resource management and efficiency. Discover how to effectively utilize resources for greater productivity and project outcomes.",
      img: "https://shadcnblocks.com/images/block/placeholder-3.svg",
    },
    {
      id: 4,
      header: "System Integration",
      excerpt:
        "Integrate your tools seamlessly for a smoother, more efficient workflow.",
      icon: <PieChart className="h-auto w-5" />,
      title: "Streamlined System Integration",
      text: "Integrate systems and tools seamlessly for smoother workflows. Learn how to improve interoperability for more efficient processes.",
      img: "https://shadcnblocks.com/images/block/placeholder-4.svg",
    },
  ],
}
