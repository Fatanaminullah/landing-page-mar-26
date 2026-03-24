import { bgDefault } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionContact6Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionContact6({
  className,
  ...props
}: SectionContact6Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="container">
          <div className="py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="col-span-9">
                <h2 className="mb-8 text-2xl lg:text-5xl">
                  123 Demo Street <br /> New York, NY 12345
                </h2>
              </div>
              <div className="col-span-3 space-y-5">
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
        </div>
        <div className="relative">
          <div className="h-[400px] w-full">
            <Image
              src={bgDefault}
              alt="bg-default"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  )
}
