import { bgDefault } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionContact7Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionContact7({
  className,
  ...props
}: SectionContact7Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex items-center justify-center">
            <div className="space-y-10 py-10 text-center lg:space-y-14 lg:py-0">
              <h2 className="text-4xl lg:text-5xl">Visit Us</h2>

              <div>
                123 Demo Street <br /> New York, NY 12345
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-bold">Hours</h4>
                  <p>Monday-Friday</p>
                  <p>10am-6pm</p>
                </div>
                <div>
                  <h4 className="font-bold">Phone</h4>
                  <p>(555) 555-555</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square">
              <Image
                src={bgDefault}
                alt="bg-default"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
