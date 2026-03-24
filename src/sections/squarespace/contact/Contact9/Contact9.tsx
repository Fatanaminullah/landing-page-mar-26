import { cn } from "@/lib/utils"
import { FaInstagram, FaFacebookF } from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6"

const socmedIcons = [
  {
    icon: <FaInstagram />,
    href: "#",
  },
  {
    icon: <FaXTwitter />,
    href: "#",
  },
  {
    icon: <FaFacebookF />,
    href: "#",
  },
]

export type SectionContact9Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionContact9({
  className,
  ...props
}: SectionContact9Prop) {
  return (
    <>
      <section className={cn(`relative py-40`, className)} {...props}>
        <div className="container">
          <h2 className="mb-8 text-center text-3xl">Follow our journey</h2>

          <div className="flex items-center justify-center gap-4">
            {socmedIcons.map((item, i) => (
              <div key={i}>
                <a
                  href={item.href}
                  className="text-3xl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.icon}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
