import { imgDummy1, imgDummyBanner } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionAbout6Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionAbout6({
  className,
  ...props
}: SectionAbout6Prop) {
  return (
    <>
      <section className={cn(`relative py-10`, className)} {...props}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="col-span-6">
              <div className="flex h-full items-center">
                <div className="max-w-md">
                  <h2 className="mb-10 text-3xl">Make it</h2>
                  <p>
                    It all begins with an idea. Maybe you want to launch a
                    business. Maybe you want to turn a hobby into something
                    more. Or maybe you have a creative project to share with the
                    world.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative col-span-6">
              <div className="absolute left-0 top-1/2 z-10 aspect-[16/11] w-[80%] -translate-y-1/2 lg:-left-[10%]">
                <Image
                  src={imgDummyBanner}
                  alt="img-dummy"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative ml-auto aspect-[4/5] w-[80%]">
                <Image
                  src={imgDummy1}
                  alt="img-dummy"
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
