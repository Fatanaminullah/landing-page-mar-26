import { imgDummyBanner } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionImage6Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionImage6({
  className,
  ...props
}: SectionImage6Prop) {
  return (
    <>
      <section
        className={cn(`relative overflow-hidden py-24`, className)}
        {...props}
      >
        <div className="container relative">
          <div className="absolute left-8 top-0 z-10 aspect-[6/4] w-[200px] -translate-y-1/2 overflow-hidden rounded-xl lg:-left-[50%] lg:top-1/2 lg:w-[400px]">
            <Image
              src={imgDummyBanner}
              alt="img-default"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-[20%] right-8 z-10 aspect-[6/4] w-[200px] overflow-hidden rounded-xl lg:-right-[50%] lg:-top-[10%] lg:w-[400px]">
            <Image
              src={imgDummyBanner}
              alt="img-default"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative mx-auto aspect-[4/5] max-w-[70%] xl:max-w-xl">
            <Image
              src={imgDummyBanner}
              alt="img-default"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  )
}
