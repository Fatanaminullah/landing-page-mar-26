import { imgDummy1 } from "@/assets"
import { Marquee } from "@/components/anti/marquee"
import { cn } from "@/lib"
import Image from "next/image"

export type SectionContact3Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionContact3({
  className,
  ...props
}: SectionContact3Prop) {
  return (
    <>
      <section
        className={cn(`relative overflow-hidden py-10`, className)}
        {...props}
      >
        <div className="container">
          <Marquee className="text-9xl uppercase">
            contact us contact us contact us
          </Marquee>

          <div className="relative bottom-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="order-2 flex h-full items-end lg:order-1">
              <div className="mb-10 max-w-2xl space-y-10">
                <p className="text-balance">
                  It all begins with an idea. Maybe you want to launch a
                  business. Maybe you want to turn a hobby into something more.
                </p>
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
            <div className="relative order-1 lg:order-2">
              <div className="aspect-square">
                <Image
                  src={imgDummy1}
                  alt="bg-default"
                  fill
                  className="overflow-hidden rounded-3xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
