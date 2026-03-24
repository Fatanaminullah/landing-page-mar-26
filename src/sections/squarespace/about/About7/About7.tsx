import { imgDummyBanner } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionAbout7Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionAbout7({
  className,
  ...props
}: SectionAbout7Prop) {
  return (
    <>
      <section
        className={cn(`relative aspect-auto py-10 xl:aspect-[16/9]`, className)}
        {...props}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="h-full lg:p-10">
            <div className="container h-full">
              <div className="flex h-full flex-col justify-between py-10 lg:py-0">
                <h2 className="text-8xl lg:text-9xl">Make it</h2>
                <p className="ml-auto max-w-md">
                  It all begins with an idea. Maybe you want to launch a
                  business. Maybe you want to turn a hobby into something more.
                  Or maybe you have a creative project to share with the world.
                </p>
              </div>
            </div>
          </div>
          <div className="relative aspect-[8/9]">
            <Image
              src={imgDummyBanner}
              alt="img-dummy"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  )
}
