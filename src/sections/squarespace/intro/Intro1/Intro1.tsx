import Anim from "@/components/global/Anim"
import { bgDefault } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionIntro1Props = React.HTMLAttributes<HTMLDivElement>

export function SectionIntro1({
  className,
  children,
  ...props
}: SectionIntro1Props) {
  return (
    <>
      <section className={cn(`relative`, className)} {...props}>
        <div className="aspect-square w-full md:aspect-[5/3] xl:aspect-[16/9]">
          <div className="absolute left-0 top-0 z-0 h-full w-full">
            <div className="clip-cover-intro-mobile lg:clip-cover-intro relative h-full">
              <Image
                src={bgDefault}
                alt="bg-default"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="absolute left-0 top-0 flex h-[80%] w-full items-center justify-center text-center text-white">
            <div className="space-y-8 lg:space-y-14">
              <Anim className="space-y-8 lg:space-y-14">
                <p>Make it stand out</p>
                <h1 className="text-4xl font-semibold uppercase lg:text-8xl">
                  Introduce your brand
                </h1>
                {children}
              </Anim>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
