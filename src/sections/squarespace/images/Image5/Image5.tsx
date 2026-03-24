import { imgDummyBanner } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionImage5Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionImage5({
  className,
  ...props
}: SectionImage5Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="container">
          <div className="relative mx-auto aspect-[16/9] max-w-4xl overflow-hidden rounded-2xl">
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
