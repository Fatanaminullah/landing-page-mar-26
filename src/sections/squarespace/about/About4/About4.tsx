import { imgDummy1 } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionAbout4Prop = React.HTMLAttributes<HTMLDivElement>

export function SectionAbout4({
  className,
  ...props
}: SectionAbout4Prop) {
  return (
    <>
      <section className={cn(`relative py-32`, className)} {...props}>
        <div>
          <div className="absolute right-[5%] top-0 -z-10 aspect-[4/5] w-[200px]">
            <Image
              src={imgDummy1}
              alt="bg-default"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-[5%] -z-10 aspect-[16/9] w-[300px] lg:bottom-0">
            <Image
              src={imgDummy1}
              alt="bg-default"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="container">
          <div className="mx-auto max-w-3xl">
            <div className="mb-6">Make it stand out.</div>
            <div className="space-y-8 text-3xl">
              <p>
                It all begins with an idea. Maybe you want to launch a business.
                Maybe you want to turn a hobby into something more. Or maybe you
                have a creative project to share with the world. Whatever it is,
                the way you tell your story online can make all the difference.
              </p>
              <p>
                {"Don't "} worry about sounding professional. Sounds like you.
                There are over 1.5 billion websites out there, but your story is{" "}
                {"what's"} going to separate this one form the rest
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
