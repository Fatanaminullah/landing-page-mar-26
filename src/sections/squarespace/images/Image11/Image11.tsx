import { imgDummyBanner } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionImage11Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionImage11({
  className,
  ...props
}: SectionImage11Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="container h-full">
          <div className="relative mx-auto max-w-5xl">
            <div className="relative mb-4 aspect-[16/9]">
              <Image
                src={imgDummyBanner}
                alt="img-default"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="max-w-md text-pretty text-sm">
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
