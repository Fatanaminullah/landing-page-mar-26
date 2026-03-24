import { imgDummyBanner } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionAbout8Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionAbout8({
  className,
  ...props
}: SectionAbout8Prop) {
  return (
    <>
      <section className={cn(`relative py-14`, className)} {...props}>
        <div className="container">
          <div className="mb-10 grid grid-cols-1 space-y-10 lg:grid-cols-12 lg:space-y-0">
            <div className="col-span-4">
              <div className="lg:pl-6">
                <h2 className="text-3xl">Make it</h2>
              </div>
            </div>
            <div className="col-span-4">
              <div className="lg:px-4">
                <p>
                  It all begins with an idea. Maybe you want to launch a
                  business. Maybe you want to turn a hobby into something more.
                  Or maybe you have a creative project to share with the world.
                </p>
              </div>
            </div>
            <div className="col-span-4">
              <div className="lg:px-4">
                <p>
                  Dont worry about sounding proffesional. Sounds like you. There
                  are over 1.5 billion websites out there, but your story is
                  whats going to separate this one from the rest
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[5/4] lg:aspect-[16/6]">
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
