import { imgDummyBanner } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionImage4Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionImage4({
  className,
  ...props
}: SectionImage4Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="relative aspect-[2/3] xl:aspect-[16/9]">
          <Image
            src={imgDummyBanner}
            alt="img-default"
            fill
            className="object-cover"
          />
        </div>
      </section>
    </>
  )
}
