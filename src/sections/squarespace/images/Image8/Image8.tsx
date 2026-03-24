import { imgDummyBanner } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionImage8Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionImage8({
  className,
  ...props
}: SectionImage8Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="relative">
            <div className="aspect-square">
              <Image
                src={imgDummyBanner}
                alt="img-default"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative h-[300px] w-[300px] overflow-hidden rounded-full">
              <Image
                src={imgDummyBanner}
                alt="img-default"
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
