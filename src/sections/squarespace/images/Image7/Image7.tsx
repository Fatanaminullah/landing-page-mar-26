import { imgDummyBanner } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionImage7Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionImage7({
  className,
  ...props
}: SectionImage7Prop) {
  return (
    <>
      <section className={cn(`relative p-0 xl:p-10`, className)} {...props}>
        <div className="relative aspect-[2/3] overflow-hidden lg:aspect-[16/9] lg:rounded-2xl">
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
