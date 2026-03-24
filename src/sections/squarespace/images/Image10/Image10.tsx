import { imgDummyBanner } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionImage10Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionImage10({
  className,
  ...props
}: SectionImage10Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="container">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="relative flex items-center">
              <p className="text-2xl">Make it stand out</p>
            </div>
            <div className="relative">
              <div className="absolute -left-0 top-1/2 z-10 aspect-[6/4] w-[250px] -translate-y-1/2 overflow-hidden rounded-lg lg:-left-[45%] lg:w-[400px]">
                <Image
                  src={imgDummyBanner}
                  alt="img-default"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative ml-auto aspect-[4/5] w-[80%] lg:aspect-[4/5] lg:w-full">
                <Image
                  src={imgDummyBanner}
                  alt="img-default"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
