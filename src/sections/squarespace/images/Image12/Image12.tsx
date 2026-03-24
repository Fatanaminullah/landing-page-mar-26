import { imgDummyBanner } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionImage12Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionImage12({
  className,
  ...props
}: SectionImage12Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="container h-full">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative order-2 lg:order-1 lg:col-span-3">
              <div className="top-1/2 z-10 -translate-y-1/2 bg-slate-100 p-4 lg:absolute lg:w-[calc(140%)]">
                <p className="text-2xl">
                  Whatever it is, the way you tell your story online can make
                  all the difference
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-9">
              <div className="relative aspect-square lg:aspect-[16/9]">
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
