import { imgDummy1 } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionAbout5Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionAbout5({
  className,
  ...props
}: SectionAbout5Prop) {
  return (
    <>
      <section className={cn(`relative py-24`, className)} {...props}>
        <div className="container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="col-span-7">
              <div className="relative aspect-[5/4] lg:aspect-[16/9]">
                <Image
                  src={imgDummy1}
                  alt="img-dummy"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="col-span-5">
              <div className="flex h-full items-center justify-center">
                <div>
                  <h2 className="mb-4 text-3xl lg:mb-10">Make it</h2>
                  <p>
                    It all begins with an idea. Maybe you want to launch a
                    business. Maybe you want to turn a hobby into something
                    more. Or maybe you have a creative project to share with the
                    world.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
