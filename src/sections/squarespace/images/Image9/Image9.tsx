import { imgDummyBanner } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionImage9Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionImage9({
  className,
  ...props
}: SectionImage9Prop) {
  return (
    <>
      <section className={cn(`relative py-24`, className)} {...props}>
        <div className="container">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="relative">
              <div className="aspect-[16/9]">
                <Image
                  src={imgDummyBanner}
                  alt="img-default"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex justify-end">
              <p className="max-w-sm text-balance text-sm">
                It all begins with an idea. Maybe you want to launch a business.
                Maybe you want to turn a hobby into something more. Or maybe you
                have a creative project to share with the world. Whatever it is,
                the way you tell your story online can make all the difference.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
