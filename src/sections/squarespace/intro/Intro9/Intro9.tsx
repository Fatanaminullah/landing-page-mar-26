import Anim from "@/components/global/Anim"
import { Button } from "@/components/ui/button"
import { bgDefault } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionIntro9Props = React.HTMLAttributes<HTMLDivElement>

export function SectionIntro9({ className, ...props }: SectionIntro9Props) {
  return (
    <>
      <section className={cn(`relative`, className)} {...props}>
        <div className="pointer-events-none grid grid-cols-1 lg:grid-cols-2">
          <div className="aspect-square">
            <Image
              src={bgDefault}
              alt="bg-default"
              fill
              className="object-cover"
            />
          </div>
          <div className="aspect-square">
            <Image
              src={bgDefault}
              alt="bg-default"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center">
          <div className="max-w-4xl text-center">
            <Anim className="space-y-10">
              <h2 className="text-2xl lg:text-6xl">
                Take a minute to write an introduction that is short, sweet, and
                to the point.
              </h2>
              <Button>sign up</Button>
            </Anim>
          </div>
        </div>
      </section>
    </>
  )
}
