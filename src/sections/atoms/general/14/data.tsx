import {
  Atom,
  Box,
  GitGraph,
  Hourglass,
  Layout,
  ShieldCheck,
} from "lucide-react"

export const data = {
  status: true,
  teamLeads: {
    title: "Team Leads",
    text: "Our team leads are experienced professionals who guide the team to success.",
    buttons: [
      { label: "Meet the Team", href: "/team" },
      { label: "Our Projects", href: "/projects" },
    ],
    features: [
      { icon: <Atom />, text: "Innovative solutions" },
      { icon: <Box />, text: "Efficient project management" },
      { icon: <GitGraph />, text: "Collaborative environment" },
    ],
  },
  developers: {
    title: "Developers",
    text: "Our developers are skilled in the latest technologies and best practices.",
    buttons: [
      { label: "Join Us", href: "/careers" },
      { label: "Our Blog", href: "/blog" },
    ],
    features: [
      { icon: <Hourglass />, text: "Timely delivery" },
      { icon: <Layout />, text: "User-friendly designs" },
      { icon: <ShieldCheck />, text: "Secure code" },
    ],
  },
}
