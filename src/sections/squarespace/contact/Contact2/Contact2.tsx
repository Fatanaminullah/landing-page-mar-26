import { cn } from "@/lib/utils"
import { Contact2Form } from "../components/Contact2Form"
import { FaFacebookF, FaInstagram } from "react-icons/fa"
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

export type SectionContact2Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionContact2({
  className,
  ...props
}: SectionContact2Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="mb-6">
              <div className="mb-5 space-y-3 lg:mb-10">
                <h2 className="mb-4 text-4xl">Contact Us</h2>
                <div>
                  <p>email@example.com</p>
                  <p>(555) 555-5555</p>
                </div>
                <div>
                  <p>123 Demo Street</p>
                  <p>New York, NY 12345</p>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-4">
                  {socmedIcons.map((item, i) => (
                    <div key={i}>
                      <a
                        href={item.href}
                        className="text-1xl"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.icon}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <Contact2Form />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
