import Anim from "@/components/global/Anim"
import { Button } from "@/components/ui/button"
import { bgDefault } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionIntro3Props = React.HTMLAttributes<HTMLDivElement>

export function SectionIntro3({
  className,
  ...props
}: SectionIntro3Props) {
  return (
    <>
      <section className={cn(`relative py-24`, className)} {...props}>
        <div className="relative aspect-[5/6] lg:aspect-[16/6]">
          <div className="absolute left-0 top-0 z-0 h-full w-full bg-slate-200">
            <Image
              src={bgDefault}
              alt="bg-default"
              fill
              className="object-cover"
            />
          </div>

          <div className="z-1 container relative h-full">
            <div className="flex h-full items-center">
              <Anim className="space-y-8">
                <h2 className="max-w-4xl text-pretty text-2xl text-white lg:text-4xl">
                  Take a minute to write an introduction that is short, sweet,
                  and to the point
                </h2>
                <Button>make it</Button>
              </Anim>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
