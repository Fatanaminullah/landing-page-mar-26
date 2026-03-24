import Anim from "@/components/global/Anim"
import { Button } from "@/components/ui/button"
import { bgDefault } from "@/assets"
import { cn } from "@/lib/utils"
import Image from "next/image"

export type SectionIntro8Props = React.HTMLAttributes<HTMLDivElement>

export function SectionIntro8({ className, ...props }: SectionIntro8Props) {
  return (
    <>
      <section className={cn(`relative`, className)} {...props}>
        <div className="absolute left-0 top-10 z-10 w-full md:top-5 xl:top-0">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl xl:text-9xl">
              Introduce your brand
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="order-2 flex items-center justify-center p-5 lg:order-1">
            <div className="container">
              <div className="relative mx-auto max-w-md text-center lg:top-20">
                <Anim className="space-y-6">
                  <p>
                    {" "}
                    Take a minute to write an introduction that is short, sweet,
                    and to the point. If you sell something, use this space to
                    describe it in detail and tell us why we should make a
                    purchase. Tap into your creativity. {`You've`} got this
                  </p>
                  <Button>Make it</Button>
                </Anim>
              </div>
            </div>
          </div>
          <div className="relative order-1 aspect-square bg-slate-200 lg:order-2">
            <Image
              src={bgDefault}
              alt="bg-default"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  )
}
