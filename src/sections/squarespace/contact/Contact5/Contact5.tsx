import { cn } from "@/lib/utils"
import Image from "next/image"
import { Contact5Form } from "../components/Contact5Form"
import { imgDummy1 } from "@/assets"

export type SectionContact5Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionContact5({
  className,
  ...props
}: SectionContact5Prop) {
  return (
    <>
      <section
        className={cn(`relative overflow-hidden py-10`, className)}
        {...props}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="order-1 flex h-full items-center justify-center py-10 lg:order-2 lg:py-0">
            <div className="container">
              <h2 className="mb-5 text-5xl uppercase lg:text-9xl">Contact</h2>

              <div>
                <Contact5Form />
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square">
              <Image
                src={imgDummy1}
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
