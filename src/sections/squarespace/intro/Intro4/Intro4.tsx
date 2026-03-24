import Anim from "@/components/global/Anim"
import { Button } from "@/components/ui/button"
import { bgDefault } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionIntro4Props = React.HTMLAttributes<HTMLDivElement>

export function SectionIntro4({
  className,
  ...props
}: SectionIntro4Props) {
  return (
    <>
      <section className={cn(`relative`, className)} {...props}>
        <div className=" h-screen w-screen overflow-hidden">
          <div className="container relative h-full">
            <div className="absolute left-[12%] top-[5%] aspect-square w-[150px] lg:w-[250px]">
              <Image
                src={bgDefault}
                alt="bg-default"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -right-[10%] top-[30%] aspect-square w-[150px] -translate-y-1/2 lg:-right-[calc(300px/2)] lg:top-[50%] lg:w-[300px]">
              <Image
                src={bgDefault}
                alt="bg-default"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -left-0 bottom-[10%] aspect-square w-[150px] lg:-left-[calc(250px/1.5)] lg:w-[250px]">
              <Image
                src={bgDefault}
                alt="bg-default"
                fill
                className="object-cover"
              />
            </div>

            <div className="relative z-10 flex h-full items-center justify-center">
              <div className="mx-auto max-w-2xl text-center">
                <Anim className="space-y-4">
                  <h2 className="text-2xl font-medium lg:text-6xl">
                    Take a minute to write an introduction that is short, sweet,
                    and to the point.
                  </h2>
                  <p className="text-balance">
                    minima at sequi rerum optio adipisci magnam commodi quis
                    iste, nemo sed facere! In, labore ratione molestias ducimus
                    optio doloremque?
                  </p>
                  <Button>button</Button>
                </Anim>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
